# Performance Fixes — DigyConta Landing Page

Resultados del audit de Chrome DevTools (modo dev, sin throttling):

| Metrica | Antes | Meta |
|---------|-------|------|
| LCP | 4,175 ms | < 2,500 ms |
| CLS | 0.48 | < 0.10 |
| Fuentes externas | 3.9 MB (Google Fonts) | Reducir |
| Errores 404 | 5 (logos) | 0 |

---

## Fix 1 — CLS: Agregar dimensiones a imagenes hero

**Archivo:** `src/components/sections/Hero.astro`

Las 4 imagenes del hero (`Macbook` × 2 + `iPhone` × 2) no tienen `width` ni `height`. El navegador no puede reservar espacio antes de cargar, causando 47 layout shifts y CLS = 0.48.

### Antes

```astro
<img
  src="/images/Macbook-Air-localhost_blanco_1.webp"
  alt="Vista del dashboard en Macbook"
  class="w-full h-auto drop-shadow-[0_20px_50px_rgba(0,0,0,0.15)] dark:hidden"
/>

<img
  src="/images/Macbook-Air-localhost (1)_1.webp"
  alt="Vista del dashboard en Macbook"
  class="hidden dark:block w-full h-auto drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
/>

<img
  src="/images/iPhone-14-Plus-localhost (1)_blanco.webp"
  alt="Vista móvil en iPhone"
  class="w-full h-auto dark:hidden"
/>

<img
  src="/images/iPhone-14-Plus-localhost.webp"
  alt="Vista móvil en iPhone"
  class="hidden dark:block w-full h-auto"
/>
```

### Despues

```astro
<img
  src="/images/Macbook-Air-localhost_blanco_1.webp"
  alt="Vista del dashboard en Macbook"
  width="1200"
  height="750"
  class="w-full h-auto drop-shadow-[0_20px_50px_rgba(0,0,0,0.15)] dark:hidden"
/>

<img
  src="/images/Macbook-Air-localhost (1)_1.webp"
  alt="Vista del dashboard en Macbook"
  width="1200"
  height="750"
  class="hidden dark:block w-full h-auto drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
/>

<img
  src="/images/iPhone-14-Plus-localhost (1)_blanco.webp"
  alt="Vista móvil en iPhone"
  width="390"
  height="844"
  class="w-full h-auto dark:hidden"
/>

<img
  src="/images/iPhone-14-Plus-localhost.webp"
  alt="Vista móvil en iPhone"
  width="390"
  height="844"
  class="hidden dark:block w-full h-auto"
/>
```

> Ajusta `width`/`height` a las dimensiones reales de tus archivos si difieren.
> El navegador usara estos valores para calcular el `aspect-ratio` automaticamente y reservar espacio.

---

## Fix 2 — LCP: Priorizar imagen principal

**Archivo:** `src/components/sections/Hero.astro`

El elemento LCP es la imagen Macbook dark mode. La descarga solo tarda 19 ms pero el render se retrasa 3,846 ms porque la imagen no esta marcada como prioritaria y el wrapper `<PageLoad delay={0.4}>` aplica una animacion de escala que bloquea el paint.

### Cambio en la imagen Macbook (ambas variantes)

Agrega `fetchpriority="high"` y `loading="eager"`:

```astro
<!-- Macbook Light -->
<img
  src="/images/Macbook-Air-localhost_blanco_1.webp"
  alt="Vista del dashboard en Macbook"
  width="1200"
  height="750"
  fetchpriority="high"
  loading="eager"
  class="w-full h-auto drop-shadow-[0_20px_50px_rgba(0,0,0,0.15)] dark:hidden"
/>

<!-- Macbook Dark (elemento LCP detectado) -->
<img
  src="/images/Macbook-Air-localhost (1)_1.webp"
  alt="Vista del dashboard en Macbook"
  width="1200"
  height="750"
  fetchpriority="high"
  loading="eager"
  class="hidden dark:block w-full h-auto drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
/>
```

### Cambio en el wrapper de la columna de imagen

Reduce o elimina el delay para no bloquear el paint del LCP:

