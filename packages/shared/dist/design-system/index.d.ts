import * as react_jsx_runtime from 'react/jsx-runtime';
import * as React$1 from 'react';
import React__default, { CSSProperties, ReactNode } from 'react';

/**
 * Design System Tokens - Dieter Rams Principles
 * "Less but better" - DRAMS color palette with tactile, minimal aesthetics
 */
declare const COLORS: {
    readonly bgPage: "#ffffff";
    readonly bgCard: "#ffffff";
    readonly bgSubtle: "rgb(238, 238, 238)";
    readonly bgHover: "rgb(232, 232, 232)";
    readonly textPrimary: "#333";
    readonly textSecondary: "#666";
    readonly textMuted: "#999";
    readonly textDisabled: "#ccc";
    readonly border: "rgba(0,0,0,0.08)";
    readonly borderSubtle: "rgba(0,0,0,0.04)";
    readonly success: "#10b981";
    readonly warning: "#f59e0b";
    readonly error: "#ef4444";
    readonly info: "#3b82f6";
};
declare const DRAMS: {
    readonly orange: "rgb(255, 97, 26)";
    readonly orangeHighlight: "rgb(255, 150, 102)";
    readonly grayTrack: "rgb(238, 238, 238)";
    readonly grayHover: "rgb(232, 232, 232)";
    readonly textDark: "#333";
    readonly textLight: "#999";
    readonly fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
};
declare const TRANSITIONS: {
    readonly standard: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)";
    readonly hover: "all 0.2s cubic-bezier(0.16, 1, 0.3, 1)";
    readonly bounce: "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)";
};
declare const SPACING: {
    readonly xs: "4px";
    readonly sm: "8px";
    readonly md: "12px";
    readonly lg: "16px";
    readonly xl: "24px";
    readonly '2xl': "32px";
    readonly '3xl': "48px";
    readonly '4xl': "64px";
};
declare const TYPOGRAPHY: {
    readonly h1: {
        readonly fontSize: "32px";
        readonly fontWeight: 300;
        readonly letterSpacing: "-0.5px";
        readonly lineHeight: 1.2;
    };
    readonly h2: {
        readonly fontSize: "28px";
        readonly fontWeight: 300;
        readonly letterSpacing: "-0.5px";
        readonly lineHeight: 1.3;
    };
    readonly h3: {
        readonly fontSize: "20px";
        readonly fontWeight: 400;
        readonly letterSpacing: "-0.25px";
        readonly lineHeight: 1.4;
    };
    readonly h4: {
        readonly fontSize: "18px";
        readonly fontWeight: 500;
        readonly letterSpacing: "0";
        readonly lineHeight: 1.4;
    };
    readonly body: {
        readonly fontSize: "15px";
        readonly fontWeight: 400;
        readonly lineHeight: 1.5;
    };
    readonly bodySmall: {
        readonly fontSize: "13px";
        readonly fontWeight: 400;
        readonly lineHeight: 1.4;
    };
    readonly label: {
        readonly fontSize: "13px";
        readonly fontWeight: 500;
        readonly lineHeight: 1.5;
        readonly textTransform: "uppercase";
        readonly letterSpacing: "1px";
    };
    readonly nav: {
        readonly fontSize: "14px";
        readonly fontWeight: 400;
        readonly lineHeight: 1.5;
    };
    readonly navActive: {
        readonly fontSize: "14px";
        readonly fontWeight: 500;
        readonly lineHeight: 1.5;
    };
};
declare const SHADOWS: {
    readonly sm: "0 1px 2px rgba(0,0,0,0.05)";
    readonly md: "0 4px 6px -1px rgba(0,0,0,0.1)";
    readonly lg: "0 10px 15px -3px rgba(0,0,0,0.1)";
    readonly xl: "0 20px 25px -5px rgba(0,0,0,0.1)";
};
declare const RADIUS: {
    readonly sm: "4px";
    readonly md: "6px";
    readonly lg: "8px";
    readonly xl: "12px";
    readonly '2xl': "16px";
    readonly pill: "48px";
    readonly circle: "50%";
    readonly card: "20px";
};
declare const BUTTON: {
    readonly primary: {
        readonly background: "radial-gradient(circle at 30% 30%, rgb(255, 150, 102) 0%, rgb(255, 97, 26) 100%)";
        readonly color: "white";
        readonly border: "none";
        readonly borderRadius: "48px";
        readonly padding: "12px 24px";
        readonly fontSize: "13px";
        readonly fontWeight: 500;
        readonly cursor: "pointer";
        readonly transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)";
        readonly boxShadow: "rgba(232, 61, 23, 0.4) 0px 0px 2px -1px inset, 0 2px 8px rgba(255, 97, 26, 0.3)";
    };
    readonly secondary: {
        readonly background: "rgb(238, 238, 238)";
        readonly color: "#333";
        readonly border: "none";
        readonly borderRadius: "48px";
        readonly padding: "12px 24px";
        readonly fontSize: "13px";
        readonly fontWeight: 500;
        readonly cursor: "pointer";
        readonly transition: "all 0.2s cubic-bezier(0.16, 1, 0.3, 1)";
    };
    readonly danger: {
        readonly background: "#ef4444";
        readonly color: "white";
        readonly border: "none";
        readonly borderRadius: "48px";
        readonly padding: "12px 24px";
        readonly fontSize: "13px";
        readonly fontWeight: 500;
        readonly cursor: "pointer";
        readonly transition: "all 0.2s cubic-bezier(0.16, 1, 0.3, 1)";
    };
};
declare const INPUT: {
    readonly base: {
        readonly border: "none";
        readonly borderRadius: "48px";
        readonly padding: "12px 24px";
        readonly fontSize: "15px";
        readonly color: "#333";
        readonly background: "rgb(238, 238, 238)";
        readonly transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)";
    };
    readonly focus: {
        readonly outline: "none";
        readonly background: "rgb(232, 232, 232)";
        readonly boxShadow: "0 4px 12px rgba(0,0,0,0.08)";
    };
    readonly error: {
        readonly background: "#fef2f2";
    };
};
declare const NAV: {
    readonly link: {
        readonly color: "#333";
        readonly textDecoration: "none";
        readonly padding: "12px 24px";
        readonly borderRadius: "48px";
        readonly fontSize: "14px";
        readonly fontWeight: 400;
        readonly transition: "all 0.2s cubic-bezier(0.16, 1, 0.3, 1)";
        readonly background: "transparent";
    };
    readonly linkActive: {
        readonly background: "rgb(255, 97, 26)";
        readonly color: "white";
        readonly fontWeight: 500;
    };
    readonly linkHover: {
        readonly background: "rgb(238, 238, 238)";
        readonly color: "#333";
    };
};
declare const CARD: {
    readonly base: {
        readonly backgroundColor: "white";
        readonly borderRadius: "20px";
        readonly padding: "24px";
        readonly boxShadow: "0 4px 16px rgba(0,0,0,0.06)";
        readonly border: "none";
        readonly transition: "transform 0.2s, box-shadow 0.2s";
    };
    readonly hover: {
        readonly transform: "translateY(-4px)";
        readonly boxShadow: "0 8px 24px rgba(0,0,0,0.1)";
    };
};
declare const EMPTY_STATE: {
    readonly container: {
        readonly textAlign: "center";
        readonly padding: "48px";
        readonly backgroundColor: "#ffffff";
        readonly borderRadius: "8px";
    };
    readonly title: {
        readonly color: "#333";
        readonly margin: "0 0 12px 0";
        readonly fontSize: "20px";
        readonly fontWeight: 400;
        readonly letterSpacing: "-0.25px";
        readonly lineHeight: 1.4;
    };
    readonly message: {
        readonly color: "#666";
        readonly margin: "0 0 24px 0";
        readonly fontSize: "15px";
        readonly fontWeight: 400;
        readonly lineHeight: 1.5;
    };
    readonly cta: {
        readonly marginTop: "24px";
        readonly background: "radial-gradient(circle at 30% 30%, rgb(255, 150, 102) 0%, rgb(255, 97, 26) 100%)";
        readonly color: "white";
        readonly border: "none";
        readonly borderRadius: "48px";
        readonly padding: "12px 24px";
        readonly fontSize: "13px";
        readonly fontWeight: 500;
        readonly cursor: "pointer";
        readonly transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)";
        readonly boxShadow: "rgba(232, 61, 23, 0.4) 0px 0px 2px -1px inset, 0 2px 8px rgba(255, 97, 26, 0.3)";
    };
};
declare const LOADING: {
    readonly container: {
        readonly display: "flex";
        readonly alignItems: "center";
        readonly justifyContent: "center";
        readonly padding: "48px";
        readonly color: "#666";
        readonly fontSize: "15px";
    };
    readonly spinner: {
        readonly border: "3px solid #e2e8f0";
        readonly borderTop: "3px solid COLORS.info";
    };
};
declare const ERROR: {
    readonly container: {
        readonly padding: "12px 16px";
    };
    readonly alert: {
        readonly backgroundColor: "#fef2f2";
        readonly border: "1px solid #fecaca";
        readonly color: "#ef4444";
    };
    readonly title: {
        readonly color: "#ef4444";
        readonly fontWeight: 600;
        readonly marginBottom: "4px";
        readonly fontSize: "13px";
        readonly lineHeight: 1.5;
        readonly textTransform: "uppercase";
        readonly letterSpacing: "1px";
    };
    readonly message: {
        readonly color: "#666";
        readonly marginBottom: "12px";
        readonly fontSize: "13px";
        readonly fontWeight: 400;
        readonly lineHeight: 1.4;
    };
    readonly actions: {
        readonly marginTop: "16px";
    };
};
type SpacingValue = keyof typeof SPACING;
type TypographyKey = keyof typeof TYPOGRAPHY;
type ShadowKey = keyof typeof SHADOWS;
type RadiusKey = keyof typeof RADIUS;
type DramsColorKey = keyof typeof DRAMS;
type TransitionKey = keyof typeof TRANSITIONS;
declare const APP: {
    readonly headerHeight: "64px";
    readonly maxWidth: "1400px";
    readonly contentMaxWidth: "1200px";
};
declare const GRID: {
    readonly container: {
        readonly width: "100%";
        readonly maxWidth: "1400px";
        readonly margin: "0 auto";
        readonly paddingLeft: "24px";
        readonly paddingRight: "24px";
    };
    readonly containerWide: {
        readonly width: "100%";
        readonly maxWidth: "1400px";
        readonly margin: "0 auto";
        readonly paddingLeft: "80px";
        readonly paddingRight: "80px";
    };
    readonly gap: {
        readonly xs: "4px";
        readonly sm: "8px";
        readonly md: "12px";
        readonly lg: "16px";
        readonly xl: "24px";
        readonly '2xl': "32px";
        readonly '3xl': "48px";
    };
    readonly twoColumns: {
        readonly display: "grid";
        readonly gridTemplateColumns: "1fr 1fr";
        readonly gap: "24px";
    };
    readonly twoColumnsWide: {
        readonly display: "grid";
        readonly gridTemplateColumns: "2fr 1fr";
        readonly gap: "24px";
    };
    readonly threeColumns: {
        readonly display: "grid";
        readonly gridTemplateColumns: "repeat(3, 1fr)";
        readonly gap: "24px";
    };
    readonly fourColumns: {
        readonly display: "grid";
        readonly gridTemplateColumns: "repeat(4, 1fr)";
        readonly gap: "24px";
    };
    readonly autoFill: {
        readonly display: "grid";
        readonly gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))";
        readonly gap: "24px";
    };
};
declare const LAYOUT: {
    readonly page: {
        readonly height: "100%";
        readonly width: "100%";
        readonly backgroundColor: "#ffffff";
    };
    readonly pageGray: {
        readonly height: "100%";
        readonly width: "100%";
        readonly backgroundColor: "rgb(238, 238, 238)";
    };
    readonly content: {
        readonly padding: "0 24px";
        readonly maxWidth: "100%";
    };
    readonly contentWide: {
        readonly padding: "0 80px";
        readonly maxWidth: "100%";
    };
    readonly centered: {
        readonly maxWidth: "1200px";
        readonly margin: "0 auto";
    };
    readonly pageHeader: {
        readonly padding: "24px 0";
        readonly marginBottom: "24px";
        readonly background: "rgb(238, 238, 238)";
    };
    readonly gridTwoColumns: {
        readonly display: "grid";
        readonly gridTemplateColumns: "2fr 1fr";
        readonly gap: "24px";
    };
    readonly gridFilters: {
        readonly display: "flex";
        readonly gap: "32px";
        readonly alignItems: "flex-start";
        readonly padding: "24px 0";
    };
};

