/* Textos ES / EN — Bloques 1.0–1.3 tomados literal del Plan Maestro (PARTE 3).
   Las cifras de la ruta Express MX vienen del material "Training Pagos con Mi Clip"
   (Clip Design System). Los marcadores [..por validar] NO deben llenarse con datos inventados. */
window.I18N = {
es: {
  ui: { sound:'Sonido', on:'On', off:'Off', reset:'Reiniciar demo', next:'Continuar ➜', back:'Volver', points:'pts', streak:'Racha', stamps:'Sellos', station:'Estación' },
  cold: {
    eyebrow:'Lunes · Tienda de barrio · CDMX',
    t1:'Quieres un café y un pan dulce.',
    t2:'Buscas en tu cartera. No traes efectivo.',
    t3:'El cajero más cercano está lejos. La fila de atrás, esperando.',
    t4:'En México, esta escena pasa todos los días. Por eso existe Mi Clip.',
    start:'Empezar mi viaje ➜', skip:'Saltar intro'
  },
  title: {
    eyebrow:'Clip Consumer · Onboarding · MX · CN · AR',
    h1a:'Pasaporte', h1b:'CLIP',
    sub:'Cuatro estaciones. Un solo ecosistema. Tu primer viaje como <strong style="color:#fff">Clipper</strong> empieza aquí.',
    cta:'Hacer check-in ✈️', resume:'Retomar donde lo dejaste',
    meta:'4 estaciones · 35–40 min · mejor con sonido',
    mini:'Pasaporte de Clipper', foot:'Demo para presentación · Contenido del Plan Maestro Onboarding Consumer Mi Clip'
  },
  checkin: {
    bubble:'¡Hola! Soy <strong>C.L.I.P.</strong>, tu guía. Haz check-in y emito tu <strong>pasaporte de Clipper</strong>: tu ruta se adapta al Hub desde donde te unes.',
    gtitle:'Te damos la bienvenida a <span class="hl">Consumer</span>',
    eyebrow:'Check-in', h:'Emite tu pasaporte',
    lead:'Con tu nombre y tu Hub, el onboarding deja de ser genérico y se convierte en tu credencial.',
    name:'¿Cómo te llamas?', namePh:'Tu nombre…',
    hub:'¿Desde qué Hub te unes?',
    mx:'México', mxS:'Ruta Express · ya conoces el mercado: vamos a los números',
    cn:'China', cnS:'Ruta completa · Performance priorizado en la Estación 4',
    ar:'Argentina', arS:'Ruta completa · contexto de México paso a paso',
    cta:'Emitir mi pasaporte ✈️'
  },
  hubs:{ mx:'México', cn:'China', ar:'Argentina' },
  routes:{ express:'Ruta Express · MX', full:'Ruta completa' },
  passport: {
    bubble:'Aquí está tu pasaporte, <strong>{name}</strong>. Son <strong>4 estaciones</strong>: ya sabes qué viene y cuánto dura. Completa el reto de cada una para ganar su <strong>sello</strong>.',
    bubbleDone:'¡Primer sello, <strong>{name}</strong>! La ruta a la Estación 2 ya está trazada.',
    gtitle:'Tu itinerario <span class="hl">MX · CN · AR</span>',
    side1:'Credencial Clipper', side2:'Itinerario',
    fName:'Nombre', fHub:'Hub', fIssued:'Emisión', fNo:'No. de pasaporte',
    play:'En juego', lock:'Próximamente', done:'Sellado', prio:'Performance priorizado',
    cta:'Ir a la Estación 1 ➜', min:'min'
  },
  stations:[
    { stamp:'Mercado MX', name:'Conecta · La oportunidad en México y nuestra alianza', dur:10 },
    { stamp:'Valores Clip', name:'Comprende · ¿Qué es Mi Clip?', dur:8 },
    { stamp:'Mi Clip en acción', name:'Aplica · Mi Clip en acción', dur:10 },
    { stamp:'Clipper global', name:'Valida y actúa · Organización, WOW y siguientes pasos', dur:10 }
  ],
  intro: {
    bubble:'<strong>Clippers, les damos la bienvenida a Consumer.</strong> Antes de explorar el producto, conoce el contexto en el que operamos.',
    gtitle:'Estación 1 · <span class="hl">Conecta</span>',
    eyebrow:'Lección 1 · Introducción y objetivos', h:'Lo que aprenderás',
    lead:'En esta lección vas a:',
    g:['Comparar tus supuestos sobre los pagos en México con el uso real del efectivo.','Identificar las fricciones diarias que enfrentan las personas al pagar.','Conectar lo que aportan Clip y Ant International para impulsar nuestro crecimiento conjunto.'],
    cta:'Comencemos ➜'
  },
  myth: {
    bubble:'<strong>Antes de ver los datos</strong>, decide si cada afirmación sobre el mercado mexicano es <strong>Mito</strong> o <strong>Realidad</strong>. Acierto <strong>+50</strong>, error <strong>−15</strong>.',
    bOk:'¡Exacto! Sigue así.', bKo:'Casi. Lee el porqué: es la clave de todo Consumer.',
    gtitle:'Reto · <span class="hl">Mito vs. Realidad</span>',
    eyebrow:'Bloque 1.1 · Reto', h:'Mito vs. Realidad', card:'Tarjeta', of:'de',
    myth:'Mito', reality:'Realidad', ok:'¡Correcto!', ko:'No exactamente', answer:'Respuesta',
    nextCard:'Siguiente tarjeta ➜', done:'Ver el mapa de fricción ➜',
    cards:[
      { s:'“Como México tiene alta penetración de teléfonos inteligentes, la mayoría de las compras diarias ya se pagan con billeteras digitales.”', a:'myth',
        ok:'Correcto. Aunque muchas personas en México tienen teléfono inteligente, gran parte de los pagos diarios sigue en efectivo por barreras de acceso, procesos complejos o baja confianza en servicios financieros tradicionales.',
        ko:'Esta afirmación es un mito. Aunque el uso de teléfonos inteligentes es alto en México, la mayoría de las compras diarias todavía se paga en efectivo debido a barreras de acceso y baja confianza en servicios financieros tradicionales.' },
      { s:'“En México, el principal competidor de Mi Clip no es otra aplicación financiera, sino el efectivo.”', a:'reality',
        ok:'Correcto. A diferencia de China o Argentina, donde las billeteras digitales son de uso diario, en México competimos contra el efectivo. Cada flujo debe reducir pasos y generar confianza desde el primer uso.',
        ko:'Esta afirmación es realidad. Si te unes desde China o Argentina, notarás la diferencia: en México el principal competidor es el efectivo, por eso la simplicidad y la confianza desde el primer uso son esenciales.' },
      { s:'“Para que una aplicación de pagos se vuelva hábito en México, basta con que funcione en grandes cadenas comerciales.”', a:'myth',
        ok:'Correcto. Los pagos cotidianos ocurren en transporte, tiendas de conveniencia, fondas, mercados, recargas telefónicas y pago de servicios (luz, agua, internet). Mi Clip debe funcionar donde las personas compran todos los días.',
        ko:'Esta afirmación es un mito. Las grandes cadenas no son suficientes: los pagos diarios suceden en transporte, fondas, mercados, tiendas de barrio, recargas y recibos de servicios.' }
    ],
    hubNote:{ cn:'🇨🇳 Desde China: allá la billetera digital es parte del día a día. En México, el reto es ganarle al efectivo.', ar:'🇦🇷 Desde Argentina: allá las billeteras digitales son de uso diario. En México, el reto es ganarle al efectivo.' }
  },
  friction: {
    bubble:'Recorre la calle: toca los <strong>3 puntos</strong> para descubrir dónde está la fricción al pagar… y dónde está nuestra oportunidad.',
    bubbleQ:'Ya viste el mapa completo. Una pregunta antes de continuar 👇',
    gtitle:'Bloque 1.2 · <span class="hl">Mapa de fricción</span>',
    eyebrow:'Bloque 1.2 · Mapa de fricción', h:'¿Dónde se complica pagar en México?',
    hint:'> Explora los 3 puntos del mapa_', hintDone:'> Mapa completo. Pregunta desbloqueada_',
    fr:'Fricción', op:'Oportunidad',
    spots:[
      { t:'Transporte y tiendas de barrio', f:'Cargar cambio exacto o buscar un cajero automático.', o:'Pagar al instante desde el celular.' },
      { t:'Fondas y mercados', f:'Pagos frecuentes donde cualquier paso extra hace que la persona prefiera usar efectivo.' },
      { t:'Recargas y servicios básicos', f:'Trasladarse y hacer filas para pagar luz, agua, internet o saldo telefónico.', o:'Resolverlo en minutos desde un solo lugar.' }
    ],
    qEyebrow:'Antes de continuar', q:'¿Qué necesita ofrecer Mi Clip para reemplazar el efectivo en estos pagos diarios?',
    opts:['Formularios largos y atención solo en sucursales físicas.','Inmediatez, facilidad de uso y aceptación en los lugares donde la gente compra.'], correct:1,
    fb:'Si pagar de forma digital toma más tiempo o es más difícil que usar efectivo, las personas regresan al efectivo.',
    cta:'Construir el Flywheel ➜'
  },
  flywheel: {
    bubble:'Conecta lo que aporta cada aliado para activar nuestro <strong>Flywheel</strong>: un ciclo donde cada parte del ecosistema impulsa el crecimiento de la otra. <strong>Toca un aporte</strong> y luego <strong>toca al aliado</strong>.',
    bubbleDone:'<strong>¡Flywheel en marcha!</strong> Así se refuerzan Merchant y Consumer.',
    gtitle:'Bloque 1.3 · <span class="hl">Constructor del Flywheel</span>',
    eyebrow:'Bloque 1.3 · Ensamblaje', h:'Constructor del Flywheel',
    clip:'Clip', clipS:'desde 2012', ant:'Ant International', antS:'aliado global',
    items:[
      { t:'Red de cientos de miles de comercios (Merchant) en México.', p:'clip' },
      { t:'Presencia local, cercanía cultural y reconocimiento de marca.', p:'clip' },
      { t:'Experiencia global en ecosistemas de pago.', p:'ant' },
      { t:'Tecnología de billeteras digitales.', p:'ant' }
    ],
    err:'Verifica el rol de cada aliado: Clip aporta la red local de comercios en México desde 2012; Ant International aporta la experiencia global y tecnología de billeteras digitales.',
    pick:'> Selecciona un aporte_', arm:'> Ahora toca al aliado correcto_', on:'> Flywheel activo. Ecosistema girando_',
    finalH:'Efecto Flywheel',
    final:'Más comercios aceptando Clip hacen más útil Mi Clip para los consumidores; a su vez, más consumidores usando Mi Clip generan más ventas y transacciones para los comercios Clip.',
    w1:'Más comercios Clip', w2:'Mi Clip más útil', w3:'Más consumidores', w4:'Más ventas',
    cta:'Ver mi resultado ➜'
  },
  debrief: {
    bubble:'Buen trabajo, <strong>{name}</strong>. Esto es <strong>lo que hizo la diferencia</strong> en esta estación.',
    gtitle:'Cierre · <span class="hl">Estación 1</span>',
    eyebrow:'Debrief', h:'Lo que hizo la diferencia',
    k:['Digitalizar los pagos cotidianos reduce la dependencia del efectivo en México.','En México nuestro competidor es el efectivo: cada flujo debe ser más rápido y confiable que pagar en efectivo.','La unión entre la red de comercios de Clip y la experiencia global de Ant International impulsa nuestro Flywheel.'],
    tOk:'aciertos al primer intento', tPts:'puntos', tStreak:'mejor racha',
    cta:'Sellar mi pasaporte 🔏'
  },
  stamp: {
    finalTime:'8:16', finalAM:'AM',
    finalP:'Lunes. Misma tienda de barrio. Pagaste tu café con Mi Clip en segundos. ☕',
    h:'¡Lo lograste, {name}!', score:'Estación 1 sellada con <strong style="color:#fff">{pts} pts</strong>.',
    again:'Probar con otro Hub', next:'Estación 2 · Próximamente'
  },
  mx: {
    introBubble:'Ya conoces México mejor que nadie, <strong>{name}</strong>. Te ahorramos el contexto: vamos directo a <strong>los números que hacen a Clip diferente</strong>.',
    introEyebrow:'Lección 1 · Ruta Express MX', introH:'Lo que harás en 4 minutos',
    g:['Ver las cifras que explican por qué Clip hace la diferencia.','Ponerte a prueba con un reto relámpago.','Conectar lo que aportan Clip y Ant International en el Flywheel.'],
    statsBubble:'Estos números explican por qué Clip gana: <strong>ya estamos donde la gente compra</strong>. Memorízalos: vienen en el reto.',
    statsGtitle:'Clip <span class="hl">en números</span>',
    statsEyebrow:'Bloque 1.1 · Express', statsH:'Por qué Clip hace la diferencia',
    hero:'Nuestro competidor no es otra app: <strong style="color:#fff">es el efectivo.</strong>',
    s:[
      { v:'2012', u:'', p:'Desde 2012 construyendo la red líder de pagos digitales para comercios en México.', i:'tienda' },
      { v:'800,000', u:'', p:'negocios activos Clip como puntos de aceptación.', i:'terminal_pos' },
      { v:'6', u:'millones', p:'de puntos de venta donde puedes pagar con Mi Clip.', i:'qr' },
      { v:'1.99%', u:'+ IVA', p:'tasa preferencial para el comercio al cobrar con Mi Clip.', i:'billete' },
      { v:'$100', u:'MXN', p:'Bono de Bienvenida para nuevos usuarios de Mi Clip.', i:'cartera' }
    ],
    todo:[ { v:'[Dato de mercado por validar]', p:'% de compras diarias que todavía se pagan en efectivo en México.' } ],
    src:'Fuente: material “Training Pagos con Mi Clip”. Validar vigencia de cifras antes de publicar.',
    statsCta:'Al reto relámpago ⚡',
    quizBubble:'<strong>Reto relámpago:</strong> 3 preguntas, sin ver el tablero. Acierto <strong>+50</strong>, error <strong>−15</strong>.',
    quizGtitle:'Reto · <span class="hl">¿Cuál es la cifra?</span>',
    quizEyebrow:'Bloque 1.2 · Reto relámpago', quizH:'¿Cuál es la cifra?',
    q:[
      { q:'¿Cuántos negocios activos Clip funcionan como puntos de aceptación?', o:['80,000','800,000','8 millones'], c:1, f:'800,000 negocios activos Clip ya son puntos de aceptación: Mi Clip nace con red.' },
      { q:'¿Qué tasa preferencial paga un comercio al cobrar con Mi Clip?', o:['1.99% + IVA','4.5% + IVA','Sin comisión'], c:0, f:'1.99% + IVA: cobrar con Mi Clip también es negocio para el comercio, y eso hace girar el Flywheel.' },
      { q:'En México, ¿cuál es el principal competidor de Mi Clip?', o:['Otra aplicación financiera','Las tarjetas de crédito','El efectivo'], c:2, f:'En México competimos contra el efectivo. Cada flujo debe reducir pasos y generar confianza desde el primer uso.' }
    ],
    quizCta:'Construir el Flywheel ➜'
  }
},
en: {
  ui: { sound:'Sound', on:'On', off:'Off', reset:'Restart demo', next:'Continue ➜', back:'Back', points:'pts', streak:'Streak', stamps:'Stamps', station:'Station' },
  cold: {
    eyebrow:'Monday · Neighborhood store · Mexico City',
    t1:'You want a coffee and a sweet bread.',
    t2:'You check your wallet. No cash.',
    t3:'The nearest ATM is far away. The line behind you is waiting.',
    t4:'In Mexico, this happens every day. That is why Mi Clip exists.',
    start:'Start my journey ➜', skip:'Skip intro'
  },
  title: {
    eyebrow:'Clip Consumer · Onboarding · MX · CN · AR',
    h1a:'Passport', h1b:'CLIP',
    sub:'Four stations. One ecosystem. Your first journey as a <strong style="color:#fff">Clipper</strong> starts here.',
    cta:'Check in ✈️', resume:'Pick up where you left off',
    meta:'4 stations · 35–40 min · best with sound',
    mini:'Clipper Passport', foot:'Presentation demo · Content from the Onboarding Consumer Mi Clip Master Plan'
  },
  checkin: {
    bubble:'Hi! I am <strong>C.L.I.P.</strong>, your guide. Check in and I will issue your <strong>Clipper passport</strong>: your route adapts to the Hub you are joining from.',
    gtitle:'Welcome to <span class="hl">Consumer</span>',
    eyebrow:'Check-in', h:'Issue your passport',
    lead:'With your name and Hub, onboarding stops being generic and becomes your personal credential.',
    name:'What is your name?', namePh:'Your name…',
    hub:'Which Hub are you joining from?',
    mx:'Mexico', mxS:'Express route · you know the market: straight to the numbers',
    cn:'China', cnS:'Full route · Performance prioritized in Station 4',
    ar:'Argentina', arS:'Full route · Mexico context step by step',
    cta:'Issue my passport ✈️'
  },
  hubs:{ mx:'Mexico', cn:'China', ar:'Argentina' },
  routes:{ express:'Express route · MX', full:'Full route' },
  passport: {
    bubble:'Here is your passport, <strong>{name}</strong>. There are <strong>4 stations</strong>: you know what is coming and how long it takes. Complete each challenge to earn its <strong>stamp</strong>.',
    bubbleDone:'First stamp, <strong>{name}</strong>! The route to Station 2 is ready.',
    gtitle:'Your itinerary <span class="hl">MX · CN · AR</span>',
    side1:'Clipper credential', side2:'Itinerary',
    fName:'Name', fHub:'Hub', fIssued:'Issued', fNo:'Passport no.',
    play:'In play', lock:'Coming soon', done:'Stamped', prio:'Performance prioritized',
    cta:'Go to Station 1 ➜', min:'min'
  },
  stations:[
    { stamp:'Market MX', name:'Connect · The Opportunity in Mexico & Our Partnership', dur:10 },
    { stamp:'Clip values', name:'Understand · What is Mi Clip?', dur:8 },
    { stamp:'Mi Clip in action', name:'Apply · Mi Clip in Action', dur:10 },
    { stamp:'Global Clipper', name:'Validate & Take Action · Organization, WOW & Next Steps', dur:10 }
  ],
  intro: {
    bubble:'<strong>Clippers, welcome to Consumer.</strong> Before exploring the product, learn the context where we operate.',
    gtitle:'Station 1 · <span class="hl">Connect</span>',
    eyebrow:'Lesson 1 · Introduction & Learning Goals', h:'What you\'ll learn',
    lead:'In this lesson, you will:',
    g:['Compare your assumptions about payments in Mexico with actual cash usage.','Identify the daily frictions people face when paying.','Connect what Clip and Ant International contribute to drive our shared growth.'],
    cta:'Let\'s get started ➜'
  },
  myth: {
    bubble:'<strong>Before reviewing the data</strong>, decide whether each statement about the Mexican market is a <strong>Myth</strong> or <strong>Reality</strong>. Correct <strong>+50</strong>, wrong <strong>−15</strong>.',
    bOk:'Exactly! Keep going.', bKo:'Close. Read why: it is the key to all of Consumer.',
    gtitle:'Challenge · <span class="hl">Myth vs. Reality</span>',
    eyebrow:'Block 1.1 · Challenge', h:'Myth vs. Reality', card:'Card', of:'of',
    myth:'Myth', reality:'Reality', ok:'Correct!', ko:'Not quite', answer:'Answer',
    nextCard:'Next card ➜', done:'See the friction map ➜',
    cards:[
      { s:'“Because Mexico has high smartphone penetration, most daily purchases are already paid with digital wallets.”', a:'myth',
        ok:'Correct. Although many people in Mexico own a smartphone, most daily payments still happen in cash due to access barriers, complex processes, or low trust in traditional financial services.',
        ko:'This statement is a myth. Even with high smartphone use in Mexico, most daily purchases are still paid in cash due to access barriers and low trust in traditional financial services.' },
      { s:'“In Mexico, Mi Clip\'s main competitor is not another financial app, but cash.”', a:'reality',
        ok:'Correct. Unlike China or Argentina, where digital wallets are part of daily life, in Mexico we compete against cash. Every flow must reduce steps and build trust from the first use.',
        ko:'This statement is reality. If you are joining from China or Argentina, you will see the difference: in Mexico our main competitor is cash, so simplicity and first-use trust are essential.' },
      { s:'“For a payment app to become a daily habit in Mexico, it only needs to work at large retail chains.”', a:'myth',
        ok:'Correct. Everyday payments happen in transit, convenience stores, local eateries, neighborhood markets, mobile top-ups, and utility bills (electricity, water, internet). Mi Clip must work where people shop every day.',
        ko:'This statement is a myth. Large chains are not enough: daily payments happen in transit, local eateries, markets, neighborhood stores, top-ups, and utility bills.' }
    ],
    hubNote:{ cn:'🇨🇳 From China: digital wallets are part of daily life there. In Mexico, the challenge is to beat cash.', ar:'🇦🇷 From Argentina: digital wallets are used every day there. In Mexico, the challenge is to beat cash.' }
  },
  friction: {
    bubble:'Walk down the street: tap the <strong>3 points</strong> to discover where paying gets complicated… and where our opportunity is.',
    bubbleQ:'You have seen the whole map. One question before you continue 👇',
    gtitle:'Block 1.2 · <span class="hl">Friction map</span>',
    eyebrow:'Block 1.2 · Friction map', h:'Where is paying harder in Mexico?',
    hint:'> Explore the 3 points on the map_', hintDone:'> Map complete. Question unlocked_',
    fr:'Friction', op:'Opportunity',
    spots:[
      { t:'Transit and neighborhood stores', f:'Carrying exact change or finding an ATM.', o:'Paying instantly from a mobile phone.' },
      { t:'Local eateries and markets', f:'Frequent payments where any extra step leads the person to use cash instead.' },
      { t:'Mobile top-ups and utility bills', f:'Traveling and waiting in line to pay electricity, water, internet, or mobile top-ups.', o:'Completing these tasks in minutes from one place.' }
    ],
    qEyebrow:'Before you continue', q:'What must Mi Clip offer to replace cash in these daily payments?',
    opts:['Long forms and service only at physical branches.','Speed, ease of use, and acceptance where people actually shop.'], correct:1,
    fb:'If paying digitally takes longer or feels harder than using cash, people return to cash.',
    cta:'Build the Flywheel ➜'
  },
  flywheel: {
    bubble:'Connect what each partner brings to activate our <strong>Flywheel</strong>: a cycle where each side of the ecosystem drives growth for the other. <strong>Tap a contribution</strong>, then <strong>tap the partner</strong>.',
    bubbleDone:'<strong>Flywheel running!</strong> This is how Merchant and Consumer reinforce each other.',
    gtitle:'Block 1.3 · <span class="hl">Flywheel Builder</span>',
    eyebrow:'Block 1.3 · Assembly', h:'Flywheel Builder',
    clip:'Clip', clipS:'since 2012', ant:'Ant International', antS:'global partner',
    items:[
      { t:'Network of hundreds of thousands of merchants in Mexico.', p:'clip' },
      { t:'Local presence, cultural proximity, and brand recognition.', p:'clip' },
      { t:'Global experience in payment ecosystems.', p:'ant' },
      { t:'Digital wallet technology.', p:'ant' }
    ],
    err:'Check each partner\'s role: Clip brings the local merchant network in Mexico since 2012; Ant International brings global expertise and digital wallet technology.',
    pick:'> Select a contribution_', arm:'> Now tap the right partner_', on:'> Flywheel active. Ecosystem spinning_',
    finalH:'The Flywheel Effect',
    final:'More merchants accepting Clip make Mi Clip more useful for consumers; in turn, more consumers using Mi Clip bring more sales and transactions to Clip merchants.',
    w1:'More Clip merchants', w2:'More useful Mi Clip', w3:'More consumers', w4:'More sales',
    cta:'See my result ➜'
  },
  debrief: {
    bubble:'Great work, <strong>{name}</strong>. This is <strong>what made the difference</strong> at this station.',
    gtitle:'Wrap-up · <span class="hl">Station 1</span>',
    eyebrow:'Debrief', h:'What made the difference',
    k:['Digitizing everyday payments reduces reliance on cash in Mexico.','In Mexico our competitor is cash: every flow must be faster and more trustworthy than paying in cash.','Combining Clip\'s merchant network with Ant International\'s global expertise powers our Flywheel.'],
    tOk:'first-try answers', tPts:'points', tStreak:'best streak',
    cta:'Stamp my passport 🔏'
  },
  stamp: {
    finalTime:'8:16', finalAM:'AM',
    finalP:'Monday. Same neighborhood store. You paid for your coffee with Mi Clip in seconds. ☕',
    h:'You did it, {name}!', score:'Station 1 stamped with <strong style="color:#fff">{pts} pts</strong>.',
    again:'Try another Hub', next:'Station 2 · Coming soon'
  },
  mx: {
    introBubble:'You know Mexico better than anyone, <strong>{name}</strong>. We will skip the context and go straight to <strong>the numbers that make Clip different</strong>.',
    introEyebrow:'Lesson 1 · Express route MX', introH:'What you will do in 4 minutes',
    g:['See the numbers that explain why Clip makes the difference.','Test yourself with a lightning challenge.','Connect what Clip and Ant International bring to the Flywheel.'],
    statsBubble:'These numbers explain why Clip wins: <strong>we are already where people shop</strong>. Remember them: they are in the challenge.',
    statsGtitle:'Clip <span class="hl">by the numbers</span>',
    statsEyebrow:'Block 1.1 · Express', statsH:'Why Clip makes the difference',
    hero:'Our competitor is not another app: <strong style="color:#fff">it is cash.</strong>',
    s:[
      { v:'2012', u:'', p:'Since 2012 building the leading digital payments network for merchants in Mexico.', i:'tienda' },
      { v:'800,000', u:'', p:'active Clip businesses as acceptance points.', i:'terminal_pos' },
      { v:'6', u:'million', p:'points of sale where you can pay with Mi Clip.', i:'qr' },
      { v:'1.99%', u:'+ VAT', p:'preferential rate for merchants when charging with Mi Clip.', i:'billete' },
      { v:'$100', u:'MXN', p:'Welcome Bonus for new Mi Clip users.', i:'cartera' }
    ],
    todo:[ { v:'[Market data to be validated]', p:'% of daily purchases still paid in cash in Mexico.' } ],
    src:'Source: “Training Pagos con Mi Clip” material. Validate figures before publishing.',
    statsCta:'To the lightning challenge ⚡',
    quizBubble:'<strong>Lightning challenge:</strong> 3 questions, no peeking at the board. Correct <strong>+50</strong>, wrong <strong>−15</strong>.',
    quizGtitle:'Challenge · <span class="hl">What is the number?</span>',
    quizEyebrow:'Block 1.2 · Lightning challenge', quizH:'What is the number?',
    q:[
      { q:'How many active Clip businesses work as acceptance points?', o:['80,000','800,000','8 million'], c:1, f:'800,000 active Clip businesses are already acceptance points: Mi Clip is born with a network.' },
      { q:'What preferential rate does a merchant pay when charging with Mi Clip?', o:['1.99% + VAT','4.5% + VAT','No fee'], c:0, f:'1.99% + VAT: charging with Mi Clip is good business for merchants too, and that spins the Flywheel.' },
      { q:'In Mexico, what is Mi Clip\'s main competitor?', o:['Another financial app','Credit cards','Cash'], c:2, f:'In Mexico we compete against cash. Every flow must reduce steps and build trust from the first use.' }
    ],
    quizCta:'Build the Flywheel ➜'
  }
}};