```astro
<!-- Antes -->
<PageLoad client:load delay={0.4} direction="scale">

<!-- Despues -->
<PageLoad client:load delay={0} direction="scale">
```

---

## Fix 3 — Font: Material Symbols `display=block` → `display=swap`

**Archivo:** `src/layouts/BaseHead.astro`

Material Symbols usa `display=block` lo que causa FOIT (Flash of Invisible Text): los iconos son invisibles hasta que la fuente carga completamente. Con `swap` el navegador muestra un fallback inmediatamente.

### Antes

```html
<link
  href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=block"
  rel="stylesheet"
/>
```

### Despues

```html
<link
  href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap"
  rel="stylesheet"
/>
```

---

## Fix 4 — Fuentes: Reducir transferencia de 3.9 MB

**Archivo:** `src/layouts/BaseHead.astro`

### 4a — Limitar pesos de Inter a los usados

```html
<!-- Antes: 6 pesos -->
<link
  href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap"
  rel="stylesheet"
/>

<!-- Despues: solo los pesos necesarios -->
<link
  href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&display=swap"
  rel="stylesheet"
/>
```

### 4b — Cargar Material Symbols de forma no bloqueante

```html
<!-- Antes: carga sincrona (bloquea render) -->
<link
  href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap"
  rel="stylesheet"
/>

<!-- Despues: carga asincrona (no bloquea render) -->
<link
  rel="preload"
  href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap"
  as="style"
  onload="this.onload=null;this.rel='stylesheet'"
/>
<noscript>
  <link
    href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap"
    rel="stylesheet"
  />
</noscript>
```

---

## Fix 5 — Logos 404: Crear SVGs placeholder

**Accion:** Crear la carpeta `public/images/logos/` con 5 archivos SVG.

### `public/images/logos/deloitte.svg`
```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 40" width="120" height="40">
  <text x="10" y="28" font-family="Inter,sans-serif" font-size="18" font-weight="700" fill="currentColor">Deloitte</text>
</svg>
```

### `public/images/logos/ey.svg`
```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 40" width="120" height="40">
  <text x="10" y="28" font-family="Inter,sans-serif" font-size="18" font-weight="700" fill="currentColor">EY</text>
</svg>
```

### `public/images/logos/kpmg.svg`
```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 40" width="120" height="40">
  <text x="10" y="28" font-family="Inter,sans-serif" font-size="18" font-weight="700" fill="currentColor">KPMG</text>
</svg>
```

### `public/images/logos/pwc.svg`
```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 40" width="120" height="40">
  <text x="10" y="28" font-family="Inter,sans-serif" font-size="18" font-weight="700" fill="currentColor">PwC</text>
</svg>
```

### `public/images/logos/bdo.svg`
```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 40" width="120" height="40">
  <text x="10" y="28" font-family="Inter,sans-serif" font-size="18" font-weight="700" fill="currentColor">BDO</text>
</svg>
```

> Si consigues los SVGs oficiales de las marcas, reemplaza estos archivos con los definitivos.

---

## Fix 6 — Logo cargado 5 veces (solo dev, no es bug real)

Las 5 requests a `unnamed_para modo_1.png` en Network son artefactos del dev server de Vite con HMR. En produccion el logo se carga 2 veces (header + footer), que es correcto.

**No requiere cambio de codigo.** Verifica con:

```bash
npm run build && npm run preview
```

---

## Resumen de impacto esperado

| Fix | Metrica mejorada | Impacto estimado |
|-----|-----------------|-----------------|
| Fix 1 — dimensiones imagenes | CLS 0.48 → ~0.05 | Alto |
| Fix 2 — fetchpriority + sin delay | LCP 4,175 ms → ~1,500 ms | Alto |
| Fix 3 — font-display swap | FCP -5 ms | Bajo |
| Fix 4a — reducir pesos Inter | Transferencia -~0.8 MB | Medio |
| Fix 4b — Material Symbols async | Render bloqueante eliminado | Medio |
| Fix 5 — logos SVG | Errores 404 → 0 | Medio (UX) |
| Fix 6 — logo 5x | No aplica en prod | N/A |