/**
 * DRAMS Component Patterns
 * Pre-built component styles following Dieter Rams' principles
 * "Less but better" - tactile, pill-shaped, 3D depth
 */
declare const PILL_BUTTON: {
    readonly orange: {
        readonly background: "radial-gradient(circle at 30% 30%, rgb(255, 150, 102) 0%, rgb(255, 97, 26) 100%)";
        readonly borderRadius: "48px";
        readonly padding: "12px 24px";
        readonly color: "white";
        readonly border: "none";
        readonly cursor: "pointer";
        readonly transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)";
        readonly boxShadow: "rgba(232, 61, 23, 0.4) 0px 0px 2px -1px inset, 0 2px 8px rgba(255, 97, 26, 0.3)";
    };
    readonly gray: {
        readonly background: "rgb(238, 238, 238)";
        readonly borderRadius: "48px";
        readonly padding: "12px 24px";
        readonly color: "#333";
        readonly border: "none";
        readonly cursor: "pointer";
        readonly transition: "all 0.2s cubic-bezier(0.16, 1, 0.3, 1)";
        readonly boxShadow: "0 2px 6px rgba(0,0,0,0.08)";
    };
};
declare const TEXT_BOX: {
    readonly track: {
        readonly background: "rgb(238, 238, 238)";
        readonly borderRadius: "48px";
        readonly padding: "12px 16px";
        readonly transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)";
        readonly border: "none";
        readonly fontSize: "15px";
        readonly color: "#333";
    };
    readonly focus: {
        readonly background: "rgb(232, 232, 232)";
        readonly boxShadow: "0 4px 12px rgba(0,0,0,0.08)";
        readonly outline: "none";
    };
    readonly error: {
        readonly background: "#fef2f2";
    };
};
declare const DRAMS_CARD: {
    readonly base: {
        readonly background: "white";
        readonly borderRadius: "20px";
        readonly boxShadow: "0 4px 16px rgba(0,0,0,0.06)";
        readonly transition: "transform 0.2s, box-shadow 0.2s";
    };
    readonly hover: {
        readonly transform: "translateY(-4px)";
        readonly boxShadow: "0 8px 24px rgba(0,0,0,0.1)";
    };
};
declare const TOGGLE_SWITCH: {
    readonly track: {
        readonly background: "rgb(238, 238, 238)";
        readonly borderRadius: "48px";
        readonly width: "48px";
        readonly height: "28px";
        readonly position: "relative";
        readonly cursor: "pointer";
        readonly transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)";
    };
    readonly trackActive: {
        readonly background: "rgb(255, 97, 26)";
    };
    readonly thumb: {
        readonly position: "absolute";
        readonly top: "2px";
        readonly left: "2px";
        readonly width: "24px";
        readonly height: "24px";
        readonly borderRadius: "50%";
        readonly background: "white";
        readonly boxShadow: "0 2px 4px rgba(0,0,0,0.1)";
        readonly transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)";
    };
    readonly thumbActive: {
        readonly transform: "translateX(20px)";
    };
    readonly ledIndicator: {
        readonly position: "absolute";
        readonly top: "4px";
        readonly right: "4px";
        readonly width: "6px";
        readonly height: "6px";
        readonly borderRadius: "50%";
        readonly background: "rgb(255, 97, 26)";
        readonly boxShadow: "0 0 6px rgba(255, 97, 26, 0.6)";
    };
};
declare const SLIDER: {
    readonly track: {
        readonly background: "rgb(238, 238, 238)";
        readonly borderRadius: "48px";
        readonly height: "8px";
        readonly position: "relative";
    };
    readonly fill: {
        readonly background: "rgb(255, 97, 26)";
        readonly height: "100%";
        readonly borderRadius: "48px";
    };
    readonly thumb: {
        readonly position: "absolute";
        readonly top: "50%";
        readonly transform: "translate(-50%, -50%)";
        readonly width: "24px";
        readonly height: "24px";
        readonly borderRadius: "50%";
        readonly background: "radial-gradient(circle at 30% 30%, rgb(255, 150, 102) 0%, rgb(255, 97, 26) 100%)";
        readonly boxShadow: "0 2px 8px rgba(255, 97, 26, 0.4)";
        readonly cursor: "grab";
        readonly transition: "all 0.2s cubic-bezier(0.16, 1, 0.3, 1)";
    };
    readonly thumbHover: {
        readonly transform: "translate(-50%, -50%) scale(1.1)";
        readonly boxShadow: "0 4px 12px rgba(255, 97, 26, 0.5)";
    };
};
declare const SELECT_BOX: {
    readonly base: {
        readonly appearance: "none";
        readonly paddingRight: "24px";
        readonly backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23999' d='M6 8L1 3h10z'/%3E%3C/svg%3E\")";
        readonly backgroundRepeat: "no-repeat";
        readonly backgroundPosition: "right 12px center";
        readonly cursor: "pointer";
        readonly background: "rgb(238, 238, 238)";
        readonly borderRadius: "48px";
        readonly padding: "12px 16px";
        readonly transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)";
        readonly border: "none";
        readonly fontSize: "15px";
        readonly color: "#333";
    };
    readonly focus: {
        readonly background: "rgb(232, 232, 232)";
        readonly boxShadow: "0 4px 12px rgba(0,0,0,0.08)";
        readonly outline: "none";
    };
};
declare const QUANTITY_CONTROL: {
    readonly container: {
        readonly display: "flex";
        readonly alignItems: "center";
        readonly gap: "8px";
        readonly background: "rgb(238, 238, 238)";
        readonly borderRadius: "48px";
        readonly padding: "4px 12px";
    };
    readonly button: {
        readonly width: "28px";
        readonly height: "28px";
        readonly borderRadius: "50%";
        readonly border: "none";
        readonly background: "white";
        readonly color: "#333";
        readonly fontSize: "18px";
        readonly fontWeight: 600;
        readonly cursor: "pointer";
        readonly display: "flex";
        readonly alignItems: "center";
        readonly justifyContent: "center";
        readonly transition: "all 0.2s cubic-bezier(0.16, 1, 0.3, 1)";
        readonly boxShadow: "0 1px 3px rgba(0,0,0,0.1)";
    };
    readonly buttonActive: {
        readonly background: "rgb(255, 97, 26)";
        readonly color: "white";
    };
    readonly value: {
        readonly minWidth: "24px";
        readonly textAlign: "center";
        readonly fontSize: "13px";
        readonly fontWeight: 500;
        readonly lineHeight: 1.5;
        readonly textTransform: "uppercase";
        readonly letterSpacing: "1px";
    };
};
declare const BADGE: {
    readonly base: {
        readonly display: "inline-flex";
        readonly alignItems: "center";
        readonly padding: "4px 12px";
        readonly borderRadius: "48px";
        readonly fontSize: "13px";
        readonly fontWeight: 500;
        readonly textTransform: "capitalize";
    };
    readonly success: {
        readonly background: "#f0fdf4";
        readonly color: "#10b981";
    };
    readonly warning: {
        readonly background: "#fef3c7";
        readonly color: "#f59e0b";
    };
    readonly error: {
        readonly background: "#fef2f2";
        readonly color: "#ef4444";
    };
    readonly info: {
        readonly background: "#eff6ff";
        readonly color: "#3b82f6";
    };
};
declare const DRAMS_EMPTY_STATE: {
    readonly container: {
        readonly textAlign: "center";
        readonly padding: "48px 24px";
        readonly background: "white";
        readonly borderRadius: "20px";
    };
    readonly icon: {
        readonly width: "64px";
        readonly height: "64px";
        readonly margin: "0 auto 16px";
        readonly opacity: 0.3;
    };
    readonly title: {
        readonly color: "#333";
        readonly marginBottom: "8px";
        readonly fontSize: "20px";
        readonly fontWeight: 400;
        readonly letterSpacing: "-0.25px";
        readonly lineHeight: 1.4;
    };
    readonly message: {
        readonly color: "#999";
        readonly marginBottom: "24px";
        readonly fontSize: "15px";
        readonly fontWeight: 400;
        readonly lineHeight: 1.5;
    };
    readonly cta: {
        readonly marginTop: "16px";
        readonly background: "radial-gradient(circle at 30% 30%, rgb(255, 150, 102) 0%, rgb(255, 97, 26) 100%)";
        readonly borderRadius: "48px";
        readonly padding: "12px 24px";
        readonly color: "white";
        readonly border: "none";
        readonly cursor: "pointer";
        readonly transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)";
        readonly boxShadow: "rgba(232, 61, 23, 0.4) 0px 0px 2px -1px inset, 0 2px 8px rgba(255, 97, 26, 0.3)";
    };
};

