/** Premium design tokens — visual only, no business logic */
export const colors = {
  dark: {
    bg: {
      default: "#09090B",
      elevated: "#111827",
      subtle: "#18181B",
    },
    card: {
      default: "#1E1E24",
      elevated: "#20232A",
    },
    border: {
      default: "#374151",
      subtle: "rgba(55, 65, 81, 0.5)",
    },
    text: {
      primary: "#FFFFFF",
      secondary: "#D1D5DB",
      muted: "#6B7280",
    },
    accent: {
      indigo: "#6366F1",
      violet: "#8B5CF6",
      blue: "#3B82F6",
      emerald: "#10B981",
      cyan: "#06B6D4",
      amber: "#F59E0B",
      rose: "#F43F5E",
    },
  },
  light: {
    bg: {
      default: "#F8FAFC",
      elevated: "#FFFFFF",
      subtle: "#F1F5F9",
    },
    card: {
      default: "#FFFFFF",
      elevated: "#FAFBFC",
    },
    border: {
      default: "#E2E8F0",
      subtle: "rgba(226, 232, 240, 0.8)",
    },
    text: {
      primary: "#0F172A",
      secondary: "#475569",
      muted: "#94A3B8",
    },
  },
} as const;

export const shadows = {
  sm: "0 1px 2px rgba(0, 0, 0, 0.25)",
  md: "0 4px 12px rgba(0, 0, 0, 0.2)",
  lg: "0 8px 24px rgba(0, 0, 0, 0.25)",
  glow: "0 0 20px rgba(99, 102, 241, 0.15)",
  cardHover: "0 8px 32px rgba(0, 0, 0, 0.3)",
} as const;

export const transitions = {
  fast: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
  normal: "250ms cubic-bezier(0.4, 0, 0.2, 1)",
  slow: "350ms cubic-bezier(0.4, 0, 0.2, 1)",
} as const;

export const gradients = {
  primary: "linear-gradient(135deg, #6366F1 0%, #8B5CF6 50%, #3B82F6 100%)",
  primarySubtle: "linear-gradient(135deg, rgba(99,102,241,0.15) 0%, rgba(139,92,246,0.1) 100%)",
  hero: "linear-gradient(135deg, #09090B 0%, #111827 40%, #1E1B4B 100%)",
  heroLight: "linear-gradient(135deg, #F8FAFC 0%, #EEF2FF 50%, #F0FDF4 100%)",
  card: "linear-gradient(135deg, rgba(99,102,241,0.08) 0%, rgba(139,92,246,0.04) 100%)",
  accent: "linear-gradient(135deg, #10B981 0%, #06B6D4 100%)",
  mesh:
    "radial-gradient(ellipse at 20% 50%, rgba(99,102,241,0.15) 0%, transparent 50%), radial-gradient(ellipse at 80% 20%, rgba(139,92,246,0.12) 0%, transparent 50%), radial-gradient(ellipse at 60% 80%, rgba(59,130,246,0.08) 0%, transparent 50%)",
} as const;
