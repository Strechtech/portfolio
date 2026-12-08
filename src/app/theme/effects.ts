// Efectos visuales centralizados (sombras, gradientes, transiciones)
export const VISUAL_EFFECTS = {
  // Shadows
  shadows: {
    none: 'shadow-none',
    sm: 'shadow-sm',
    base: 'shadow',
    md: 'shadow-md',
    lg: 'shadow-lg',
    xl: 'shadow-xl',
    elevation: 'shadow-2xl',
  },

  // Transitions
  transitions: {
    fast: 'transition-all duration-100',
    normal: 'transition-all duration-200',
    slow: 'transition-all duration-300',
    slowest: 'transition-all duration-500',
  },

  // Blur effects
  blur: {
    none: 'blur-0',
    sm: 'blur-sm',
    base: 'blur',
    md: 'blur-md',
    lg: 'blur-lg',
    xl: 'blur-xl',
  },

  // Scale/Transform
  scale: {
    hover: 'group-hover:scale-105 transition-transform duration-200',
    hoverSmall: 'group-hover:scale-110 transition-transform duration-200',
    lift: 'hover:translate-y-[-4px] transition-all duration-200',
  },

  // Opacity
  opacity: {
    ghost: 'opacity-0 group-hover:opacity-100 transition-opacity duration-200',
    fade: 'opacity-60 hover:opacity-100 transition-opacity duration-150',
  },

  // Gradient backgrounds
  gradientBg: {
    primary: 'bg-gradient-to-br from-blue-50 to-blue-100',
    secondary: 'bg-gradient-to-br from-violet-50 to-violet-100',
    warm: 'bg-gradient-to-br from-amber-50 via-yellow-50 to-orange-50',
    cool: 'bg-gradient-to-br from-blue-50 via-cyan-50 to-teal-50',
  },

  // Gradient text
  gradientText: 'bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent',

  // Gradient borders
  gradientBorder: 'border-gradient-to-r border-transparent',

  // Ring effects (focus states)
  ring: {
    primary: 'ring-2 ring-blue-500 ring-offset-2',
    secondary: 'ring-2 ring-violet-500 ring-offset-2',
  },

  // Glow effects
  glow: {
    sm: 'drop-shadow-md',
    md: 'drop-shadow-lg',
    lg: 'drop-shadow-2xl',
  },
};

export const EFFECT_CLASSES = {
  // Card elevations
  cardBase: 'rounded-xl border border-base-300/70 bg-base-100/60 shadow-sm hover:shadow-md transition-all duration-300',
  cardElevated: 'rounded-xl border border-base-300 bg-gradient-to-br from-base-200/50 to-base-100 shadow-lg hover:shadow-xl transition-all duration-300',
  cardCertificate: 'rounded-2xl border-2 border-amber-200/40 bg-gradient-to-br from-amber-50/95 via-yellow-50/90 to-orange-50/85 shadow-lg hover:shadow-2xl transition-all duration-300',

  // Hover states
  hoverLift: 'hover:translate-y-[-2px] transition-transform duration-200',
  hoverGlow: 'hover:shadow-lg transition-shadow duration-200',
  hoverScale: 'hover:scale-105 transition-transform duration-200',

  // Backdrop
  backdropBlur: 'backdrop-blur-sm',
  backdropBlurMd: 'backdrop-blur-md',

  // Animations
  fadeIn: 'animate-fade-in',
  slideUp: 'animate-slide-up',
  pulse: 'animate-pulse',
};

// Clases reutilizables para componentes
export const COMPONENT_EFFECTS = {
  // Botones
  button: {
    primary: 'btn btn-primary shadow-md hover:shadow-lg transition-shadow',
    secondary: 'btn btn-secondary shadow-md hover:shadow-lg transition-shadow',
    ghost: 'btn btn-ghost hover:bg-base-200',
  },

  // Tarjetas
  skillCard: 'rounded-xl border border-base-300/60 bg-gradient-to-br from-base-200/80 to-base-300/40 p-6 shadow-md hover:shadow-lg transition-all duration-300 hover:border-primary/40',
  projectCard: 'ring-gradient card-lift rounded-box border border-base-300/60 bg-base-200/60 p-6 hover:shadow-lg transition-all duration-300',

  // Badges
  badge: 'rounded-full border border-base-300 bg-base-100/60 px-3 py-1.5 text-sm font-medium transition-all duration-200 hover:border-primary hover:bg-primary/10 hover:text-primary hover:shadow-sm',

  // Links
  link: 'text-primary hover:underline underline-offset-2 transition-colors duration-200',
};
