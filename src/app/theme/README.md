# Sistema de Temas Centralizado

Configuración centralizada para colores, tipografía y efectos visuales del portafolio.

## Estructura

```
theme/
├── colors.ts        # Paleta de colores
├── typography.ts    # Estilos tipográficos
├── effects.ts       # Sombras, gradientes, transiciones
├── index.ts         # Exporta todo + presets comunes
└── README.md        # Esta guía
```

## Uso en Componentes

### 1. Importar configuración

```typescript
import { THEME_CONFIG, THEME_COLORS, TYPOGRAPHY_CLASSES } from '@/app/theme';
```

### 2. En TypeScript

```typescript
export class MyComponent {
  protected readonly buttonClass = THEME_CONFIG.presets.button.primary;
  protected readonly cardClass = THEME_CONFIG.presets.card.base;
  protected readonly primaryColor = THEME_COLORS.primary.main;
}
```

### 3. En Templates HTML

```html
<!-- Usando presets -->
<div [ngClass]="THEME_CONFIG.presets.card.base">
  <h2 [ngClass]="THEME_CONFIG.presets.text.sectionTitle">
    Título
  </h2>
</div>

<!-- Usando clases individuales -->
<button class="btn btn-primary shadow-md hover:shadow-lg transition-shadow">
  Acción
</button>

<!-- Con variables -->
<div class="p-6" [ngStyle]="{ backgroundColor: THEME_COLORS.primary.lighter }">
  Contenido
</div>
```

## Ejemplos de Uso

### Tarjeta Básica

```html
<div [ngClass]="THEME_CONFIG.presets.card.base">
  <div [ngClass]="THEME_CONFIG.presets.icon.primary">
    <fa-icon [icon]="faIcon"></fa-icon>
  </div>
  <h3 [ngClass]="THEME_CONFIG.presets.text.sectionTitle">Título</h3>
  <p [ngClass]="THEME_CONFIG.presets.text.description">Descripción</p>
</div>
```

### Tarjeta de Certificado

```html
<div [ngClass]="THEME_CONFIG.presets.card.certificate">
  <div class="grid size-16 place-items-center rounded-full bg-gradient-to-br from-amber-300 to-amber-500">
    <fa-icon [icon]="faAward" class="text-white text-2xl"></fa-icon>
  </div>
  <h2 [ngClass]="THEME_CONFIG.presets.text.pageTitle">Nombre Certificado</h2>
  <p [ngClass]="THEME_CONFIG.presets.text.metadata">Emisor Año</p>
</div>
```

### Botones

```html
<button [ngClass]="THEME_CONFIG.presets.button.primary">Primario</button>
<button [ngClass]="THEME_CONFIG.presets.button.secondary">Secundario</button>
<button [ngClass]="THEME_CONFIG.presets.button.ghost">Ghost</button>
```

## Personalización

Para cambiar colores/estilos globales:

### 1. Cambiar paleta de colores

Edita `colors.ts`:

```typescript
export const THEME_COLORS = {
  primary: {
    main: '#3b82f6',      // ← Cambia esto
    // ...
  },
};
```

### 2. Cambiar tipografía

Edita `typography.ts`:

```typescript
export const TYPOGRAPHY = {
  heading: {
    h1: 'text-5xl sm:text-6xl font-bold',  // ← Ampliado
  },
};
```

### 3. Cambiar efectos

Edita `effects.ts`:

```typescript
export const VISUAL_EFFECTS = {
  shadows: {
    md: 'shadow-2xl',  // ← Más sombra
  },
};
```

## Categorías Disponibles

### Colores (`colors.ts`)
- `primary` - Azul principal
- `secondary` - Violeta complementario
- `certificate` - Ámbar para certificaciones
- `neutral` - Grises/neutros
- `status` - Estados (success, warning, error)
- `gradients` - Gradientes predefinidos

### Tipografía (`typography.ts`)
- `heading` - Encabezados (h1-h6)
- `body` - Textos (large, base, small, xs)
- `accent` - Acentos (labels, badges, captions)
- `fontFamily` - Familias de fuente

### Efectos (`effects.ts`)
- `shadows` - Sombras (sm a elevation)
- `transitions` - Duraciones (fast a slowest)
- `blur` - Desenfoque
- `scale/hover` - Transformaciones
- `gradientBg` - Fondos degradados
- `glow` - Efectos luminosos

## Mejores Prácticas

✅ **DO**
- Usa presets para componentes comunes
- Centraliza cambios en `theme/`
- Reutiliza clases de efectos
- Sigue nomenclatura de Tailwind

❌ **DON'T**
- No agregues estilos inline en templates
- No repitas clases en múltiples componentes
- No ignores la configuración centralizada
- No mezcles espacios/colores sin coherencia

## Estructura de Colores

```
primary (Azul)
├── main: #3b82f6
├── light: #60a5fa
├── lighter: #93c5fd
├── dark: #1e40af
└── darker: #1e3a8a

certificate (Ámbar)
├── main: #d97706
├── light: #f59e0b
├── lighter: #fcd34d
└── bg: #fef3c7
```

## Próximos Pasos

- [ ] Agregar modo oscuro (dark mode toggle)
- [ ] Variables CSS para accesibilidad
- [ ] Animaciones customizadas
- [ ] Paleta de colores alternativas
