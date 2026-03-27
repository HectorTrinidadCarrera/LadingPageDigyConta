# Responsive Fixes — DigyConta Landing Page

Auditoria visual en Chrome DevTools (device emulation).

---

## Breakpoints analizados

| Ancho | Dispositivo | Problemas encontrados |
|-------|-------------|----------------------|
| 375px | iPhone SE/Mini | Texto recortado, badge muy grande, iPhone superpuesto, carrusel cortado |
| 768px | iPad Mini | Texto hero grande, imágenes no se adaptan, carrusel superpuesto |
| 1024px | Laptop small | Superposición de elementos, layout columnas |
| 1440px | Desktop | OK (baseline) |

---

## Problema 1 — Mobile (375px): Texto del hero recortado

**Sintoma:** El headline "Convierte tus números en decisiones" se sale del contenedor o se recorta en mobile.

**Causa:** Font size fijo en `text-5xl` o similar que no se adapta a pantallas pequenas.

**Archivo probable:** `src/components/ui/HeroSpotlight.tsx` o `src/components/sections/Hero.astro`

**Solucion:**

```tsx
// Cambiar en el elemento del headline
// Antes
className="text-5xl font-bold"

// Despues
className="text-3xl sm:text-4xl lg:text-5xl font-bold"
```

---

## Problema 2 — Mobile: Badge muy grande

**Sintoma:** El badge "Nuevo: Integración contable automatizada" ocupa demasiado espacio en mobile.

**Causa:** Padding o font-size fijo sin breakpoints.

**Solucion:**

```tsx
// Antes
className="px-4 py-2 text-sm font-medium"

// Despues
className="px-3 py-1.5 text-xs sm:text-sm font-medium"
```

---

## Problema 3 — Mobile/Tablet: iPhone superpuesto con texto

**Sintoma:** La imagen del iPhone se superpone con el contenido de texto en la columna izquierda.

**Causa:** El posicionamiento absoluto del iPhone (`absolute -bottom-16 -left-10`) no considera pantallas pequenas.

**Archivo:** `src/components/sections/Hero.astro`

**Solucion:**

```astro
<!-- Antes -->
class="absolute -bottom-16 -left-10 w-[28%]"

<!-- Despues -->
class="absolute -bottom-8 -left-4 sm:-bottom-12 sm:-left-8 w-[25%] sm:w-[28%]"
```

Opcional: ocultar el iPhone en mobile y solo mostrar en tablet+:

```astro
<!-- Ocultar en mobile, mostrar en sm+ -->
class="hidden sm:block absolute -bottom-12 -left-8 w-[28%]"
```

---

## Problema 4 — Mobile: Botones CTA desalineados

**Sintoma:** Los botones "Empezar ahora" y "Hablar con asesor" se desbordana o superponen.

**Causa:** Flexbox sin wrap o margins que no se adaptan.

**Solucion:**

```tsx
// En el contenedor de botones
className="flex flex-col sm:flex-row gap-3 sm:gap-4"
// Button 1
className="w-full sm:w-auto px-6 py-3"
// Button 2  
className="w-full sm:w-auto px-6 py-3"
```

---

## Problema 5 — Mobile: Carrusel de logos cortado

**Sintoma:** El carrusel de "Empresas que confían en nosotros" se recorta o los logos no se ven bien.

**Causa:** `overflow-hidden` en el contenedor o tamaño fijo del carrusel.

**Archivo:** `src/components/motion/InfiniteCarousel.tsx`

**Solucion:**

```tsx
// Contenedor del carrusel
// Antes
className="overflow-hidden py-8"

// Despues
className="overflow-hidden py-4 sm:py-6 lg:py-8"

// Tamanio de logos
// Antes
className="h-12 w-auto mx-8"

// Despues
className="h-8 sm:h-10 lg:h-12 w-auto mx-4 sm:mx-6 lg:mx-8"
```

---

## Problema 6 — Tablet (768px): Texto hero muy grande

**Sintoma:** El headline sigue siendo desproporcionado en tablet.

**Solucion:** Agregar breakpoint md (768px):

```tsx
className="text-3xl md:text-4xl lg:text-5xl font-bold"
```

---

## Problema 7 — Tablet: Imágenes no se adaptan

**Sintoma:** El Macbook o iPhone se ven muy grandes o muy pequenos en tablet.

**Causa:** Width fijo con porcentaje que no escala bien.

**Archivo:** `src/components/sections/Hero.astro`

**Solucion:** Ajustar el contenedor de la columna de imagen:

```astro
<!-- Contenedor de la columna derecha -->
<!-- Antes -->
class="relative w-full lg:w-1/2"

<!-- Despues -->
class="relative w-full md:w-11/12 lg:w-1/2 mx-auto"
```

---

## Problema 8 — 1024px: Layout de dos columnas

**Sintoma:** Las columnas no se distribuyen bien en laptop small (1024px).

**Solucion:** Forzar el cambio a layout de dos columnas en lg (1024px):

```astro
<!-- En el grid principal del hero -->
<!-- Antes -->
class="grid grid-cols-1 lg:grid-cols-2 gap-8"

<!-- Despues: forzar dos columnas desde lg (1024px) -->
class="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8"
```

---

## Problema 9 — Padding inconsistente

**Sintoma:** En mobile el contenido toca los bordes de la pantalla.

**Solucion:** Agregar padding horizontal responsive:

```astro
<!-- En el contenedor principal del hero o sections -->
class="px-4 sm:px-6 lg:px-8"
```

---

## Problema 10 — Dark mode en mobile

**Sintoma:** El dark mode puede tener contrast issues en mobile.

**Solucion:** Verificar que los colores de texto sean legibles:

```css
/* En global.css o tailwind config */
/* Asegurar que text-gray-600 en dark sea text-gray-300 */
```

---

## Resumen de cambios prioritarios

| # | Problema | Archivo | Impacto |
|---|----------|---------|----------|
| 1 | Texto recortado mobile | HeroSpotlight.tsx / Hero.astro | Alto |
| 2 | iPhone superpuesto | Hero.astro | Alto |
| 3 | Botones desalineados | Hero.astro / HeroContent.tsx | Medio |
| 4 | Carrusel cortado | InfiniteCarousel.tsx | Medio |
| 5 | Badge muy grande | HeroContent.tsx | Bajo |

---

## Checklist de testing

- [ ] 375px (iPhone SE) — texto visible completo, sin overflow
- [ ] 375px — badges no cortados
- [ ] 375px — iPhone overlay no tapa texto
- [ ] 375px — botones accesibles y tactiles (min 44px height)
- [ ] 768px — texto legible sin zoom
- [ ] 768px — imágenes proporcionales
- [ ] 1024px — layout dos columnas bien distribuido
- [ ] 1440px — baseline sin regresiones
- [ ] Dark mode en todos los breakpoints
