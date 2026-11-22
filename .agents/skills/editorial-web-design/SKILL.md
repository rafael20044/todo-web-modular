---
name: editorial-web-design
description: Transforma interfaces genéricas generadas por IA en diseños web profesionales, distintivos y centrados en el usuario, utilizando HTML semántico y Tailwind CSS.
---

# Diseño Web Editorial con HTML y Tailwind CSS

Transforma interfaces genéricas generadas por IA en diseños web profesionales, distintivos y centrados en el usuario, utilizando HTML semántico y Tailwind CSS.

## Cuándo Usar Esta Skill

- Creación de landing pages, páginas de producto, portafolios, blogs o dashboards en HTML + Tailwind CSS.
- Rediseño o mejora visual de interfaces existentes que lucen planas, genéricas o sobrecargadas.
- Diseño de secciones específicas: Hero sections, Bento grids, tablas de precios, testimonios, barras de navegación o footers.
- Optimización de jerarquía tipográfica, sistemas de color, diseño responsivo y accesibilidad.

## Principios Fundamentales (Anti-Genérico)

Antes de escribir código, define una dirección estética clara (por ejemplo: minimalismo editorial, SaaS técnico de alto contraste, brutalismo suave o cálido orgánico) y evita los clichés habituales de diseño automatizado:

1. **Evita la paleta "IA por defecto":** No uses fondos blancos puros (`#FFFFFF`) combinados con gradientes morado-azul genéricos (`from-indigo-500 to-purple-600`) sin justificación. Usa superficies con matices sutiles (`slate-50`, `stone-50`, `zinc-950`) y un color de acento intencional con alto contraste.
2. **Jerarquía antes que decoración:** No compenses una estructura débil con sombras excesivas (`shadow-2xl` en todas partes) ni bordes redondeados uniformes sin criterio. La jerarquía nace del tamaño, el peso tipográfico y el espacio en blanco.
3. **Ritmo y aire:** Usa espaciado generoso entre secciones (`py-20` a `py-32`) y contenido acotado (`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`) para que cada bloque respire.

## Flujo de Trabajo

### 1. Arquitectura Visual y Layouts

Selecciona la estructura que mejor sirva al contenido en lugar de apilar tarjetas idénticas:

- **Hero Section con impacto:**
  - Titular corto, específico y orientado al beneficio (`text-4xl sm:text-6xl font-bold tracking-tight text-balance`).
  - Subtítulo con ancho controlado (`max-w-2xl text-lg text-slate-600 leading-relaxed`) para mantener entre 55 y 75 caracteres por línea.
  - Máximo dos acciones: un CTA primario de alto contraste y uno secundario sutil.
  - Acompaña el texto con una composición asimétrica (60/40) o una vista previa real de producto con profundidad sutil (`ring-1 ring-slate-900/10 shadow-xl`).
- **Bento Grids y Rejillas Asimétricas:**
  - Usa `grid-cols-1 md:grid-cols-6 lg:grid-cols-12` combinando celdas de distintos tamaños (`col-span-12 md:col-span-7` + `col-span-12 md:col-span-5`) para romper la monotonía de las columnas iguales.
  - Mantén un `gap-4` o `gap-6` consistente y radios de borde coherentes (`rounded-2xl` en contenedores externos, `rounded-xl` en elementos internos).
- **Alternancia de ritmo:** Alterna secciones densas (grids de características) con secciones abiertas (citas editoriales, métricas clave en grande o bloques de texto centrado).

### 2. Estética Moderna: Tipografía, Color y Superficies

- **Tipografía con carácter:**
  - Combina una fuente display o geométrica para titulares (`Plus Jakarta Sans`, `Space Grotesk`, `Instrument Serif` o `Inter` con `tracking-tight`) con una fuente legible para cuerpo (`Inter` o `DM Sans`), cargándolas desde Google Fonts cuando se entregue un documento HTML completo.
  - Aplica `tracking-tight` (`-0.02em`) en encabezados grandes (`text-3xl` o superior) y `tabular-nums` en precios, métricas y tablas.
- **Sistema de color 60-30-10:**
  - **60% Base:** Fondo principal (`bg-stone-50` o `bg-zinc-950` en modo oscuro).
  - **30% Superficie secundaria:** Tarjetas y contenedores elevados (`bg-white` con `border border-slate-200/80`, o `bg-zinc-900/80` con `border border-white/10`).
  - **10% Acento:** Un color primario vibrante para CTAs y estados activos, más tintes suaves (`bg-emerald-50 text-emerald-700`) para insignias y etiquetas.
- **Profundidad sutil:** Prefiere bordes finos de 1px con baja opacidad (`border-slate-200/70` o `ring-1 ring-inset ring-white/10`) sobre sombras pesadas.

### 3. UX, Responsive y Accesibilidad (A11y)

- **Mobile-first real:** Diseña primero para pantallas de `375px` y escala con `sm:`, `md:` y `lg:`. Asegura que ninguna tabla o grid provoque scroll horizontal no deseado.
- **Áreas táctiles y estados interactivos:**
  - Todo botón o enlace interactivo debe tener un área mínima de `44x44px` (`min-h-[44px] px-4 py-2.5`).
  - Incluye siempre estados `hover:`, `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2` y `active:scale-[0.99]`.
- **HTML Semántico y Contraste:**
  - Usa etiquetas estructurales (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`) en lugar de cadenas infinitas de `<div>`.
  - Garantiza un contraste mínimo WCAG AA (4.5:1 para texto normal, 3:1 para texto grande). Evita textos grises demasiado claros (`text-slate-400`) sobre fondo blanco para contenido importante.
  - Incluye atributos `alt` descriptivos en imágenes, `aria-label` en botones con solo iconos y jerarquía lógica de encabezados (`h1` único por página, seguido de `h2` y `h3`).

## Estructura de Entrega

Al generar código HTML + Tailwind CSS:

1. **Archivo completo y funcional:** En plantillas de componentes Angular (`.html`), aplica directamente las utilidades de Tailwind CSS v4 configuradas en el proyecto. Cuando el usuario pida una página o prototipo externo autocontenido, entrega un documento HTML5 completo con Tailwind CSS vía CDN y fuentes configuradas.
2. **Contenido realista:** Usa textos, nombres, métricas y microcopy creíbles acordes al dominio del proyecto. Nunca uses "Lorem ipsum".
3. **Decisiones breves:** Antes o después del código, resume en 3 o 4 puntos clave las decisiones de layout, tipografía y UX aplicadas.

## Errores Comunes a Evitar

- **Sobrecarga de efectos:** Evita mezclar glassmorphism, gradientes neón, sombras múltiples y animaciones agresivas en la misma vista.
- **Tarjetas innecesarias:** No encierres cada párrafo o ícono dentro de una caja con borde y sombra; usa alineación y espacio negativo cuando sea más limpio.
- **Imágenes rotas o genéricas:** Si incluyes elementos visuales, usa ilustraciones SVG limpias inline, componentes gráficos construidos con CSS/Tailwind o URLs válidas y relevantes.
