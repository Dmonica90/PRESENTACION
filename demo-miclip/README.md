# Demo · Pasaporte CLIP v4 (Onboarding Consumer Mi Clip)

Demo navegable del **Pasaporte CLIP** (Parte 3 del Plan Maestro de Onboarding Consumer), hecha con el Clip Design System. Usa fotos de clip.mx y del curso *Live it México*, y las capturas reales de Mi Clip.

## Cómo abrirla
Abre `index.html` con doble clic en Chrome, Edge o Safari. No necesitas instalar nada. Solo los videos de YouTube requieren internet.

## Flujo
1. Cold open "Lunes · 8:15 AM" (se puede saltar), luego la portada y el check-in con nombre y Hub (México / China / Argentina).
2. **Pasaporte con mapa mundial.** Se abre como libreta, con las dos hojas del mismo tamaño: a la izquierda la credencial y a la derecha un mapa del mundo con 4 puntos (1 México · 2 Argentina · 3 Europa · 4 China) y la lista de estaciones. Puedes entrar a las estaciones **en cualquier orden**, y la recomendada pulsa. Al terminar una estación:
   - se estampa un sello naranja con la fecha;
   - el pin se tiñe;
   - se dibuja el tramo de ruta.
3. Estaciones:
   - **1 · Mercado MX (Conecta):**
     - *China / Argentina:* Apertura con el video "Hecho en México" → "Así se paga en México" (cifras INEGI) → "¿Cómo responde Clip?" (4 perfiles con fotos del curso y el video de la Ruta del Taco) → Mito vs. Realidad en la tienda de Don Beto (desmientes o afirmas lo que te dice) → "¿Dónde se complica pagar?" con fotos → Flywheel como rueda que armas tocando las fotos en orden.
     - *México, ruta Express:* Apertura con el video → Clip en números → Reto de cifras → Flywheel.
   - **2 · Valores Clip (Comprende):** Propuesta de valor → Clasificador Consumidor / Comercio → 2 dilemas de cultura.
     - *China y Argentina, producto completo* (contenido del curso Clip Innovation Lab): ¿Qué es Mi Clip? con cifras → Dos Apps, Un Universo → Recorre la app (8 funciones tocables sobre la pantalla real) → Flujo QR dinámico Consumidor y Merchant (11 pantallas reales) → 3 formas de cobrar → Bono de Bienvenida y circuito «Clipea y Gana». México conserva la versión corta.
   - **3 · Mi Clip en acción (Aplica):** juego de escena estilo Paper Trail en la tienda de Don Beto (ilustrada). Tocas a cada personaje, escuchas su caso y lo resuelves con el teléfono Mi Clip; hay reloj del día, bitácora, libreta y barra de acciones (Preguntar · Resolver · Libreta). Al final se ve el pago real paso a paso.
   - **4 · Clipper Global (Valida y actúa):** "¿A quién acudes?" y "El Reto de Lanzamiento" son casos en tiendas ilustradas (papelería-cowork, café, taquería, tienda de Don Beto): hablas con los personajes, juntas pistas, viajas entre tiendas y resuelves con el Directorio, la Agenda, el Mensaje o Responder. Luego vienen Performance y Puntos clave y plan de acción (checklist y descarga `.txt`). Con Hub China, el bloque de Performance queda resaltado y priorizado.
4. **Pasaporte completo:** 4 sellos, puntaje, % de aciertos al primer intento (Aprobado si es ≥ 80%) y cierre "8:16 AM".

Tiene toggle ES/EN, sonido opcional, botón **← Regresar** en cada pantalla de estación, botón ↺ para reiniciar y pills en el HUD para saltar a cualquier estación. El progreso se guarda en el navegador.

## Pendientes antes de producción
- **Performance China:** reemplazar `[INSERTAR AQUÍ EL CONTENIDO OFICIAL DE PERFORMANCE PARA CHINA]`.
- **Contexto México (China / Argentina):** sale del curso *Live it México* (ver `docs/contexto-mexico-video.md`). Confirmar que se puede usar y la cifra de comercios Clip (780K en el curso vs 800,000 en la ruta MX).
- **Videos de YouTube:** se ven grandes, con botón "Ver en pantalla completa". "Clip | Hecho en México" (Secretaría de Economía) y "Ruta Clip del Taco" (canal de Clip). Son públicos y se ven en un reproductor embebido sin cookies; confirmar que se pueden usar en el onboarding.
- **Capturas de Mi Clip** (`assets/product/`): validar la autorización y que no muestren datos personales reales. Las pantallas nuevas (home «Hola, Maggy», `feat_*` de pagar sin contacto, depositar, tarjetas, recarga y servicios, y la Nueva venta del Merchant) vienen de las pantallas actualizadas de la app; aparecen al tocar cada punto de «Recorre la app».
- **Fotos reales de Clip** (`assets/photos/clip_*.jpg`): recortes de miniaturas de los canales de YouTube @ClipMx y @MiClipMx (negocios Clip y comerciales de Mi Clip, donde aparecen personas reconocibles). Validar derechos de uso de imagen antes de publicar.
- **Fotos** (`assets/photos/`): vienen de clip.mx, de las miniaturas de los videos de YouTube y de recortes del curso *Live it México* (los 4 perfiles). Confirmar que se pueden usar en el onboarding.
- **Estación 2 ampliada (CN / AR):** cifras 800,000 y 6 millones, tasa 1.99% + IVA, Bono $100 y la promoción «Clipea y Gana» vienen del curso Innovation Lab; confirmar que sigan vigentes. Las fichas de cada función de la app son texto nuevo.
- **Ilustraciones** (`assets/scenes/`): escenas y personajes generados con IA en Canva. Validar el estilo y su uso.
- **Textos de ambientación** (Estación 4): las frases de los personajes y los nombres de las tiendas son nuevos, no vienen del guion. Las preguntas, opciones y retroalimentación sí son literales.
- **Subtítulos en inglés:** los videos piden subtítulos en inglés a YouTube; solo aparecen si el video tiene esa pista.
- **Misión de Don Beto** (Estación 3, Fondeo y saldo): es nueva y no está en el guion; se armó con el texto del flujo "Fondeo y gestión de saldo". Validar o ajustar.
- **Cifras:** el % en efectivo ya usa INEGI · ENIF 2024 (85% de compras menores a $500 MXN). Revalidar las cifras de la ruta MX (800,000 negocios, 6 millones de puntos de venta, 1.99% + IVA, bono de $100).
- Los textos de los Bloques 1.0–4.4 son literales del guion bilingüe.