/**
 * DRAMS Product Card
 * "Less, but better" — Minimal product display with signature orange add button
 *
 * Purpose: Display product with image, details, and add to cart action
 * States: default, hover, adding
 */
interface DramsProductCardProps {
    name: string;
    category?: string;
    price: string;
    image?: string;
    badge?: string;
    rating?: number;
    onAdd?: () => void;
    onClick?: () => void;
    isAdding?: boolean;
}
declare function DramsProductCard({ name, category, price, image, badge, rating: _rating, onAdd, onClick, isAdding, }: DramsProductCardProps): react_jsx_runtime.JSX.Element;

/**
 * DRAMS Flip Card
 * "Less, but better" — 3D flip card for revealing additional content
 *
 * Purpose: Display condensed info on front, detailed specs on back
 * States: default, flipped, flipping
 */
interface DramsFlipCardProps {
    front: React__default.ReactNode;
    back: React__default.ReactNode;
    height?: number;
    onFlipChange?: (isFlipped: boolean) => void;
}
interface DramsFlipCardSpec {
    label: string;
    value: string;
}
interface DramsFlipCardFrontProps {
    title?: string;
    subtitle?: string;
    stats?: Array<{
        label: string;
        value: string;
    }>;
    hint?: string;
}
interface DramsFlipCardBackProps {
    title?: string;
    specs?: DramsFlipCardSpec[];
}
declare function FlipCardFront({ title, subtitle, stats, hint }: DramsFlipCardFrontProps): react_jsx_runtime.JSX.Element;
declare function FlipCardBack({ title, specs }: DramsFlipCardBackProps): react_jsx_runtime.JSX.Element;
declare function DramsFlipCard({ front, back, height, onFlipChange }: DramsFlipCardProps): react_jsx_runtime.JSX.Element;

