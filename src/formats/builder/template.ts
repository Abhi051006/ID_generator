// Format B — Builder ID Card Template Constants
// Canvas: 1200 × 1500 px

export const CARD_CANVAS_W = 1200;
export const CARD_CANVAS_H = 1500;

// Photo region
export const PHOTO_X = 80;
export const PHOTO_Y = 180;
export const PHOTO_W = 380;
export const PHOTO_H = 380;
export const PHOTO_RADIUS = 20; // rounded corners

// Text layout
export const TEXT_X = 530;          // left edge of text column
export const TEXT_MAX_W = 580;      // max text width

// Text vertical positions
export const BUILDER_LABEL_Y = 230;
export const NAME_Y = 330;
export const ROLE_Y = 440;
export const SECONDARY_Y = 510;

// Footer
export const FOOTER_Y = CARD_CANVAS_H - 180;

export const COLORS = {
  bgDark:     '#000000',
  bgCard:     '#031019',
  navy:       '#2A465C',
  coral:      '#316D92',
  coralLight: '#468CB7',
  gold:       '#316D92',
  goldLight:  '#5296C0',
  teal:       '#8D9EA5',
  tealDark:   '#2A465C',
  white:      '#FFFFFF',
  offWhite:   '#E2ECF0',
  dim:        'rgba(141, 158, 165, 0.12)',
  dimMed:     'rgba(141, 158, 165, 0.25)',
} as const;

export const FONT_FAMILY = 'Inter, system-ui, -apple-system, sans-serif';
