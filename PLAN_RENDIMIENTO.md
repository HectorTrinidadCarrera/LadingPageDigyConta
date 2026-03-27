# Plan: Rendimiento + Carrusel de Empresas

---

## PARTE 1: Rendimiento

### Fix 1 — Dimensiones en imágenes del Hero

**Archivo:** `src/components/sections/Hero.astro`

Agregar `width` y `height` a las 4 imágenes:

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

<!-- Macbook Dark -->
<img
  src="/images/Macbook-Air-localhost (1)_1.webp"
  alt="Vista del dashboard en Macbook"
  width="1200"
  height="750"
  fetchpriority="high"
  loading="eager"
  class="hidden dark:block w-full h-auto drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
/>

<!-- iPhone Light -->
<img
  src="/images/iPhone-14_blanco.webp"
  alt="Vista móvil en iPhone"
  width="390"
  height="844"
  class="w-full h-auto dark:hidden"
/>

<!-- iPhone Dark -->
<img
  src="/images/iPhone-14-Plus-localhost.webp"
  alt="Vista móvil en iPhone"
  width="390"
  height="844"
  class="hidden dark:block w-full h-auto"
/>
```

### Fix 2 — Quitar delay del wrapper

**Archivo:** `src/components/sections/Hero.astro`

```astro
<!-- Antes -->
<PageLoad client:load delay={0.4} direction="scale">

<!-- Después -->
<PageLoad client:load delay={0} direction="scale">
```

### Fix 3 — Material Symbols display=swap

**Archivo:** `src/layouts/BaseHead.astro`

```html
<link
  href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap"
  rel="stylesheet"
/>
```

### Fix 4 — Reducir pesos de Inter

**Archivo:** `src/layouts/BaseHead.astro`

```html
<link
  href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&display=swap"
  rel="stylesheet"
/>
```

---

## PARTE 2: Carrusel de Empresas

### Fix 5 — Actualizar logos en social-proof.json

**Archivo:** `src/data/social-proof.json`

```json
{
  "logos": [
    {
      "name": "Gateway",
      "image": "/images/Empresas/gateway.svg",
      "alt": "Gateway"
    },
    {
      "name": "Eculine",
      "image": "/images/Empresas/eculine.svg",
      "alt": "Eculine"
    },
    {
      "name": "Integrace",
      "image": "/images/Empresas/integrace.svg",
      "alt": "Integrace"
    },
    {
      "name": "Adamantine",
      "image": "/images/Empresas/Adamantine.svg",
      "alt": "Adamantine"
    },
    {
      "name": "Banco Azteca",
      "image": "/images/Empresas/banco-azteca-vector-logo.svg",
      "alt": "Banco Azteca"
    },
    {
      "name": "TV Azteca",
      "image": "/images/Empresas/Logotipo_de_TV_Azteca.svg",
      "alt": "TV Azteca"
    },
    {
      "name": "Mattel",
      "image": "/images/Empresas/Mattel_logo.svg",
      "alt": "Mattel"
    },
    {
      "name": "Chancho",
      "image": "/images/Empresas/chancho.svg",
      "alt": "Chancho"
    },
    {
      "name": "Camina Ti",
      "image": "/images/Empresas/caminaati.svg",
      "alt": "Camina Ti"
    }
  ],
  "stats": {
    "users": "5,000+",
    "companies": "15,000+",
    "xmlProcessed": "10M+"
  }
}
```

---

## Archivos a modificar

| # | Archivo |
|---|---------|
| 1 | `src/components/sections/Hero.astro` |
| 2 | `src/layouts/BaseHead.astro` |
| 3 | `src/data/social-proof.json` |

---

## Impacto esperado

| Fix | Métrica | Impacto |
|-----|---------|---------|
| Fix 1 | CLS: 0.48 → ~0.05 | Alto |
| Fix 2 | LCP: 4.1s → ~1.5s | Alto |
| Fix 3 | Font display | Bajo |
| Fix 4 | Transferencia -0.8MB | Medio |
| Fix 5 | Carrusel con empresas reales | UX |