/**
 * DRAMS Add Button
 * "Less, but better" — Signature orange gradient pill button
 *
 * Purpose: Primary action button with distinctive DRAMS styling
 * States: default, hover, active, disabled, loading
 */
interface DramsAddButtonProps {
    children: React__default.ReactNode;
    onClick?: () => void;
    disabled?: boolean;
    loading?: boolean;
    variant?: 'primary' | 'secondary' | 'danger';
    size?: 'sm' | 'md' | 'lg';
    fullWidth?: boolean;
}
declare function DramsAddButton({ children, onClick, disabled, loading, variant, size, fullWidth, }: DramsAddButtonProps): react_jsx_runtime.JSX.Element;

interface AgentChatMessage {
    type: 'user' | 'assistant' | 'result';
    subtype?: string;
    content?: string;
    timestamp?: number;
    status?: string;
    data?: any;
    error?: string;
    errors?: string[];
}
interface AgentChatProps {
    /** API endpoint for the agent */
    endpoint: string;
    /** Placeholder text for the input */
    placeholder?: string;
    /** Title displayed in the chat header */
    title?: string;
    /** Session ID for conversation persistence */
    sessionId?: string;
    /** Callback when a message is received */
    onMessage?: (message: AgentChatMessage) => void;
    /** Fixed height for the chat container (default: 600px) */
    height?: CSSProperties['height'];
    /** Whether to show the empty state message */
    showEmptyState?: boolean;
    /** Empty state message */
    emptyStateMessage?: string;
}
/**
 * AgentChat - DRAMS-styled chat component for AI agent interactions
 *
 * DRAMS Principles Applied:
 * - Useful: Clear input, visible messages, obvious send action
 * - Understandable: Familiar chat interface with typing indicator
 * - Unobtrusive: Clean card design, minimal chrome
 * - Honest: Visual feedback for loading/error states
 *
 * @example
 * ```tsx
 * <AgentChat
 *   endpoint="/api/agent/buyer"
 *   title="Shopping Assistant"
 *   placeholder="Ask me anything about products..."
 *   height="500px"
 * />
 * ```
 */
