// Tokens de color del Figma - Material Design 3
export const THEME_COLORS = {
  // Primario (Azul Índigo)
  primary: {
    main: '#3625CD',           // primary
    container: '#5046E5',      // primary-container
    onPrimary: '#FFFFFF',      // on-primary
    onPrimaryContainer: '#E8DEFD',
  },

  // Secundario (Verde Azulado)
  secondary: {
    main: '#006A61',           // secondary
    container: '#8BF2E4',      // secondary-container
    onSecondary: '#FFFFFF',
    onSecondaryContainer: '#00201A',
  },

  // Terciario (Naranja)
  tertiary: {
    main: '#7E3000',
    container: '#FFB58B',
    onTertiary: '#FFFFFF',
    onTertiaryContainer: '#2D1200',
  },

  // Superficie / Fondo
  surface: {
    main: '#FCF8FF',           // surface / background
    container: '#F0ECF9',      // surface-container
    variant: '#EEE9F2',
  },

  // Contornos
  outline: {
    main: '#777587',           // outline
    variant: '#C7C4D8',        // outline-variant
  },

  // Estados
  status: {
    success: '#15803D',
    error: '#BA1A1A',
    warning: '#FFA500',
    info: '#3625CD',
  },

  // Neutros (escala de grises)
  neutral: {
    white: '#FFFFFF',
    black: '#000000',
    gray50: '#FAFAFA',
    gray100: '#F5F5F5',
    gray200: '#EEEEEE',
    gray300: '#E0E0E0',
    gray500: '#9E9E9E',
    gray700: '#616161',
    gray900: '#212121',
  },

  // Gradientes
  gradients: {
    primary: 'from-[#3625CD] to-[#5046E5]',
    secondary: 'from-[#006A61] to-[#8BF2E4]',
    tertiary: 'from-[#7E3000] to-[#FFB58B]',
  },
};

// Variables CSS personalizadas para usar en Tailwind
export const CSS_VARIABLES = {
  '--color-primary': '#3625CD',
  '--color-primary-container': '#5046E5',
  '--color-on-primary': '#FFFFFF',
  '--color-secondary': '#006A61',
  '--color-secondary-container': '#8BF2E4',
  '--color-on-secondary': '#FFFFFF',
  '--color-tertiary': '#7E3000',
  '--color-surface': '#FCF8FF',
  '--color-surface-container': '#F0ECF9',
  '--color-outline': '#777587',
  '--color-outline-variant': '#C7C4D8',
  '--color-success': '#15803D',
  '--color-error': '#BA1A1A',
};

export const COLOR_CLASSES = {
  // Backgrounds
  bgPrimary: 'bg-[#3625CD]',
  bgPrimaryContainer: 'bg-[#5046E5]',
  bgSecondary: 'bg-[#006A61]',
  bgSecondaryContainer: 'bg-[#8BF2E4]',
  bgTertiary: 'bg-[#7E3000]',
  bgSurface: 'bg-[#FCF8FF]',
  bgSurfaceContainer: 'bg-[#F0ECF9]',

  // Text
  textPrimary: 'text-[#3625CD]',
  textSecondary: 'text-[#006A61]',
  textTertiary: 'text-[#7E3000]',
  textOnPrimary: 'text-white',
  textOutline: 'text-[#777587]',

  // Borders
  borderPrimary: 'border-[#3625CD]',
  borderSecondary: 'border-[#006A61]',
  borderOutline: 'border-[#777587]',
  borderOutlineVariant: 'border-[#C7C4D8]',

  // Hover effects
  hoverPrimary: 'hover:bg-[#2817A8] hover:text-white',
  hoverSecondary: 'hover:bg-[#004D47] hover:text-white',
};
