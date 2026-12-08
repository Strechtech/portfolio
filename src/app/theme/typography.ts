// Configuración tipográfica Figma - Material Design 3
// Fuentes: Red Hat Text, Radio Canada Big, Fira Code

export const TYPOGRAPHY = {
  // Display - Red Hat Text 700
  display: {
    lg: 'font-redHatText text-5xl sm:text-6xl font-bold leading-tight tracking-tight',
    md: 'font-redHatText text-4xl sm:text-5xl font-bold leading-snug tracking-tight',
    sm: 'font-redHatText text-3xl sm:text-4xl font-bold leading-snug',
  },

  // Headline - Red Hat Text 700
  headline: {
    lg: 'font-redHatText text-3xl font-bold leading-snug tracking-tight',
    md: 'font-redHatText text-2xl font-bold leading-snug',
    sm: 'font-redHatText text-xl font-bold leading-tight',
  },

  // Title - Red Hat Text 600
  title: {
    lg: 'font-redHatText text-xl font-semibold leading-normal',
    md: 'font-redHatText text-lg font-semibold leading-normal',
    sm: 'font-redHatText text-base font-semibold leading-normal',
  },

  // Body - Radio Canada Big 400
  body: {
    lg: 'font-radioCanada text-lg leading-relaxed',
    md: 'font-radioCanada text-base leading-relaxed',
    sm: 'font-radioCanada text-sm leading-relaxed',
  },

  // Label - Radio Canada Big 500
  label: {
    lg: 'font-radioCanada text-lg font-medium leading-normal',
    md: 'font-radioCanada text-base font-medium leading-normal',
    sm: 'font-radioCanada text-sm font-medium leading-normal',
  },

  // Mono - Fira Code 500 (para código, etiquetas)
  mono: {
    md: 'font-firaCode text-base font-medium leading-normal',
    sm: 'font-firaCode text-sm font-medium leading-normal',
  },
};

export const TYPOGRAPHY_CLASSES = {
  // Display (secciones principales)
  displayLg: 'font-redHatText text-5xl sm:text-6xl font-bold leading-tight',
  headlineLg: 'font-redHatText text-3xl font-bold leading-snug',
  headlineMd: 'font-redHatText text-2xl font-bold leading-snug',

  // Body text
  bodyMd: 'font-radioCanada text-base leading-relaxed',
  bodySm: 'font-radioCanada text-sm leading-relaxed',

  // Labels & metadata
  labelMd: 'font-radioCanada text-base font-medium uppercase tracking-wide',
  labelSm: 'font-radioCanada text-sm font-medium uppercase tracking-wider',

  // Código/Tags
  monoMd: 'font-firaCode text-base font-medium',
  monoSm: 'font-firaCode text-sm font-medium',

  // Combinations
  pageTitle: 'font-redHatText text-5xl sm:text-6xl font-bold leading-tight',
  sectionTitle: 'font-redHatText text-3xl font-bold leading-snug',
  cardTitle: 'font-redHatText text-xl font-bold leading-tight',
  description: 'font-radioCanada text-base leading-relaxed opacity-80',
  metadata: 'font-radioCanada text-xs font-medium uppercase tracking-wide opacity-60',
  badge: 'font-firaCode text-xs font-medium',

  // Links
  link: 'font-radioCanada font-medium transition-colors duration-200',
  linkUnderline: 'underline underline-offset-2 hover:no-underline',

  // Gradient text
  gradientText: 'bg-gradient-to-r from-[#3625CD] to-[#006A61] bg-clip-text text-transparent',
};

export const FONT_WEIGHTS = {
  thin: 100,
  extralight: 200,
  light: 300,
  normal: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
  extrabold: 800,
  black: 900,
};

// Google Fonts imports
export const GOOGLE_FONTS_LINK = 'https://fonts.googleapis.com/css2?family=Red+Hat+Text:wght@400;500;600;700&family=Radio+Canada+Big:wght@400;500;600;700&family=Fira+Code:wght@400;500;600;700&display=swap';