declare function AgentChat({ endpoint, placeholder, title, sessionId: initialSessionId, onMessage, height, showEmptyState, emptyStateMessage, }: AgentChatProps): JSX.Element;

interface RollingSearchProps {
    onSearch?: (query: string) => void;
    placeholder?: string;
}
declare function RollingSearch({ onSearch, placeholder }: RollingSearchProps): react_jsx_runtime.JSX.Element;

type PageVariant = 'default' | 'gray' | 'centered';
interface PageLayoutProps {
    children: ReactNode;
    /** Page variant */
    variant?: PageVariant;
    /** Page title */
    title?: string;
    /** Page subtitle */
    subtitle?: string;
    /** Custom content padding */
    padding?: string;
    /** Custom max width */
    maxWidth?: string;
    /** Show page header section */
    showHeader?: boolean;
}
/**
 * PageLayout - Consistent page layout wrapper
 * Uses GRID system for all spacing (Thorough, Configurable)
 *
 * Variants:
 * - 'default': White background, uses GRID.containerWide
 * - 'gray': Gray background, centered content
 * - 'centered': White background, vertically centered
 */
declare function PageLayout({ children, variant, title, subtitle, showHeader, }: PageLayoutProps): JSX.Element;
/**
 * PageHeader - Reusable page header component
 */
