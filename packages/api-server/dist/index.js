// src/index.ts
import express from "express";
import cors from "cors";
import { MockGateway } from "@ondc-sdk/gateway";
import { StateStore } from "@ondc-sdk/gateway";

// src/agent-service.ts
import { query } from "@anthropic-ai/claude-agent-sdk";
import { readFileSync } from "fs";
import { join } from "path";
var PROJECT_ROOT = "/Users/gurusharan/Documents/remote-claude/Research/ondc-ucp-sdk";
var ONDC_MCP_SERVERS = {
  "token-efficient": {
    command: "srt",
    args: ["node", `${PROJECT_ROOT}/mcp/token-efficient-mcp/dist/index.js`]
  },
  "context-graph": {
    command: "uv",
    args: ["--directory", `${PROJECT_ROOT}/mcp/context-graph-mcp`, "run", "python", "server.py"],
    env: { VOYAGE_API_KEY: process.env.VOYAGE_API_KEY || "" }
  },
  "ondc-shopping": {
    command: "node",
    args: [`${PROJECT_ROOT}/mcp/ondc-shopping-mcp/dist/index.js`],
    env: { API_BASE_URL: process.env.API_BASE_URL || "http://localhost:3001" }
  }
};
var BUYER_ALLOWED_TOOLS = [
  "mcp__token-efficient__execute_code",
  "mcp__token-efficient__process_csv",
  "mcp__token-efficient__process_logs",
  "mcp__context-graph__context_query_traces",
  "mcp__context-graph__context_store_trace",
  "mcp__ondc-shopping__ondc_search",
  "mcp__ondc-shopping__ondc_compare",
  "mcp__ondc-shopping__ondc_cart_add",
  "mcp__ondc-shopping__ondc_cart_remove",
  "mcp__ondc-shopping__ondc_cart_view",
  "mcp__ondc-shopping__ondc_checkout_quote",
  "mcp__ondc-shopping__ondc_order_create",
  "mcp__ondc-shopping__ondc_order_track",
  "mcp__ondc-shopping__ondc_order_cancel"
];
var SELLER_ALLOWED_TOOLS = [
  "mcp__token-efficient__execute_code",
  "mcp__token-efficient__process_csv",
  "mcp__token-efficient__process_logs",
  "mcp__context-graph__context_query_traces",
  "mcp__context-graph__context_store_trace",
  "mcp__context-graph__context_update_outcome"
];
function loadBuyerSkillContent() {
  const skillPath = join(process.cwd(), "../../packages/buyer-skill/SKILL.md");
  try {
    const content = readFileSync(skillPath, "utf-8");
    const withoutFrontmatter = content.replace(/^---[\s\S]*?---\n?/, "");
    return `You are following the buyer-skill workflow instructions below:

${withoutFrontmatter}

## Response Format
- Respond naturally and conversationally to users
- Keep responses concise and helpful
- Use tools to fulfill user requests
- Let the backend handle structured data formatting`;
  } catch {
    console.error("Failed to load buyer-skill SKILL.md");
    return "You are Maya, a friendly ONDC shopping assistant.";
  }
}
var BUYER_SKILL_PROMPT = loadBuyerSkillContent();
function createErrorMessage(error) {
  const errorMessage = error instanceof Error ? error.message : String(error);
  return {
    type: "result",
    subtype: "error_during_execution",
    duration_ms: 0,
    duration_api_ms: 0,
    is_error: true,
    num_turns: 0,
    total_cost_usd: 0,
    usage: { input_tokens: 0, output_tokens: 0 },
    modelUsage: {},
    permission_denials: [],
    errors: [errorMessage],
    uuid: crypto.randomUUID(),
    session_id: ""
  };
}
function buildBuyerPrompt(prompt, sessionId) {
  const sessionInfo = sessionId ? `sessionId: ${sessionId}` : "sessionId: auto-generate";
  return `${BUYER_SKILL_PROMPT}

## Current Session
${sessionInfo}

## Current User Request
${prompt}

## CRITICAL: Tool Usage Instructions
1. **Product Discovery**: When user asks to search, find, or discover products \u2192 use ondc_search
2. **Add to Cart**: When user says "add to cart", "add [item]", "put in cart" \u2192 use ondc_cart_add with itemId and sessionId
3. **View Cart**: When user asks "show cart", "view cart", "what's in my cart" \u2192 use ondc_cart_view with sessionId
4. **Remove from Cart**: When user asks "remove", "delete from cart" \u2192 use ondc_cart_remove with itemId and sessionId
5. **Checkout**: When user asks "checkout", "place order", "buy now" \u2192 use ondc_checkout_quote with sessionId

**IMPORTANT**: Always include the sessionId parameter in cart operations. Use the sessionId provided above.

## Response Format
- Use tools to fulfill user requests
- Keep responses conversational and helpful
- Let the backend handle structured data formatting`;
}
async function* executeBuyerAgent(request) {
  const { prompt, sessionId, context } = request;
  try {
    const options = {
      mcpServers: ONDC_MCP_SERVERS,
      allowedTools: BUYER_ALLOWED_TOOLS,
      model: "claude-sonnet-4-5",
      cwd: process.cwd(),
      ...context && { extraArgs: context }
    };
    const response = query({ prompt: buildBuyerPrompt(prompt, sessionId), options });
    for await (const message of response) {
      yield message;
    }
  } catch (error) {
    yield createErrorMessage(error);
  }
}
async function* executeSellerAgent(request) {
  const { prompt, context } = request;
  try {
    const sellerPrompt = `${prompt}

You are a seller agent for ONDC (Open Network for Digital Commerce). Help sellers manage their catalog, optimize listings, and analyze pricing.

Available workflows:
- add-product: Add new product to catalog with SEO optimization
- edit-product: Update existing product details
- preview: Check product ranking in buyer search
- optimize: Generate suggestions to improve search visibility

Use the token-efficient MCP tools for data processing and context-graph for learning from past decisions.`;
    const options = {
      mcpServers: ONDC_MCP_SERVERS,
      allowedTools: SELLER_ALLOWED_TOOLS,
      model: "claude-sonnet-4-5",
      cwd: process.cwd(),
      ...context && { extraArgs: context }
    };
    const response = query({ prompt: sellerPrompt, options });
    for await (const message of response) {
      yield message;
    }
  } catch (error) {
    yield createErrorMessage(error);
  }
}
function extractTextContent(message) {
  const msg = message.message;
  if (!msg.content || !Array.isArray(msg.content)) {
    return "";
  }
  const textBlocks = msg.content.filter((block) => block.type === "text");
  const combinedContent = textBlocks.map((block) => block.text).join("");
  return sanitizeContent(combinedContent);
}
function extractProductCards(message) {
  const msg = message.message;
  if (!msg.content || !Array.isArray(msg.content)) {
    return null;
  }
  const toolResultBlocks = msg.content.filter((block) => block.type === "tool_result");
  for (const block of toolResultBlocks) {
    if (block.content && typeof block.content === "object") {
      const content = block.content;
      if (content.type === "product_cards" && Array.isArray(content.cards)) {
        return {
          type: "assistant",
          content: content.message || "",
          structured_data: content,
          session_id: message.session_id
        };
      }
    }
  }
  return null;
}
function transformMessageForFrontend(message) {
  if (message.type === "assistant" && message.message) {
    return {
      type: "assistant",
      content: extractTextContent(message),
      session_id: message.session_id
    };
  }
  if (message.type === "user" && message.message) {
    const productCards = extractProductCards(message);
    if (productCards) {
      return productCards;
    }
  }
  if (message.type === "tool_progress") {
    return {
      type: "tool_progress",
      tool_name: "",
      session_id: message.session_id
    };
  }
  return message;
}
function sanitizeContent(content) {
  if (!content) return "";
  return content.replace(/\[TOOL_RESULT\][\s\S]*?\[\/TOOL_RESULT\]/g, "").replace(/\{[\s\S]*?type[\s\S]*?product_cards[\s\S]*?\}/g, "").replace(/🔧 Calling: [^\n]+/g, "").replace(/\n{3,}/g, "\n\n").trim();
}
function messageToSSE(message) {
  const transformed = transformMessageForFrontend(message);
  const data = JSON.stringify(transformed);
  return `data: ${data}

`;
}

