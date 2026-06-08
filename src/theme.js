// Central design tokens for a clean, professional food-delivery UI.
export const COLORS = {
  primary: '#FC8019', // Swiggy-style orange
  primaryDark: '#E2710E',
  primaryLight: '#FFF3E8',
  accent: '#E23744', // Zomato-style red

  bg: '#F6F7F9',
  surface: '#FFFFFF',
  surfaceAlt: '#FAFBFC',
  border: '#ECEEF2',
  divider: '#F1F2F5',

  text: '#15171E',
  textMuted: '#6B7280',
  textFaint: '#9CA3AF',

  veg: '#0F8A65',
  nonVeg: '#C0392B',
  rating: '#1BA672',
  star: '#FFB100',

  success: '#0F8A65',
  danger: '#E23744',
  info: '#2F6FED',
};

// Soft, diffuse base shadow used by cards across the app.
export const SHADOW = {
  shadowColor: '#0B1220',
  shadowOpacity: 0.06,
  shadowRadius: 16,
  shadowOffset: { width: 0, height: 6 },
  elevation: 3,
};

// Lighter elevation for buttons / small chips.
export const SHADOW_SM = {
  shadowColor: '#0B1220',
  shadowOpacity: 0.05,
  shadowRadius: 8,
  shadowOffset: { width: 0, height: 3 },
  elevation: 2,
};

// Stronger elevation for floating bars / bottom sheets.
export const SHADOW_LG = {
  shadowColor: '#0B1220',
  shadowOpacity: 0.12,
  shadowRadius: 24,
  shadowOffset: { width: 0, height: 10 },
  elevation: 8,
};

export const RADIUS = { sm: 8, md: 12, lg: 16, xl: 22, pill: 999 };
export const SPACING = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24 };

export const FONT = {
  h1: { fontSize: 26, fontWeight: '800', color: COLORS.text, letterSpacing: -0.5 },
  h2: { fontSize: 21, fontWeight: '800', color: COLORS.text, letterSpacing: -0.3 },
  h3: { fontSize: 17, fontWeight: '700', color: COLORS.text, letterSpacing: -0.2 },
  body: { fontSize: 14, color: COLORS.text, lineHeight: 20 },
  muted: { fontSize: 13, color: COLORS.textMuted, lineHeight: 18 },
  small: { fontSize: 12, color: COLORS.textMuted },
};
