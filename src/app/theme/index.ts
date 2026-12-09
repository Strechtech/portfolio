// Exporta toda la configuración de tema centralizada
export * from './colors';
export * from './typography';
export * from './effects';

// Importar para uso centralizadio
import { THEME_COLORS } from './colors';
import { TYPOGRAPHY } from './typography';
import { VISUAL_EFFECTS } from './effects';

/**
 * Configuración centralizada del tema del portafolio.
 *
 * Uso en componentes:
 * ```ts
 * import { THEME_CONFIG } from '@/app/theme';
 *
 * // En templates:
 * [ngClass]="THEME_CONFIG.cardClass"
 * ```
 *
 * Ventajas:
 * - Cambios globales en un solo lugar
 * - Consistencia visual garantizada
 * - Fácil mantenimiento
 * - Reutilización de patrones
 */
export const THEME_CONFIG = {
  colors: THEME_COLORS,
  typography: TYPOGRAPHY,
  effects: VISUAL_EFFECTS,

  // Presets comunes
  presets: {
    pageSection: {
      container: 'mx-auto max-w-7xl px-4',
      header: 'mb-12 md:mb-16',
      grid: 'mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3',
    },

    card: {
      base: 'rounded-xl border border-base-300/70 bg-base-100/60 p-6 shadow-sm hover:shadow-md transition-all duration-300',
      elevated: 'rounded-xl border border-base-300 bg-gradient-to-br from-base-200/50 to-base-100 p-6 shadow-lg hover:shadow-lg transition-all duration-300',
      certificate: 'rounded-2xl border-2 border-amber-200/40 bg-gradient-to-br from-amber-50/95 via-yellow-50/90 to-orange-50/85 p-8 shadow-lg hover:shadow-2xl transition-all duration-300',
    },

    button: {
      primary: 'btn btn-primary shadow-md hover:shadow-lg transition-shadow duration-300',
      secondary: 'btn btn-secondary shadow-md hover:shadow-lg transition-shadow duration-300',
      ghost: 'btn btn-ghost hover:bg-base-200 transition-colors duration-300',
    },

    icon: {
      primary: 'size-12 place-items-center rounded-lg bg-gradient-to-br from-primary/20 to-primary/5 text-primary transition-all group-hover:from-primary/40 group-hover:to-primary/20 group-hover:scale-110',
      certificate: 'size-16 place-items-center rounded-full bg-gradient-to-br from-amber-300 to-amber-500 text-white shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-transform',
    },

    text: {
      pageTitle: 'text-4xl sm:text-5xl font-bold tracking-tight',
      sectionTitle: 'text-3xl sm:text-4xl font-bold tracking-tight',
      description: 'text-base text-base-content/70',
      metadata: 'text-xs font-semibold text-base-content/60 uppercase tracking-wider',
    },
  },
};

export default THEME_CONFIG;
