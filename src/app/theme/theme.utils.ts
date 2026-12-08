// Utilidades para trabajar con el sistema de temas

import { THEME_CONFIG } from './index';

/**
 * Combina múltiples clases de forma segura
 */
export function combineClasses(...classes: (string | undefined | null)[]): string {
  return classes.filter(Boolean).join(' ');
}

/**
 * Obtiene un preset de tema
 */
export function getThemePreset<T extends keyof typeof THEME_CONFIG.presets>(
  category: T,
  variant: keyof typeof THEME_CONFIG.presets[T] = 'base' as any
): string {
  const preset = THEME_CONFIG.presets[category] as any;
  return preset?.[variant] || '';
}

/**
 * Builds dynamic class strings with conditions
 */
export function buildClass(
  baseClass: string,
  conditions?: Record<string, boolean>,
  additionalClasses?: string
): string {
  let result = baseClass;

  if (conditions) {
    Object.entries(conditions).forEach(([className, shouldAdd]) => {
      if (shouldAdd) {
        result += ` ${className}`;
      }
    });
  }

  if (additionalClasses) {
    result += ` ${additionalClasses}`;
  }

  return result;
}

/**
 * Obtiene clases de tarjeta según el tipo
 */
export function getCardClass(type: 'base' | 'elevated' | 'certificate' = 'base'): string {
  return THEME_CONFIG.presets.card[type];
}

/**
 * Obtiene clases de botón según el tipo
 */
export function getButtonClass(type: 'primary' | 'secondary' | 'ghost' = 'primary'): string {
  return THEME_CONFIG.presets.button[type];
}

/**
 * Obtiene clases de texto según el tipo
 */
export function getTextClass(type: 'pageTitle' | 'sectionTitle' | 'description' | 'metadata' = 'description'): string {
  return THEME_CONFIG.presets.text[type];
}

/**
 * Obtiene clases de icono según el tipo
 */
export function getIconClass(type: 'primary' | 'certificate' = 'primary'): string {
  return THEME_CONFIG.presets.icon[type];
}

/**
 * Genera un color dinámico en Tailwind
 */
export function colorClass(color: string, intensity: number = 500): string {
  return `text-${color}-${intensity}`;
}

/**
 * Obtiene clases de animación
 */
export function getAnimationClass(type: 'fadeIn' | 'slideUp' | 'pulse' = 'fadeIn'): string {
  const animations: Record<string, string> = {
    fadeIn: 'opacity-0 animate-fade-in',
    slideUp: 'translate-y-4 animate-slide-up',
    pulse: 'animate-pulse',
  };
  return animations[type] || '';
}

/**
 * Obtiene clases de efecto hover
 */
export function getHoverEffect(type: 'lift' | 'glow' | 'scale' = 'glow'): string {
  const effects: Record<string, string> = {
    lift: 'hover:translate-y-[-2px] transition-transform duration-300',
    glow: 'hover:shadow-lg transition-shadow duration-300',
    scale: 'hover:scale-105 transition-transform duration-300',
  };
  return effects[type] || '';
}

/**
 * Obtiene transición según duración
 */
export function getTransition(speed: 'fast' | 'normal' | 'slow' | 'slowest' = 'normal'): string {
  return THEME_CONFIG.effects.transitions[speed];
}

/**
 * Obtiene sombra según nivel
 */
export function getShadow(level: 'sm' | 'base' | 'md' | 'lg' | 'xl' | 'elevation' = 'md'): string {
  return THEME_CONFIG.effects.shadows[level];
}

/**
 * Genera section container classes
 */
export function getSectionContainer(): string {
  const { container, header } = THEME_CONFIG.presets.pageSection;
  return `${container} ${header}`;
}

/**
 * Genera grid classes para secciones
 */
export function getSectionGrid(): string {
  return THEME_CONFIG.presets.pageSection.grid;
}

/**
 * Ejemplo de uso en componente:
 *
 * ```typescript
 * import { buildClass, getCardClass, getButtonClass } from '@/app/theme/theme.utils';
 *
 * export class MyComponent {
 *   cardClasses = getCardClass('elevated');
 *   buttonClasses = getButtonClass('primary');
 *
 *   dynamicClass = buildClass(
 *     getCardClass('base'),
 *     { 'ring-2 ring-primary': isActive },
 *     'custom-class'
 *   );
 * }
 * ```
 */