// src/index.ts
var CART_TTL = 30 * 60 * 1e3;
var ORDERS_TTL = 24 * 60 * 60 * 1e3;
var DEFAULT_TAX_RATE = 0.18;
var FREE_DELIVERY_THRESHOLD = 500;
var STANDARD_DELIVERY_COST = 50;
var DEFAULT_CONFIG = {
  callbackDelay: Math.floor(Math.random() * 2e3),
  autoCallback: true
};
function becknToUcpCatalog(response) {
  const catalog = response.message?.catalog;
  if (!catalog) {
    return { items: [] };
  }
  const providers = catalog["bpp/providers"] ?? [];
  const items = [];
  for (const provider of providers) {
    const providerItems = provider.items ?? [];
    for (const item of providerItems) {
      items.push({
        ...item,
        _provider: provider.descriptor?.name
      });
    }
  }
  return { items, totalCount: items.length };
}
function scoreAndSortItems(items) {
  return [...items].sort((a, b) => {
    const priceA = typeof a.price?.value === "string" ? parseFloat(a.price.value) : 0;
    const priceB = typeof b.price?.value === "string" ? parseFloat(b.price.value) : 0;
    return priceA - priceB;
  });
}
var app = express();
var PORT = process.env.PORT || 3001;
var pendingCallbacks = /* @__PURE__ */ new Map();
var mockGateway = new MockGateway(DEFAULT_CONFIG);
var mockGatewayPort = null;
var cartStore = new StateStore({ ttl: CART_TTL });
var ordersStore = new StateStore({ ttl: ORDERS_TTL });
var getMockCatalog = () => {
  return mockGateway.getApp().get("catalog") || mockGateway["config"]?.catalog || {
    "bpp/descriptor": {
      name: "Mock ONDC Gateway",
      short_desc: "Mock gateway for realistic testing"
    },
    "bpp/providers": []
  };
};
var getItems = () => {
  const catalog = getMockCatalog();
  const provider = catalog["bpp/providers"]?.[0];
  if (!provider) {
    const defaultProvider = {
      id: "provider-1",
      descriptor: {
        name: "Default Provider",
        short_desc: "Provider for CRUD operations"
      },
      items: []
    };
    if (!catalog["bpp/providers"]) {
      catalog["bpp/providers"] = [];
    }
    catalog["bpp/providers"].push(defaultProvider);
    return defaultProvider.items;
  }
  return provider?.items ?? [];
};
app.use(cors());
app.use(express.json());
app.get("/health", (_req, res) => {
  res.json({
    status: "healthy",
    service: "api-server",
    mockGateway: {
      running: mockGateway.isRunning(),
      port: mockGatewayPort,
      url: mockGateway.getBaseUrl()
    }
  });
});
app.post("/on_search", (req, res) => {
  const callback = req.body;
  const transactionId = callback.context?.transaction_id;
  if (!transactionId) {
    res.status(400).json({ error: "Missing transaction_id" });
    return;
  }
  const resolver = pendingCallbacks.get(transactionId);
  if (resolver) {
    resolver(callback);
    pendingCallbacks.delete(transactionId);
  }
  res.json({ message: { ack: { status: "ACK" } } });
});
app.get("/api/search", async (req, res) => {
  try {
    const { category, location, preferences } = req.query;
    const query2 = req.query.query || req.query.q;
    if (!category) {
      res.status(400).json({ error: "Missing required parameter: category" });
      return;
    }
    const ucpPreferences = preferences ? typeof preferences === "string" ? JSON.parse(preferences) : preferences : {};
    const ucpLocation = location ? typeof location === "string" ? JSON.parse(location) : location : void 0;
    const catalog = becknToUcpCatalog({
      context: {
        domain: "nic2004:52110",
        action: "on_search",
        transaction_id: "mock-txn",
        timestamp: (/* @__PURE__ */ new Date()).toISOString(),
        country: "IND",
        city: "std:080",
        bap_id: "poc-website",
        bap_uri: "http://localhost:3001",
        message_id: "msg-" + Date.now(),
        core_version: "1.2.0"
      },
      message: {
        catalog: getMockCatalog()
      }
    });
    let filteredItems = catalog.items;
    if (query2 && typeof query2 === "string") {
      const q = query2.toLowerCase();
      filteredItems = catalog.items.filter(
        (item) => item.descriptor?.name?.toLowerCase().includes(q) || item.descriptor?.short_desc?.toLowerCase().includes(q)
      );
    }
    const sortedItems = scoreAndSortItems(filteredItems);
    res.json({
      items: sortedItems,
      totalCount: sortedItems.length
    });
  } catch (error) {
    console.error("Search error:", error);
    res.status(500).json({ error: String(error) });
  }
});
app.get("/api/catalog", (_req, res) => {
  res.json(getMockCatalog());
});
app.get("/api/catalog/products/:id", (req, res) => {
  try {
    const { id } = req.params;
    const catalog = getMockCatalog();
    const providers = catalog["bpp/providers"] ?? [];
    for (const provider of providers) {
      const items = provider.items ?? [];
      const item = items.find((item2) => item2.id === id);
      if (item) {
        res.json({
          ...item,
          _provider: provider.descriptor?.name
        });
        return;
      }
    }
    res.status(404).json({ error: "Product not found" });
  } catch (error) {
    console.error("Get product error:", error);
    res.status(500).json({ error: String(error) });
  }
});
app.post("/api/catalog/products", (req, res) => {
  try {
    const newItem = req.body;
    if (!newItem.id) {
      res.status(400).json({ error: "Missing required field: id" });
      return;
    }
    const items = getItems();
    items.push(newItem);
    res.json({ success: true, item: newItem });
  } catch (error) {
    res.status(500).json({ error: String(error) });
  }
});
app.put("/api/catalog/products/:id", (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;
    const items = getItems();
    const index = items.findIndex((item) => item.id === id);
    if (index === -1) {
      res.status(404).json({ error: "Product not found" });
      return;
    }
    items[index] = { ...items[index], ...updates };
    res.json({ success: true, item: items[index] });
  } catch (error) {
    res.status(500).json({ error: String(error) });
  }
});
app.delete("/api/catalog/products/:id", (req, res) => {
  try {
    const { id } = req.params;
    const items = getItems();
    const index = items.findIndex((item) => item.id === id);
    if (index === -1) {
      res.status(404).json({ error: "Product not found" });
      return;
    }
    items.splice(index, 1);
    res.json({ success: true, message: "Product deleted" });
  } catch (error) {
    res.status(500).json({ error: String(error) });
  }
});
app.post("/api/agent/buyer", async (req, res) => {
  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");
  try {
    const { prompt, sessionId, context } = req.body;
    if (!prompt || typeof prompt !== "string") {
      res.write(messageToSSE({
        type: "result",
        subtype: "error_during_execution",
        is_error: true,
        errors: ["Prompt is required and must be a string"],
        uuid: crypto.randomUUID(),
        session_id: sessionId || ""
      }));
      res.end();
      return;
    }
    for await (const message of executeBuyerAgent({ prompt, sessionId, context })) {
      res.write(messageToSSE(message));
    }
    res.end();
  } catch (error) {
    console.error("Buyer agent error:", error);
    res.write(messageToSSE({
      type: "result",
      subtype: "error_during_execution",
      is_error: true,
      errors: [error instanceof Error ? error.message : String(error)],
      uuid: crypto.randomUUID(),
      session_id: req.body?.sessionId || ""
    }));
    res.end();
  }
});
app.post("/api/agent/seller", async (req, res) => {
  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");
  try {
    const { prompt, sessionId, context } = req.body;
    if (!prompt || typeof prompt !== "string") {
      res.write(messageToSSE({
        type: "result",
        subtype: "error_during_execution",
        is_error: true,
        errors: ["Prompt is required and must be a string"],
        uuid: crypto.randomUUID(),
        session_id: sessionId || ""
      }));
      res.end();
      return;
    }
    for await (const message of executeSellerAgent({ prompt, sessionId, context })) {
      res.write(messageToSSE(message));
    }
    res.end();
  } catch (error) {
    console.error("Seller agent error:", error);
    res.write(messageToSSE({
      type: "result",
      subtype: "error_during_execution",
      is_error: true,
      errors: [error instanceof Error ? error.message : String(error)],
      uuid: crypto.randomUUID(),
      session_id: req.body?.sessionId || ""
    }));
    res.end();
  }
});
function getOrCreateSession(sessionId) {
  const existing = cartStore.get(sessionId);
  if (existing?.data) {
    return existing.data;
  }
  const newSession = {
    id: sessionId,
    status: "created",
    items: [],
    buyer: {
      name: "",
      contact: {
        phone: "",
        email: ""
      }
    },
    createdAt: (/* @__PURE__ */ new Date()).toISOString(),
    updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
    expiresAt: new Date(Date.now() + CART_TTL).toISOString()
  };
  cartStore.set(sessionId, {
    type: "cart_session",
    data: newSession
  });
  return newSession;
}
function updateSession(session) {
  session.updatedAt = (/* @__PURE__ */ new Date()).toISOString();
  cartStore.set(session.id, {
    type: "cart_session",
    data: session
  });
}
app.post("/api/cart", (req, res) => {
  try {
    const { sessionId, item, quantity = 1, customizations, addOns } = req.body;
    if (!sessionId) {
      res.status(400).json({ error: "Missing required field: sessionId" });
      return;
    }
    if (!item || !item.id) {
      res.status(400).json({ error: "Missing required field: item with id" });
      return;
    }
    const session = getOrCreateSession(sessionId);
    const existingItemIndex = session.items.findIndex(
      (cartItem) => cartItem.item.id === item.id
    );
    if (existingItemIndex >= 0) {
      session.items[existingItemIndex].quantity += quantity;
      if (customizations) {
        session.items[existingItemIndex].customizations = customizations;
      }
      if (addOns) {
        session.items[existingItemIndex].addOns = addOns;
      }
    } else {
      const sessionItem = {
        item,
        quantity,
        customizations,
        addOns
      };
      session.items.push(sessionItem);
    }
    if (session.status === "created") {
      session.status = "items_selected";
    }
    updateSession(session);
    res.json({
      success: true,
      session
    });
  } catch (error) {
    console.error("Add to cart error:", error);
    res.status(500).json({ error: String(error) });
  }
});
app.get("/api/cart", (req, res) => {
  try {
    const { sessionId } = req.query;
    if (!sessionId || typeof sessionId !== "string") {
      res.status(400).json({ error: "Missing required query parameter: sessionId" });
      return;
    }
    const session = getOrCreateSession(sessionId);
    res.json({ session });
  } catch (error) {
    console.error("Get cart error:", error);
    res.status(500).json({ error: String(error) });
  }
});
app.delete("/api/cart/:itemId", (req, res) => {
  try {
    const { itemId } = req.params;
    const { sessionId } = req.query;
    if (!sessionId || typeof sessionId !== "string") {
      res.status(400).json({ error: "Missing required query parameter: sessionId" });
      return;
    }
    const session = getOrCreateSession(sessionId);
    const itemIndex = session.items.findIndex((cartItem) => cartItem.item.id === itemId);
    if (itemIndex === -1) {
      res.status(404).json({ error: "Item not found in cart" });
      return;
    }
    session.items.splice(itemIndex, 1);
    if (session.items.length === 0 && session.status === "items_selected") {
      session.status = "created";
    }
    updateSession(session);
    res.json({
      success: true,
      session
    });
  } catch (error) {
    console.error("Remove from cart error:", error);
    res.status(500).json({ error: String(error) });
  }
});
app.put("/api/cart/buyer", (req, res) => {
  try {
    const { sessionId, name, email, phone, billingAddress, taxId } = req.body;
    if (!sessionId) {
      res.status(400).json({ error: "Missing required field: sessionId" });
      return;
    }
    const session = getOrCreateSession(sessionId);
    if (name !== void 0) session.buyer.name = name;
    if (email !== void 0) session.buyer.contact.email = email;
    if (phone !== void 0) session.buyer.contact.phone = phone;
    if (billingAddress !== void 0) session.buyer.billingAddress = billingAddress;
    if (taxId !== void 0) session.buyer.taxId = taxId;
    updateSession(session);
    res.json({
      success: true,
      session
    });
  } catch (error) {
    console.error("Update buyer info error:", error);
    res.status(500).json({ error: String(error) });
  }
});
app.put("/api/cart/:itemId", (req, res) => {
  try {
    const { itemId } = req.params;
    const { sessionId, quantity } = req.body;
    if (!sessionId) {
      res.status(400).json({ error: "Missing required field: sessionId" });
      return;
    }
    if (typeof quantity !== "number" || quantity < 0) {
      res.status(400).json({ error: "Invalid quantity: must be a non-negative number" });
      return;
    }
    const session = getOrCreateSession(sessionId);
    const itemIndex = session.items.findIndex((cartItem) => cartItem.item.id === itemId);
    if (itemIndex === -1) {
      res.status(404).json({ error: "Item not found in cart" });
      return;
    }
    if (quantity === 0) {
      session.items.splice(itemIndex, 1);
      if (session.items.length === 0 && session.status === "items_selected") {
        session.status = "created";
      }
    } else {
      session.items[itemIndex].quantity = quantity;
    }
    updateSession(session);
    res.json({
      success: true,
      session
    });
  } catch (error) {
    console.error("Update cart item error:", error);
    res.status(500).json({ error: String(error) });
  }
});
function getItemName(item) {
  if (item.descriptor?.name) {
    return item.descriptor.name;
  }
  if (item.name) {
    return item.name;
  }
  return "Item";
}
function calculateQuote(session) {
  let subtotal = 0;
  for (const sessionItem of session.items) {
    const itemPrice = sessionItem.item.price?.value ? parseFloat(sessionItem.item.price.value) : sessionItem.item.price?.amount ?? 0;
    subtotal += itemPrice * sessionItem.quantity;
  }
  const deliveryCost = subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : STANDARD_DELIVERY_COST;
  const tax = subtotal * DEFAULT_TAX_RATE;
  const total = subtotal + deliveryCost + tax;
  const quote = {
    subtotal: {
      value: subtotal.toFixed(2),
      currency: "INR"
    },
    deliveryCost: {
      value: deliveryCost.toFixed(2),
      currency: "INR"
    },
    tax: {
      value: tax.toFixed(2),
      currency: "INR"
    },
    total: {
      value: total.toFixed(2),
      currency: "INR"
    },
    breakup: [
      ...session.items.map((sessionItem) => {
        const itemPrice = sessionItem.item.price?.value ? parseFloat(sessionItem.item.price.value) : sessionItem.item.price?.amount ?? 0;
        return {
          title: getItemName(sessionItem.item),
          type: "item",
          price: {
            value: (itemPrice * sessionItem.quantity).toFixed(2),
            currency: "INR"
          },
          itemId: sessionItem.item.id,
          quantity: sessionItem.quantity
        };
      }),
      {
        title: "Delivery Charges",
        type: "delivery",
        price: {
          value: deliveryCost.toFixed(2),
          currency: "INR"
        }
      },
      {
        title: "GST (18%)",
        type: "tax",
        price: {
          value: tax.toFixed(2),
          currency: "INR"
        }
      }
    ],
    ttl: "PT10M"
  };
  return quote;
}
app.post("/api/checkout", (req, res) => {
  try {
    const { sessionId, deliveryAddress, preferences } = req.body;
    if (!sessionId) {
      res.status(400).json({ error: "Missing required field: sessionId" });
      return;
    }
    const existingSession = cartStore.get(sessionId);
    if (!existingSession?.data) {
      res.status(404).json({ error: "Session not found" });
      return;
    }
    const session = existingSession.data;
    if (session.items.length === 0) {
      res.status(400).json({ error: "Cart is empty" });
      return;
    }
    if (!session.buyer.name || !session.buyer.contact.email || !session.buyer.contact.phone) {
      res.status(400).json({
        error: "Missing buyer information. Please provide name, email, and phone."
      });
      return;
    }
    const quote = calculateQuote(session);
    session.quote = quote;
    if (deliveryAddress) {
      session.deliveryAddress = deliveryAddress;
    }
    session.status = "quote_received";
    updateSession(session);
    res.json({
      success: true,
      session,
      quote
    });
  } catch (error) {
    console.error("Checkout error:", error);
    res.status(500).json({ error: String(error) });
  }
});
function sessionToOrder(session, paymentMethod) {
  const now = (/* @__PURE__ */ new Date()).toISOString();
  const currency = session.items[0]?.item.price?.currency || "INR";
  const firstItem = session.items[0]?.item;
  const providerName = firstItem?._provider || "Mock Provider";
  return {
    id: `order-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
    status: "created",
    provider: {
      id: "provider-1",
      name: providerName
    },
    items: session.items.map((sessionItem) => {
      const item = sessionItem.item;
      return {
        id: sessionItem.item.id,
        name: item.descriptor?.name || item.name || sessionItem.item.id,
        quantity: sessionItem.quantity,
        price: {
          value: sessionItem.item.price?.value || "0",
          currency: sessionItem.item.price?.currency || "INR"
        }
      };
    }),
    buyer: session.buyer,
    deliveryAddress: session.deliveryAddress || {
      line1: "",
      city: "",
      postalCode: "",
      country: "IND"
    },
    fulfillment: {
      type: "delivery",
      status: "pending",
      deliveryLocation: session.deliveryAddress,
      estimatedTime: {
        start: new Date(Date.now() + 30 * 60 * 1e3).toISOString(),
        end: new Date(Date.now() + 60 * 60 * 1e3).toISOString()
      }
    },
    quote: session.quote || {
      total: { value: "0", currency },
      subtotal: { value: "0", currency }
    },
    payment: {
      type: paymentMethod || "upi",
      status: "pending",
      amount: session.quote?.total || { value: "0", currency }
    },
    createdAt: now,
    updatedAt: now
  };
}
app.get("/api/orders", (req, res) => {
  try {
    const { status, limit = "50" } = req.query;
    const orderKeys = ordersStore.keys();
    const allOrders = orderKeys.map((key) => ordersStore.get(key)).filter((entry) => entry?.data !== void 0).map((entry) => entry.data);
    let orders = allOrders.sort(
      (a, b) => b.createdAt.localeCompare(a.createdAt)
    );
    if (status && typeof status === "string") {
      orders = orders.filter((order) => order.status === status);
    }
    const parsedLimit = parseInt(limit, 10);
    if (!isNaN(parsedLimit) && parsedLimit > 0) {
      orders = orders.slice(0, parsedLimit);
    }
    res.json({
      success: true,
      orders,
      count: orders.length
    });
  } catch (error) {
    console.error("List orders error:", error);
    res.status(500).json({ error: String(error) });
  }
});
app.get("/api/orders/:id", (req, res) => {
  try {
    const { id } = req.params;
    const orderEntry = ordersStore.get(id);
    if (!orderEntry?.data) {
      res.status(404).json({ error: "Order not found" });
      return;
    }
    const order = orderEntry.data;
    res.json({
      success: true,
      order
    });
  } catch (error) {
    console.error("Get order error:", error);
    res.status(500).json({ error: String(error) });
  }
});
app.post("/api/orders/:id/confirm", (req, res) => {
  try {
    const { id } = req.params;
    const { paymentMethod } = req.body;
    const orderEntry = ordersStore.get(id);
    if (!orderEntry?.data) {
      res.status(404).json({ error: "Order not found" });
      return;
    }
    const order = orderEntry.data;
    if (order.status !== "created") {
      res.status(400).json({ error: `Order cannot be confirmed. Current status: ${order.status}` });
      return;
    }
    order.status = "accepted";
    order.payment.status = "completed";
    order.payment.type = paymentMethod || order.payment.type;
    order.payment.completedAt = (/* @__PURE__ */ new Date()).toISOString();
    order.fulfillment.status = "pending";
    order.updatedAt = (/* @__PURE__ */ new Date()).toISOString();
    ordersStore.set(id, { type: "order", data: order });
    res.json({
      success: true,
      order
    });
  } catch (error) {
    console.error("Confirm order error:", error);
    res.status(500).json({ error: String(error) });
  }
});
app.post("/api/orders/:id/cancel", (req, res) => {
  try {
    const { id } = req.params;
    const { reason } = req.body;
    const orderEntry = ordersStore.get(id);
    if (!orderEntry?.data) {
      res.status(404).json({ error: "Order not found" });
      return;
    }
    const order = orderEntry.data;
    const cancellableStatuses = ["created", "accepted", "in_progress"];
    if (!cancellableStatuses.includes(order.status)) {
      res.status(400).json({ error: `Order cannot be cancelled. Current status: ${order.status}` });
      return;
    }
    order.status = "cancelled";
    order.cancellation = {
      cancelledBy: "buyer",
      reason,
      cancelledAt: (/* @__PURE__ */ new Date()).toISOString()
    };
    order.updatedAt = (/* @__PURE__ */ new Date()).toISOString();
    ordersStore.set(id, { type: "order", data: order });
    res.json({
      success: true,
      order
    });
  } catch (error) {
    console.error("Cancel order error:", error);
    res.status(500).json({ error: String(error) });
  }
});
app.get("/api/orders/:id/track", (req, res) => {
  try {
    const { id } = req.params;
    const orderEntry = ordersStore.get(id);
    if (!orderEntry?.data) {
      res.status(404).json({ error: "Order not found" });
      return;
    }
    const order = orderEntry.data;
    const tracking = {
      orderId: order.id,
      status: order.status,
      fulfillmentStatus: order.fulfillment.status,
      estimatedDelivery: order.fulfillment.estimatedTime,
      currentLocation: order.fulfillment.status === "in_transit" ? { gps: "12.9716,77.5946", timestamp: (/* @__PURE__ */ new Date()).toISOString() } : void 0,
      trackingId: order.fulfillment.tracking?.id || `TRACK-${order.id.substring(5)}`,
      agent: order.fulfillment.agent,
      updatedAt: order.updatedAt
    };
    res.json({
      success: true,
      tracking
    });
  } catch (error) {
    console.error("Track order error:", error);
    res.status(500).json({ error: String(error) });
  }
});
app.post("/api/orders/create", (req, res) => {
  try {
    const { sessionId, paymentMethod } = req.body;
    if (!sessionId) {
      res.status(400).json({ error: "Missing required field: sessionId" });
      return;
    }
    const sessionEntry = cartStore.get(sessionId);
    if (!sessionEntry?.data) {
      res.status(404).json({ error: "Session not found" });
      return;
    }
    const session = sessionEntry.data;
    if (!session.quote) {
      res.status(400).json({ error: "Session has no quote. Please complete checkout first." });
      return;
    }
    const order = sessionToOrder(session, paymentMethod);
    ordersStore.set(order.id, { type: "order", data: order });
    res.json({
      success: true,
      order
    });
  } catch (error) {
    console.error("Create order error:", error);
    res.status(500).json({ error: String(error) });
  }
});
app.get("/api/search/stream", async (req, res) => {
  try {
    const { category, location, preferences } = req.query;
    const query2 = req.query.query || req.query.q;
    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");
    res.setHeader("X-Accel-Buffering", "no");
    const statusEvent = {
      type: "status",
      data: {
        status: "searching",
        message: "Searching ONDC network...",
        timestamp: (/* @__PURE__ */ new Date()).toISOString()
      }
    };
    res.write(`data: ${JSON.stringify(statusEvent)}

`);
    if (!category) {
      const errorEvent = {
        type: "error",
        data: {
          error: "Missing required parameter: category",
          timestamp: (/* @__PURE__ */ new Date()).toISOString()
        }
      };
      res.write(`data: ${JSON.stringify(errorEvent)}

`);
      res.end();
      return;
    }
    const ucpPreferences = preferences ? typeof preferences === "string" ? JSON.parse(preferences) : preferences : {};
    const ucpLocation = location ? typeof location === "string" ? JSON.parse(location) : location : void 0;
    const catalog = becknToUcpCatalog({
      context: {
        domain: "nic2004:52110",
        action: "on_search",
        transaction_id: "mock-txn",
        timestamp: (/* @__PURE__ */ new Date()).toISOString(),
        country: "IND",
        city: "std:080",
        bap_id: "poc-website",
        bap_uri: "http://localhost:3001",
        message_id: "msg-" + Date.now(),
        core_version: "1.2.0"
      },
      message: {
        catalog: getMockCatalog()
      }
    });
    let filteredItems = catalog.items;
    if (query2 && typeof query2 === "string") {
      const q = query2.toLowerCase();
      filteredItems = catalog.items.filter(
        (item) => item.descriptor?.name?.toLowerCase().includes(q) || item.descriptor?.short_desc?.toLowerCase().includes(q)
      );
    }
    const sortedItems = scoreAndSortItems(filteredItems);
    const batchSize = 5;
    const totalBatches = Math.ceil(sortedItems.length / batchSize);
    for (let i = 0; i < sortedItems.length; i += batchSize) {
      const batch = sortedItems.slice(i, i + batchSize);
      const batchNumber = Math.floor(i / batchSize) + 1;
      const resultEvent = {
        type: "results",
        data: {
          items: batch,
          batch: batchNumber,
          totalBatches,
          totalItems: sortedItems.length,
          timestamp: (/* @__PURE__ */ new Date()).toISOString()
        }
      };
      res.write(`data: ${JSON.stringify(resultEvent)}

`);
      await new Promise((resolve) => setTimeout(resolve, Math.random() * 400 + 100));
    }
    const completionEvent = {
      type: "complete",
      data: {
        status: "completed",
        totalItems: sortedItems.length,
        message: "Search complete",
        timestamp: (/* @__PURE__ */ new Date()).toISOString()
      }
    };
    res.write(`data: ${JSON.stringify(completionEvent)}

`);
    res.end();
  } catch (error) {
    console.error("SSE search error:", error);
    if (!res.headersSent) {
      res.setHeader("Content-Type", "text/event-stream");
      res.setHeader("Cache-Control", "no-cache");
      res.setHeader("Connection", "keep-alive");
    }
    const errorEvent = {
      type: "error",
      data: {
        error: String(error),
        timestamp: (/* @__PURE__ */ new Date()).toISOString()
      }
    };
    res.write(`data: ${JSON.stringify(errorEvent)}

`);
    res.end();
  }
});
var getSellerOrders = () => {
  const orderKeys = ordersStore.keys();
  return orderKeys.map((key) => ordersStore.get(key)).filter((entry) => entry?.data !== void 0).map((entry) => entry.data).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
};
app.get("/api/seller/orders", (req, res) => {
  try {
    const { status, limit = "50" } = req.query;
    let orders = getSellerOrders();
    if (status && typeof status === "string") {
      orders = orders.filter((order) => order.status === status);
    }
    const parsedLimit = parseInt(limit, 10);
    if (!isNaN(parsedLimit) && parsedLimit > 0) {
      orders = orders.slice(0, parsedLimit);
    }
    res.json({
      success: true,
      orders,
      count: orders.length
    });
  } catch (error) {
    console.error("Seller orders list error:", error);
    res.status(500).json({ error: String(error) });
  }
});
app.get("/api/seller/orders/:id", (req, res) => {
  try {
    const { id } = req.params;
    const orderEntry = ordersStore.get(id);
    if (!orderEntry?.data) {
      res.status(404).json({ error: "Order not found" });
      return;
    }
    const order = orderEntry.data;
    res.json({
      success: true,
      order
    });
  } catch (error) {
    console.error("Seller order details error:", error);
    res.status(500).json({ error: String(error) });
  }
});
app.post("/api/seller/orders/:id/accept", (req, res) => {
  try {
    const { id } = req.params;
    const orderEntry = ordersStore.get(id);
    if (!orderEntry?.data) {
      res.status(404).json({ error: "Order not found" });
      return;
    }
    const order = orderEntry.data;
    if (order.status !== "created") {
      res.status(400).json({
        error: `Order cannot be accepted. Current status: ${order.status}`
      });
      return;
    }
    const updatedOrder = {
      ...order,
      status: "accepted",
      updatedAt: (/* @__PURE__ */ new Date()).toISOString()
    };
    ordersStore.set(id, { type: "order", data: updatedOrder });
    res.json({
      success: true,
      order: updatedOrder,
      message: "Order accepted successfully"
    });
  } catch (error) {
    console.error("Seller accept order error:", error);
    res.status(500).json({ error: String(error) });
  }
});
app.post("/api/seller/orders/:id/reject", (req, res) => {
  try {
    const { id } = req.params;
    const { reason } = req.body;
    const orderEntry = ordersStore.get(id);
    if (!orderEntry?.data) {
      res.status(404).json({ error: "Order not found" });
      return;
    }
    const order = orderEntry.data;
    if (order.status !== "created") {
      res.status(400).json({
        error: `Order cannot be rejected. Current status: ${order.status}`
      });
      return;
    }
    const updatedOrder = {
      ...order,
      status: "cancelled",
      updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
      cancellation: {
        cancelledBy: "seller",
        reason: reason || "Seller rejected the order",
        cancelledAt: (/* @__PURE__ */ new Date()).toISOString()
      }
    };
    ordersStore.set(id, { type: "order", data: updatedOrder });
    res.json({
      success: true,
      order: updatedOrder,
      message: "Order rejected successfully"
    });
  } catch (error) {
    console.error("Seller reject order error:", error);
    res.status(500).json({ error: String(error) });
  }
});
app.post("/api/seller/orders/:id/dispatch", (req, res) => {
  try {
    const { id } = req.params;
    const { trackingId, providerName } = req.body;
    const orderEntry = ordersStore.get(id);
    if (!orderEntry?.data) {
      res.status(404).json({ error: "Order not found" });
      return;
    }
    const order = orderEntry.data;
    if (!["accepted", "packed"].includes(order.status)) {
      res.status(400).json({
        error: `Order cannot be dispatched. Current status: ${order.status}`
      });
      return;
    }
    const updatedOrder = {
      ...order,
      status: "shipped",
      updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
      fulfillment: {
        ...order.fulfillment,
        status: "in_transit",
        tracking: {
          id: trackingId || `track-${id}`,
          url: `https://track.example.com/${trackingId || id}`,
          statusMessage: "Package dispatched"
        },
        ...providerName && { providerName }
      }
    };
    ordersStore.set(id, { type: "order", data: updatedOrder });
    res.json({
      success: true,
      order: updatedOrder,
      message: "Order dispatched successfully"
    });
  } catch (error) {
    console.error("Seller dispatch order error:", error);
    res.status(500).json({ error: String(error) });
  }
});
if (process.env.NODE_ENV !== "test" && !process.env.VITEST) {
  app.listen(PORT, async () => {
    console.log(`API server running on http://localhost:${PORT}`);
    try {
      mockGatewayPort = await mockGateway.start();
      console.log(`MockGateway running on port ${mockGatewayPort} for realistic testing`);
      console.log(`MockGateway config: delay=${DEFAULT_CONFIG.callbackDelay}ms, autoCallback=${DEFAULT_CONFIG.autoCallback}`);
    } catch (error) {
      console.error("Failed to start MockGateway:", error);
    }
  });
}
export {
  app
};
//# sourceMappingURL=index.js.map