interface PageHeaderProps {
    title: string;
    subtitle?: string;
    actions?: ReactNode;
}
declare function PageHeader({ title, subtitle, actions }: PageHeaderProps): JSX.Element;

interface DramsInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'data-focused'> {
    /** Error state */
    error?: boolean;
}
declare const DramsInput: React$1.ForwardRefExoticComponent<DramsInputProps & React$1.RefAttributes<HTMLInputElement>>;

interface DramsDropdownOption {
    value: string;
    label: string;
}
interface DramsDropdownProps {
    options: ReadonlyArray<DramsDropdownOption>;
    value?: string;
    onChange?: (value: string) => void;
    placeholder?: string;
    disabled?: boolean;
    className?: string;
    style?: CSSProperties;
    id?: string;
}
declare function DramsDropdown({ options, value, onChange, placeholder, disabled, className, style, }: DramsDropdownProps): react_jsx_runtime.JSX.Element;

interface DramsToggleProps {
    checked?: boolean;
    onChange?: (checked: boolean) => void;
    disabled?: boolean;
    label?: string;
    className?: string;
    style?: CSSProperties;
    id?: string;
}
declare function DramsToggle({ checked, onChange, disabled, label, className, style, id, }: DramsToggleProps): react_jsx_runtime.JSX.Element;

