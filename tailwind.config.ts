import type { Config } from 'tailwindcss';

export default {
  content: [
    './src/**/*.{html,ts}',
  ],
  darkMode: ['selector', '[data-theme="dark"]'],
  theme: {
    extend: {
      // Colores personalizados Figma
      colors: {
        // Colores vinculados a temas DaisyUI
        primary: 'oklch(var(--color-primary))',
        'primary-content': 'oklch(var(--color-primary-content))',
        secondary: 'oklch(var(--color-secondary))',
        'secondary-content': 'oklch(var(--color-secondary-content))',
        tertiary: 'oklch(var(--color-tertiary))',
        surface: 'var(--color-surface)',
        'surface-container': 'var(--color-surface-container)',
        'surface-variant': 'var(--color-surface-variant)',
        outline: 'var(--color-outline)',
        'outline-variant': 'var(--color-outline-variant)',
        success: 'oklch(var(--color-success))',
        error: 'oklch(var(--color-error))',
        warning: 'oklch(var(--color-warning))',
      },

      // Fuentes personalizadas
      fontFamily: {
        redHatText: ['Red Hat Text', 'sans-serif'],
        radioCanada: ['Radio Canada Big', 'sans-serif'],
        firaCode: ['Fira Code', 'monospace'],
      },

      // Font weight (asegurar disponibilidad)
      fontWeight: {
        thin: '100',
        extralight: '200',
        light: '300',
        normal: '400',
        medium: '500',
        semibold: '600',
        bold: '700',
        extrabold: '800',
        black: '900',
      },

      // Espaciado personalizado
      spacing: {
        '4.5': '1.125rem',
        '5.5': '1.375rem',
      },

      // Border radius personalizado
      borderRadius: {
        'field': '8px',
        'xs': '4px',
      },

      // Sombras personalizadas
      boxShadow: {
        'subtle': '0 1px 2px rgba(0, 0, 0, 0.05)',
        'md': '0 4px 6px rgba(0, 0, 0, 0.1)',
        'elevation': '0 20px 25px rgba(0, 0, 0, 0.15)',
      },

      // Gradientes
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #3625CD 0%, #5046E5 100%)',
        'gradient-secondary': 'linear-gradient(135deg, #006A61 0%, #8BF2E4 100%)',
        'gradient-tertiary': 'linear-gradient(135deg, #7E3000 0%, #FFB58B 100%)',
      },
    },
  },

  // Plugins
  plugins: [
    require('daisyui'),
  ],

  // DaisyUI config
  daisyui: {
    styled: true,
    base: true,
    utils: true,
    logs: true,
    themeRoot: ':root',
    themes: ['lumen', 'noir'],
  },
} satisfies Config;
