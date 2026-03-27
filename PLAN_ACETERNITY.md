# Plan de Mejoras — Aceternity UI Effects
**Proyecto:** DigyConta / ContabiCloud Landing Page  
**Stack:** Astro v5 + React v19 + Framer Motion v12 + Tailwind CSS v4  
**Regla:** Sin instalar paquetes nuevos — todo se implementa con Framer Motion (ya instalado)

---

## Resumen de cambios

| # | Archivo | Acción | Efecto |
|---|---------|--------|--------|
| 1 | `src/components/ui/HeroSpotlight.tsx` | **CREAR** | Luz radial que sigue el cursor en el Hero |
| 2 | `src/components/ui/BackgroundBeams.tsx` | **CREAR** | Rayos SVG animados en sección CTA final |
| 3 | `src/components/ui/HoverEffect.tsx` | **CREAR** | Spotlight deslizante entre cards para Pricing |
| 4 | `src/components/ui/CometCard.tsx` | **MODIFICAR** | Glare más intenso + prop `darkCard` |
| 5 | `src/components/ui/FeaturesHoverGrid.tsx` | **MODIFICAR** | Estilo oscuro en las 4 feature cards |
| 6 | `src/components/sections/Hero.astro` | **MODIFICAR** | Integrar Spotlight + CometCard en Dashboard |
| 7 | `src/components/sections/Pricing.astro` | **MODIFICAR** | Reemplazar PricingCard con HoverEffect |
| 8 | `src/components/sections/ContactForm.astro` | **MODIFICAR** | Agregar BackgroundBeams como fondo |

---

## 1. CREAR — `src/components/ui/HeroSpotlight.tsx`

**Qué hace:** Efecto de luz radial azul/índigo que sigue el cursor del mouse sobre el fondo del Hero.

**Cómo funciona:**
- `useMotionValue` para posición X/Y del mouse a nivel de ventana
- `useMotionTemplate` genera un `radial-gradient` dinámico: `radial-gradient(600px at {x}px {y}px, rgba(59,130,246,0.15), transparent 80%)`
- Se coloca como `<motion.div>` con `position: absolute; inset: 0; pointer-events: none; z-index: 0`
- Escucha `mousemove` en el `window` vía `useEffect`

**Código base:**
```tsx
"use client";
import { useEffect } from "react";
import { motion, useMotionValue, useMotionTemplate } from "framer-motion";

export const HeroSpotlight = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  const background = useMotionTemplate`radial-gradient(600px at ${mouseX}px ${mouseY}px, rgba(59, 130, 246, 0.15), transparent 80%)`;

  return (
    <motion.div
      className="pointer-events-none absolute inset-0 z-0 transition duration-300"
      style={{ background }}
    />
  );
};
```

---

## 2. CREAR — `src/components/ui/BackgroundBeams.tsx`

**Qué hace:** Rayos de luz SVG que irradian desde el centro-inferior de la sección CTA.

**Cómo funciona:**
- SVG con `viewBox="0 0 1440 900"`, posición `absolute inset-0 w-full h-full`
- ~12 `<path>` de líneas desde un punto central (720, 900) hacia los bordes superiores
- Animación: `pathLength` de Framer Motion de `0` a `1` con `duration: 3s`, `repeat: Infinity`, `delay` escalonado
- Gradiente de color blanco semitransparente por cada rayo

**Props:**
```tsx
interface BackgroundBeamsProps {
  className?: string;
}
```

**Integración en ContactForm:**
- Primer hijo del `<section>` con `z-0`
- Contenido existente sube a `z-10`
- Sección necesita `overflow-hidden`

---

## 3. CREAR — `src/components/ui/HoverEffect.tsx`

**Qué hace:** Grid de cards con un spotlight azul semitransparente que se desliza via `AnimatePresence` a la card activa.

**Cómo funciona:**
- Estado `hoveredIndex: number | null`
- `AnimatePresence` + `motion.span` con `layoutId="hoverBackground"` para transición fluida
- Spotlight: `bg-blue-500/10 dark:bg-blue-400/10 rounded-xl`

**Interface (compatible con pricing.json):**
```tsx
interface HoverEffectItem {
  title: string;
  description: string;
  badge?: string;
  price?: string;
  currency?: string;
  period?: string;
  features?: string[];
  ctaText?: string;
  ctaLink?: string;
  note?: string;
}
```

---

## 4. MODIFICAR — `src/components/ui/CometCard.tsx`

Cambios específicos al archivo actual:

| Línea | Cambio |
|-------|--------|
| 17-22 | Agregar prop `darkCard?: boolean` a la interface |
| 56 | Glare: `rgba(255,255,255,0.15)` → `rgba(255,255,255,0.35)` y `0.05` → `0.1` |
| 98 | Agregar `darkCard && "border border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]"` al className |
| 105 | Glare opacity: `0.4` → `0.6` |

