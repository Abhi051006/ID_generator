// Format A — PFP Frame Template Constants
// Canvas: 1080 × 1080 px

export const PFP_CANVAS_W = 1080;
export const PFP_CANVAS_H = 1080;

// Photo region: circular, centered
export const PFP_PHOTO_CX = 540;   // center x
export const PFP_PHOTO_CY = 470;   // center y (slightly above center)
export const PFP_PHOTO_RADIUS = 330; // radius

// Colors
export const COLORS = {
  bgDark:     '#000000',
  bgMid:      '#031019',
  navy:       '#2A465C',
  coral:      '#316D92',
  coralLight: '#468CB7',
  gold:       '#316D92',
  goldLight:  '#5296C0',
  teal:       '#8D9EA5',
  white:      '#FFFFFF',
  offWhite:   '#E2ECF0',
  dim:        'rgba(141, 158, 165, 0.12)',
} as const;

// Typography on canvas
export const FONT_FAMILY = 'Inter, system-ui, -apple-system, sans-serif';

// Branding text positions
export const BRAND_TEXT_Y = 920;
export const BRAND_SUBTITLE_Y = 960;
export const BRAND_TAGLINE_Y = 993;