type DramsButtonVariant = 'primary' | 'secondary' | 'danger' | 'gray';
interface DramsButtonProps extends Omit<React__default.ButtonHTMLAttributes<HTMLButtonElement>, 'style'> {
    /** Button variant */
    variant?: DramsButtonVariant;
    /** Full width */
    fullWidth?: boolean;
    /** Loading state */
    loading?: boolean;
}
declare const DramsButton: React__default.ForwardRefExoticComponent<DramsButtonProps & React__default.RefAttributes<HTMLButtonElement>>;

interface DramsRadioOption {
    value: string;
    label: string;
    description?: string;
    disabled?: boolean;
}
interface DramsRadioGroupProps {
    name: string;
    options: DramsRadioOption[];
    value: string;
    onChange: (value: string) => void;
    style?: CSSProperties;
    className?: string;
}
declare function DramsRadioGroup({ name, options, value, onChange, style, className, }: DramsRadioGroupProps): JSX.Element;

interface DramsTabOption {
    value: string;
    label: string;
    count?: number;
    disabled?: boolean;
}
interface DramsTabGroupProps {
    options: DramsTabOption[];
    value: string;
    onChange: (value: string) => void;
    style?: CSSProperties;
    className?: string;
}
declare function DramsTabGroup({ options, value, onChange, style, className, }: DramsTabGroupProps): JSX.Element;