---

## 5. MODIFICAR — `src/components/ui/FeaturesHoverGrid.tsx`

Cambios específicos al archivo actual:

| Línea | Cambio |
|-------|--------|
| 26 | `<CometCard className="h-full">` → `<CometCard className="h-full" darkCard={true}>` |
| 27 | `bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700` → `bg-slate-900 border-slate-700/50` |
| 30 | Badge: `bg-amber-50 text-amber-700 border-amber-200 dark:...` → `bg-amber-400/20 text-amber-300 border-amber-500/40` |
| 37 | Ícono bg: `bg-blue-100 dark:bg-blue-900` → `bg-blue-500/20` |
| 37 | Ícono color: `text-blue-600 dark:text-blue-400` → `text-blue-400` |
| 40 | Título: `text-slate-900 dark:text-slate-100` → `text-white` |
| 45 | Descripción: `text-slate-600 dark:text-slate-300` → `text-slate-300` |

---

## 6. MODIFICAR — `src/components/sections/Hero.astro`

Cambios específicos al archivo actual (37 líneas):

**Agregar imports:**
```astro
import HeroSpotlight from '../ui/HeroSpotlight';
import { CometCard } from '../ui/CometCard';
```

**Después del background gradient div, agregar:**
```astro
<HeroSpotlight client:load />
```

**Envolver el div del dashboard en CometCard:**
```astro
<CometCard client:load rotateDepth={12} translateDepth={15}>
  <div class="aspect-[4/3] bg-gradient-to-br from-slate-200 ...">
    ...
  </div>
</CometCard>
```

---

## 7. MODIFICAR — `src/components/sections/Pricing.astro`

Cambios específicos al archivo actual (71 líneas):

**Línea 2 — cambiar import:**
```astro
// ANTES:
import PricingCard from '../ui/PricingCard';
// DESPUÉS:
import { HoverEffect } from '../ui/HoverEffect';
```

**Líneas 24-41 — reemplazar bloque PricingCard:**
```astro
<div class="max-w-2xl mx-auto">
  <HoverEffect
    client:visible
    items={[{
      title: pricingData.plan.name,
      badge: pricingData.plan.badge,
      price: pricingData.plan.price,
      currency: pricingData.plan.currency,
      period: pricingData.plan.period,
      description: pricingData.plan.description,
      features: pricingData.plan.features,
      ctaText: pricingData.plan.cta.text,
      ctaLink: pricingData.plan.cta.link,
      note: pricingData.plan.note,
    }]}
  />
</div>
```

**Trust banner (líneas 43-69): sin cambios**

---

## 8. MODIFICAR — `src/components/sections/ContactForm.astro`

Cambios específicos al archivo actual (132 líneas):

**Agregar import:**
```astro
import BackgroundBeams from "../ui/BackgroundBeams";
```

**Agregar `relative` + `overflow-hidden` al `<section>` e insertar beams:**
```astro
<section
  id="contact"
  class="relative py-20 lg:py-32 bg-gradient-to-br from-blue-600 to-blue-700 dark:from-blue-700 dark:to-blue-800 text-white transition-colors duration-200 overflow-hidden"
>
  <BackgroundBeams client:visible />
```

**Agregar `relative z-10` al contenedor:**
```astro
<div class="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
```

---

## Archivos que NO se tocan

- `src/components/common/` — Header, Footer, Logo, Button
- `src/components/motion/` — todos los wrappers de animación
- `src/components/sections/` — FAQ, Support, VideoDemo, SocialProof, Features (.astro shell)
- `src/components/ui/` — FAQItem, DarkModeToggle, WhatsAppFloat, Input, Icon, Badge, PricingCard
- `src/data/` — todos los JSON
- `src/layouts/`, `src/styles/`, `src/pages/`

---

## Orden de implementación

```
1. HeroSpotlight.tsx     (nuevo — sin dependencias)
2. BackgroundBeams.tsx   (nuevo — sin dependencias)
3. HoverEffect.tsx       (nuevo — sin dependencias)
4. CometCard.tsx         (modificar — base para paso 5)
5. FeaturesHoverGrid.tsx (modificar — depende de CometCard actualizado)
6. Hero.astro            (modificar — depende de HeroSpotlight y CometCard)
7. Pricing.astro         (modificar — depende de HoverEffect)
8. ContactForm.astro     (modificar — depende de BackgroundBeams)
```

---

## Notas técnicas

- `HeroSpotlight` → `client:load` (above-the-fold, activo inmediatamente)
- Todos los demás → `client:visible` (lazy hydration al hacer scroll)
- `darkCard` en Features: fondo `slate-900` fijo, independiente del dark mode toggle
- `HoverEffect` en Pricing: acepta array de items, escalable a múltiples planes sin refactor
- `BackgroundBeams` en CTA: beams blancos semitransparentes sobre `bg-blue-600`
