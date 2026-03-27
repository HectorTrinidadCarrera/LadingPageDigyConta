# Plan: Nueva Estructura Landing Page

---

## Estructura Final

```
1. HEADER
2. HERO
3. SOCIAL PROOF (Stats + Carrusel empresas)
4. VIDEO DEMO
5. DOLORES DEL CLIENTE          ← NUEVO
6. ESTADO FINANCIERO EN VIVO   ← NUEVO
7. FEATURES
8. ¿QUÉ NOS DIFERENCIA? (IA)  ← NUEVO
9. COMPARACIÓN                 ← NUEVO
10. OTROS PROYECTOS           ← NUEVO
11. PRICING
12. FAQ
13. SUPPORT
14. CONTACT FORM
15. FOOTER
```

---

## PARTE 1: Dolores del Cliente

### Ubicación: Después de Video Demo

**Título sugerido:**
- "¿Cansado de hacer todo manual en tu contabilidad?"

**Subtítulo:**
- "La contabilidad tradicional te obliga a perder tiempo en tareas que la IA puede hacer por ti"

**4 tarjetas con problemas:**

| # | Dolor | Icono |
|---|-------|-------|
| 1 | Descargar XML uno por uno del SAT | 📥 |
| 2 | Conciliar bancos manualmente | 🔢 |
| 3 | No saber el estado financiero real | 📊 |
| 4 | Cumplimiento fiscal tedioso | 📋 |

---

## PARTE 2: Estado Financiero en Vivo

### Ubicación: Después de Dolores

**Título:**
- "Tu estado financiero en tiempo real"

**Descripción:**
- "Olvídate de crear reportes a mano. Nuestra IA conecta con bancos, descarga XML y te muestra:")
- Balance General
- Estado de Resultados
- Flujo de Efectivo
- Todo actualizado automáticamente

**Visual:**
- Captura del dashboard mostrando los 3 reportes

---

## PARTE 3: ¿Qué nos diferencia? (IA)

### Ubicación: Después de Features

**Título:**
- "Lo que la contabilidad tradicional no hace por ti"

**Contenido:**

| Feature | Contabilidad Tradicional | Nuestra Solución |
|---------|------------------------|------------------|
| Descarga XML | Manual, uno por uno | ✅ Automática con IA |
| Conexión bancos | ❌ No tiene | ✅ Conexión directa |
| Conciliación | Manual, horas | ✅ Automática |
| Estado financiero | Semanas de trabajo | ✅ En tiempo real |
| Alertas fiscales | Tú las buscas | ✅ Notificaciones automáticas |

**Texto final:**
> "La contabilidad evolucionó. ¿tu sistema también?"

---

## PARTE 4: Comparación (vs Contalink)

### Ubicación: Después de Diferencia IA

**Título:**
- "¿Por qué elegirnos sobre otras opciones?"

**Nota:** No mentionar Contalink explícitamente - usar "otros sistemas"

| Feature | Otros Sistemas | Tu Producto |
|---------|---------------|-------------|
| Descarga XML SAT | ❌ Manual | ✅ Automática |
| Conexión con bancos | ❌ No | ✅ Sí |
| IA integrada | ❌ No | ✅ Sí |
| Conciliación automática | ❌ Manual | ✅ Con IA |
| Estado financiero automático | ❌ No | ✅ Sí |
| Soporte en español | ✅ | ✅ |

**Texto:**
> "Otros sistemas te hacen trabajar igual que antes. Nosotros usamos IA para que dediques tiempo a crecer tu negocio, no a tareas repetitivas."

---

## PARTE 5: Otros Proyectos

### Ubicación: Después de Comparación

**Título:**
- "Más soluciones para tu negocio"

**Descripción:**
- "Además de contabilidad, tenemos otros productos que pueden ayudarte"

**3 tarjetas:**

| # | Producto | Descripción |
|---|----------|-------------|
| 1 | CRM Digyto | Gestiona clientes, métricas y ventas |
| 2 | Contact Center Cloud | Atención al cliente multicanal |
| 3 | Digybot | Chatbot con IA para automatizar atención |

**Nota:** Cada tarjeta con link a los servicios de Digyto

---

## Archivos a crear

| # | Componente | Tipo |
|---|------------|------|
| 1 | `Dolores.astro` | Nueva sección |
| 2 | `EstadoFinanciero.astro` | Nueva sección |
| 3 | `DiferenciaIA.astro` | Nueva sección |
| 4 | `Comparacion.astro` | Nueva sección |
| 5 | `OtrosProyectos.astro` | Nueva sección |

---

## Archivos a modificar

| # | Archivo | Cambio |
|---|---------|--------|
| 1 | `src/pages/index.astro` | Agregar imports y render de las 5 secciones nuevas |
| 2 | `src/data/` | Crear JSONs si son necesarios |

---

## Impacto

| Sección | Propósito |
|---------|-----------|
| Dolores | Empatizar con el cliente |
| Estado Financiero | Mostrar valor del producto |
| Diferencia IA | Posicionar vs competencia |
| Comparación | Cerrar venta |
| Otros Proyectos | Cross-sell de servicios |

---

## Orden de implementación sugerida

```
1. Dolores.astro
2. EstadoFinanciero.astro
3. DiferenciaIA.astro
4. Comparacion.astro
5. OtrosProyectos.astro
6. index.astro (actualizar imports y orden)
```
