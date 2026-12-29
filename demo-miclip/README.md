# Demo · Pasaporte CLIP v2 (Onboarding Consumer Mi Clip)

Demo navegable del **Pasaporte CLIP** (Parte 3 del Plan Maestro de Onboarding Consumer), hecha con el Clip Design System. Incluye el simulador de Mi Clip del Innovation Lab.

## Cómo abrirla
Abre `index.html` con doble clic en Chrome, Edge o Safari. No necesitas instalar nada. Solo los videos de YouTube requieren internet.

## Flujo
1. Cold open "Lunes · 8:15 AM" (se puede saltar), luego la portada y el check-in con nombre y Hub (México / China / Argentina).
2. **Mapa de itinerario MX → CN → AR.** El pasaporte se abre con la credencial a la izquierda y 4 estaciones conectadas a la derecha. Puedes entrar a las estaciones **en cualquier orden**, y la recomendada pulsa. Al terminar una estación:
   - se estampa un sello naranja con la fecha;
   - el pin se tiñe;
   - se dibuja el tramo de ruta.
3. Estaciones:
   - **1 · Mercado MX (Conecta):**
     - *China / Argentina:* Apertura → "Así se paga en México" (cifras INEGI) → "¿Cómo responde Clip?" (4 perfiles de merchants y videos) → Mito vs. Realidad → Mapa de fricción → Flywheel.
     - *México, ruta Express:* Clip en números → Reto de cifras → Flywheel.
   - **2 · Valores Clip (Comprende):** Propuesta de valor → Clasificador Consumidor / Comercio → 2 dilemas de cultura.
   - **3 · Mi Clip en acción (Aplica):** Simulador de Mi Clip con capturas reales. Tiene 4 hotspots y el flujo real de pago paso a paso, seguidos de 3 misiones en la calle (Sofía, Carlos, Ana).
   - **4 · Clipper Global (Valida y actúa):** ¿A quién acudes? → Performance → Evaluación → Puntos clave y plan de acción (checklist y descarga `.txt`). Con Hub China, el bloque de Performance queda resaltado y priorizado.
4. **Pasaporte completo:** 4 sellos, puntaje, % de aciertos al primer intento (Aprobado si es ≥ 80%) y cierre "8:16 AM".

Tiene toggle ES/EN, sonido opcional, botón ↺ para reiniciar y pills en el HUD para saltar a cualquier estación. El progreso se guarda en el navegador.

## Pendientes antes de producción
- **Performance China:** reemplazar `[INSERTAR AQUÍ EL CONTENIDO OFICIAL DE PERFORMANCE PARA CHINA]`.
- **Contexto México (China / Argentina):** sale del curso *Live it México* (ver `docs/contexto-mexico-video.md`). Confirmar que se puede usar y la cifra de comercios Clip (780K en el curso vs 800,000 en la ruta MX).
- **Videos de YouTube:** "Clip | Hecho en México" (Secretaría de Economía) y "Ruta Clip del Taco" (canal de Clip). Son públicos y se ven en un reproductor embebido sin cookies; confirmar que se pueden usar en el onboarding.
- **Capturas de Mi Clip** (`assets/product/`): validar la autorización y que no muestren datos personales reales.
- **Cifras:** el % en efectivo ya usa INEGI · ENIF 2024 (85% de compras menores a $500 MXN). Revalidar las cifras de la ruta MX (800,000 negocios, 6 millones de puntos de venta, 1.99% + IVA, bono de $100).
- Los textos de los Bloques 1.0–4.4 son literales del guion bilingüe.