interface DramsEmptyStateProps {
    icon?: string;
    title: string;
    message?: string;
    actionLabel?: string;
    onAction?: () => void;
    style?: CSSProperties;
    className?: string;
}
declare function DramsEmptyState({ icon, title, message, actionLabel, onAction, style, className, }: DramsEmptyStateProps): JSX.Element;

interface DramsSpinnerProps {
    size?: 'sm' | 'md' | 'lg';
    message?: string;
    style?: CSSProperties;
    className?: string;
}
declare function DramsSpinner({ size, message, style, className, }: DramsSpinnerProps): JSX.Element;

/**
 * DRAMS Tactile Patterns
 * 3D depth effects, shadows, and tactile sensations
 * Following Dieter Rams' principles: Innovative, Aesthetic, Thorough
 */
declare const orangeBall: {
    background: string;
    boxShadow: string;
};
declare const grayTrack: {
    background: "rgb(238, 238, 238)";
    borderRadius: string;
};
declare const cardLift: {
    transition: string;
    transform: string;
    boxShadow: string;
};
declare const concave: {
    boxShadow: string;
};
declare const convex: {
    boxShadow: string;
};
declare const innerGlow: {
    boxShadow: string;
};
declare const softShadow: {
    boxShadow: string;
};
declare const mediumShadow: {
    boxShadow: string;
};
declare const focusRing: {
    outline: string;
    boxShadow: string;
};
declare const pressed: {
    transform: string;
    boxShadow: string;
};
declare const disabled: {
    opacity: number;
    cursor: string;
    filter: string;
};
declare const shimmer: {
    background: string;
    backgroundSize: string;
    animation: string;
};
declare const animations: {
    shimmer: string;
    pulse: string;
    bounce: string;
    slideUp: string;
};
declare const hover: {
    lift: string;
    brighten: string;
};
declare const active: {
    scale: string;
    press: string;
};

export { APP, AgentChat, type AgentChatMessage, type AgentChatProps, BADGE, BUTTON, CARD, COLORS, DRAMS, DRAMS_CARD, DRAMS_EMPTY_STATE, DramsAddButton, type DramsAddButtonProps, DramsButton, type DramsButtonProps, type DramsButtonVariant, type DramsColorKey, DramsDropdown, type DramsDropdownOption, type DramsDropdownProps, DramsEmptyState, type DramsEmptyStateProps, DramsFlipCard, type DramsFlipCardBackProps, type DramsFlipCardFrontProps, type DramsFlipCardProps, type DramsFlipCardSpec, DramsInput, type DramsInputProps, DramsProductCard, type DramsProductCardProps, DramsRadioGroup, type DramsRadioGroupProps, type DramsRadioOption, DramsSpinner, type DramsSpinnerProps, DramsTabGroup, type DramsTabGroupProps, type DramsTabOption, DramsToggle, type DramsToggleProps, EMPTY_STATE, ERROR, FlipCardBack, FlipCardFront, GRID, INPUT, LAYOUT, LOADING, NAV, PILL_BUTTON, PageHeader, type PageHeaderProps, PageLayout, type PageLayoutProps, type PageVariant, QUANTITY_CONTROL, RADIUS, type RadiusKey, RollingSearch, type RollingSearchProps, SELECT_BOX, SHADOWS, SLIDER, SPACING, type ShadowKey, type SpacingValue, TEXT_BOX, TOGGLE_SWITCH, TRANSITIONS, TYPOGRAPHY, type TransitionKey, type TypographyKey, active, animations, cardLift, concave, convex, disabled, focusRing, grayTrack, hover, innerGlow, mediumShadow, orangeBall, pressed, shimmer, softShadow };
