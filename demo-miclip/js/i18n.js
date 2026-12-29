/* Textos ES / EN — Bloques 1.0–1.3 tomados literal del Plan Maestro (PARTE 3).
   Las cifras de la ruta Express MX vienen del material "Training Pagos con Mi Clip"
   (Clip Design System). Los marcadores [..por validar] NO deben llenarse con datos inventados. */
window.I18N = {
es: {
  ui: { sound:'Sonido', on:'On', off:'Off', reset:'Reiniciar demo', next:'Continuar ➜', back:'Volver', prev:'← Regresar', points:'pts', streak:'Racha', stamps:'Sellos', station:'Estación' },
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
    gtitle:'Tu itinerario <span class="hl">MX · AR · EU · CN</span>',
    side1:'Credencial Clipper', side2:'Itinerario',
    fName:'Nombre', fHub:'Hub', fIssued:'Emisión', fNo:'No. de pasaporte',
    play:'En juego', lock:'Próximamente', done:'Sellado', prio:'Performance priorizado',
    cta:'Ir a la Estación 1 ➜', min:'min'
  },
  cc:{ MX:'México', AR:'Argentina', EU:'Europa', CN:'China' },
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
    eyebrow:'Bloque 1.1 · Reto', h:'Mito vs. Realidad', card:'Frase', of:'de',
    myth:'Mito', reality:'Realidad', ok:'¡Correcto!', ko:'No exactamente', answer:'Respuesta',
    nextCard:'Siguiente frase ➜', done:'Ver el mapa de fricción ➜',
    vendor:'Don Beto · tienda de abarrotes', says:'Don Beto te dice:', deny:'¡Es mito!', affirm:'¡Es realidad!', vOk:'«¡Me cachaste! Tienes razón.»', vKo:'«Mmm… no exactamente, joven.»',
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
    bubble:'Arma nuestro <strong>Flywheel</strong>: un ciclo donde cada parte del ecosistema impulsa el crecimiento de la otra. <strong>Toca las fotos en el orden del ciclo</strong>, empezando por arriba.',
    pick0:'> ¿Qué pone a girar la rueda? Toca la primera_', pickN:'> ¿Y luego qué pasa? Toca la siguiente_',
    errW:'Sigue el ciclo: más comercios Clip hacen más útil Mi Clip; eso atrae a más consumidores, y ellos generan más ventas para los comercios.',
    allyH:'Lo que aporta cada aliado',
    bubbleDone:'<strong>¡Flywheel en marcha!</strong> Así se refuerzan Merchant y Consumer.',
    gtitle:'Bloque 1.3 · <span class="hl">Efecto Flywheel</span>',
    eyebrow:'Bloque 1.3 · Ensamblaje', h:'Efecto Flywheel',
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
    gtitle:'Cierre · <span class="hl">Estación {n}</span>',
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
  map: {
    bubble:'Este es tu itinerario, <strong>{name}</strong>: <strong>4 estaciones</strong> alrededor del mundo: México, Argentina, Europa y China. Elige por dónde empezar; te recomiendo la que pulsa. Cada reto superado gana su <strong>sello</strong>.',
    bubbleOne:'¡Sello ganado! La ruta hacia tu siguiente destino ya está trazada. ¿A dónde vas ahora?',
    bubbleAll:'<strong>¡Pasaporte completo, {name}!</strong> Las 4 estaciones están selladas.',
    gtitle:'Tu itinerario <span class="hl">MX · AR · EU · CN</span>',
    legend:'Toca una estación para entrar', rec:'Recomendada', play:'En juego', done:'Sellada', replay:'Repetir',
    complete:'Ver mi pasaporte completo 🏆', stampsOf:'sellos'
  },
  ctx: {
    src:'Fuente: INEGI, Encuesta Nacional de Inclusión Financiera 2024 (mar 2025), citada en el curso <em>Live it México: Making ideas happen</em>.',
    dBubble:'Si te unes desde <strong>China o Argentina</strong>, empieza aquí: así se paga realmente en México. Son datos oficiales que usamos en el curso <em>Live it México</em>.',
    dGtitle:'Contexto · <span class="hl">Así se paga en México</span>',
    dEyebrow:'Lección 1 · Contexto México', dH:'Aunque parezca que en todos lados aceptan tarjeta, los datos cuentan otra historia…',
    dLead:'México es una de las economías más grandes de Latinoamérica; sin embargo, a pesar de los avances en inclusión financiera, la mayoría de los pequeños negocios continúan fuera del sistema financiero formal. <strong>Los pagos digitales crecen, pero millones de negocios siguen dependiendo casi por completo del efectivo.</strong>',
    hero:{ v:'85%', p:'de las compras menores a $500 MXN (25 USD) se pagan en efectivo (vs 90% en 2021).' },
    s:[
      { v:'10%', p:'de esas compras se pagan con tarjeta presente (vs 7% en 2021).', i:'terminal_pos' },
      { v:'4%', p:'se pagan con transferencia electrónica (vs 2% en 2021).', i:'nfc_tap' },
      { v:'14%', p:'de los 10 a 12 millones de comerciantes formales e informales acepta tarjetas.', i:'tienda' },
      { v:'60%', p:'de los negocios en México no tiene ningún nivel de bancarización.', i:'caja_registradora' }
    ],
    whyH:'¿Por qué sigue ganando el efectivo?',
    why:[
      { h:'Efectivo = control', p:'Para muchísima gente, tener el dinero en la mano sigue siendo sinónimo de seguridad y control, más que verlo en una app o una cuenta.', i:'pago_efectivo' },
      { h:'Emprender cuesta', p:'El Banco Mundial estima que abrir un negocio puede tomar más de 8 días naturales, sin contar conseguir terminal (con contrato y renta mensual), abrir cuenta y entender comisiones. Por eso muchas personas no priorizan abrir una cuenta bancaria o darse de alta fiscalmente.', i:'calendario' },
      { h:'Pero quieren cambiar', p:'Las personas ya están dispuestas a cambiar cómo pagan, siempre que sea <strong>fácil, seguro y aceptado</strong> en muchos lugares.', i:'qr' }
    ],
    dCta:'¿Y cómo responde Clip? ➜',
    pBubble:'Clip es una fintech <strong>mexicana</strong>. Conoce los <strong>4 perfiles de comercios</strong> donde tus usuarios van a pagar: toca cada uno para continuar.',
    pBubbleDone:'<strong>¡Perfiles completos!</strong> Cuando el comercio y la persona usan el mismo ecosistema, todo fluye mejor.',
    pGtitle:'Contexto · <span class="hl">Clip en México</span>',
    pEyebrow:'Lección 1 · Contexto México', pH:'¿Cómo responde Clip a los retos de México?',
    pLead:'Clip es una Fintech mexicana para negocios del país, certificada como <strong>“Hecho en México”</strong> por la Secretaría de Economía. Mientras el mercado está lleno de opciones monoproducto, Clip tomó una decisión distinta: <strong>ser el ecosistema financiero líder para el comercio en México</strong>, consolidando software, pagos y servicios financieros en un solo lugar.',
    offer:['Hardware','Servicios financieros','Pagos digitales','Software'],
    profH:'Los 4 perfiles de merchants', profHint:'Toca los 4 perfiles para continuar', profOf:'perfiles vistos',
    lab:['Perfil','Industria','Tecnología'],
    prof:[
      { n:'Digital Pros', c:'#F28C28', d:['Edad promedio de 36 años.','Alimentos y bebidas, servicios profesionales y de salud.','Valoran mucho la tecnología: compran en línea y usan apps y medios de pago bancarios.'] },
      { n:'Influencers comerciales', c:'#C2185B', d:['Jóvenes, con un promedio de 36 años.','Alimentos y bebidas, ropa y accesorios, belleza y cuidado personal.','La tecnología es muy importante en su vida; muy alto uso de redes sociales.'] },
      { n:'Negocios de barrio', c:'#5B7FA6', d:['Más mujeres (55%) que hombres (45%).','Alimentos y bebidas, ropa, accesorios, abarrotes y misceláneas.','No ven la tecnología como algo importante y no se sienten cómodos con ella.'] },
      { n:'Comerciantes consolidados', c:'#E8380D', d:['6 de cada 10 son hombres.','Alimentos y bebidas, servicios profesionales y de salud.','No usan redes sociales; solo el 10% prefiere comprar en línea.'] }
    ],
    flowH:'Por qué esto importa en Consumer',
    flow:'Cuando el mismo ecosistema que le da herramientas al negocio le ofrece soluciones a la persona, todo fluye mejor:',
    flowK:['El negocio cobra más fácil.','La persona paga más fácil.','Ambos se mantienen dentro del sistema formal.'],
    vidH:'Una ruta por los negocios de México', vidStart:'▶ Para empezar', big:'⛶ Ver en pantalla completa', closeV:'Cerrar ✕',
    v:[ { t:'Clip | Hecho en México', s:'Secretaría de Economía' }, { t:'Ruta Clip del Taco: negocios con sabor a México', s:'Clip' } ],
    play:'Reproducir', open:'Abrir en YouTube ↗',
    pSrc:'Fuente: curso <em>Live it México: Making ideas happen</em> (Clip).',
    pCta:'Al reto Mito vs. Realidad ➜'
  },
  l2: {
    gtitle:'Estación 2 · <span class="hl">Comprende</span>',
    vBubble:'Ahora sí: el producto. Así definimos <strong>Mi Clip</strong> en una sola idea.',
    vEyebrow:'Bloque 2.0 · Propuesta de valor', vH:'¿Qué es Mi Clip?',
    value:'<strong>Mi Clip</strong> es la experiencia digital enfocada en consumidores dentro del ecosistema Clip. Permite pagar, transferir dinero, hacer recargas y pagar servicios desde el celular de forma simple, segura y sin fricciones. Mientras nuestra unidad de Merchant ayuda a los negocios a vender más, Consumer lleva esa misma simplicidad a quienes compran todos los días.',
    vCta:'Al Clasificador de Valor ➜',
    sBubble:'Clasifica cada beneficio según a quién impacta directamente. <strong>Toca la tarjeta</strong> y luego <strong>toca la columna</strong>. Acierto <strong>+50</strong>, error <strong>−15</strong>.',
    sDone:'<strong>¡Ecosistema dominado!</strong> Lo que gana uno, lo gana el otro.',
    sEyebrow:'Bloque 2.1 · Clasificador de Valor', sH:'¿Consumidor o Comercio Clip?',
    sInstr:'Clasifica cada beneficio según a quién impacta directamente: Consumidores o Comercios Clip.',
    cons:'Consumidores', merch:'Comercios Clip',
    items:[
      { t:'Pagar rápido en comercios físicos y digitales sin depender del efectivo.', a:'c' },
      { t:'Atraer nuevos clientes que buscan pagar desde su celular.', a:'m' },
      { t:'Resolver recargas, servicios y transferencias en un solo lugar.', a:'c' },
      { t:'Cobrar de forma ágil y segura dentro del mismo ecosistema Clip.', a:'m' },
      { t:'Contar con una experiencia clara respaldada por una marca conocida en México.', a:'c' },
      { t:'Fortalecer la relación diaria con compradores frecuentes.', a:'m' }
    ],
    sErr:'Ese beneficio impacta directamente al otro lado del ecosistema. Inténtalo de nuevo.',
    pick:'> Selecciona un beneficio_', arm:'> Ahora toca la columna correcta_',
    sCta:'A los Dilemas de Cultura ➜',
    dBubble:'<strong>Ponlo en práctica:</strong> resuelve estos dos escenarios aplicando nuestros valores oficiales.',
    dEyebrow:'Bloque 2.2 · Dilemas de Cultura', dH:'Nuestros Valores en Acción',
    values:['We OBSESS ...over our users','We ADAPT ...to embrace ambiguity and drive change','We SHARE ...early, often and honestly','We are TRUSTWORTHY ...of doing what is right, anytime, anywhere'],
    dil:[
      { q:'En pruebas con personas usuarias en México, el 40% abandona el registro de Mi Clip en el paso 3 porque pide demasiados datos. El lanzamiento es en 10 días. ¿Qué propones?',
        o:['Mantener el flujo actual para no cambiar la fecha y revisarlo el próximo trimestre.','Eliminar pasos innecesarios pensando en las personas usuarias en México y ajustar el flujo con base en datos antes de escalar.','Agregar un texto largo que explique cómo llenar el paso 3.'], c:1,
        ok:'Correcto. Esta decisión refleja We OBSESS ...over our users (eliminamos pasos innecesarios para personas reales en México) y We ADAPT ...to embrace ambiguity and drive change (ajustamos el rumbo con base en datos).',
        ko:'Mantener pasos complejos o agregar más texto aumenta el abandono. Para aplicar We OBSESS ...over our users y We ADAPT ...to embrace ambiguity and drive change, simplifica el flujo usando los datos de las pruebas.' },
      { q:'Al terminar tu jornada detectas un posible riesgo en la protección de datos de un módulo nuevo. Tu contraparte en otro huso horario (China, México o Argentina) inicia su día en 4 horas. ¿Cómo actúas?',
        o:['Esperar a la reunión semanal para comentarlo en vivo.','Enviar un mensaje breve diciendo que hay un detalle pendiente sin dar contexto.','Documentar el bloqueo hoy mismo con contexto completo en el canal oficial y priorizar la protección de datos y el cumplimiento antes de avanzar.'], c:2,
        ok:'Correcto. Así aplicas We SHARE ...early, often and honestly (compartes contexto y bloqueos a tiempo entre regiones) y We are TRUSTWORTHY ...of doing what is right, anytime, anywhere (proteges la información de las personas usuarias con integridad y cumplimiento).',
        ko:'Esperar o enviar mensajes sin contexto retrasa al equipo en otros husos horarios y pone en riesgo la confianza. Comparte el contexto completo de inmediato y prioriza la protección de datos.' }
    ]
  },
  game: {
    ask:'Preguntar', askS:'{n} por hablar', askNone:'ya hablaste con todos',
    travel:'Viajar', travelS:'a {place}', travelLock:'resuelve el caso', travelDone:'casos resueltos',
    tool:'Resolver', toolLock:'habla primero', nb:'Libreta', nbS:'{n} notas', nbH:'Libreta de pistas', nbEmpty:'Aquí se anotan las pistas y lo que vas resolviendo.',
    clock:'Hora', hours:'{n} h de jornada', caseN:'Caso {n} de {t}', log:'Bitácora', mentor:'C.L.I.P.',
    talkTo:'Habla con <b>{who}</b>: tócalo en la escena (tiene una burbuja <b>•••</b>).',
    clue:'Aún hay quien puede darte una pista. Cuando estés listo, abre <b>{tool}</b>.',
    useTool:'Ya sabes qué necesita {who}. Abre <b>{tool}</b> en la barra de abajo para resolverlo.',
    goNext:'¡Caso resuelto! Viaja a <b>{place}</b> para el siguiente.', nextHere:'¡Resuelto! Ayuda a la siguiente persona de la tienda.',
    allDone:'¡Todos los casos resueltos! Revisa tu libreta y continúa.',
    opened:'Caso abierto en {place}.', traveled:'Llegaste a {place}.', solvedLog:'Caso resuelto: {who}.', wrongLog:'Esa no era la opción. Revisa las pistas.',
    open:'Abrir {tool}', close:'Cerrar', pick:'Elige tu respuesta', cont:'Continuar ➜', youAsk:'Tú', learned:'Anotado en tu libreta',
    tools:{ phone:'Teléfono Mi Clip', dir:'Directorio de equipos', agenda:'Agenda', msg:'Mensaje', reply:'Responder' },
    note:'Escenas ilustradas con IA. Las frases de los personajes son texto nuevo de ambientación, por validar.'
  },
  l3: {
    gtitle:'Estación 3 · <span class="hl">Aplica</span>',
    tBubble:'Este es <strong>Mi Clip</strong>. Toca los <strong>4 puntos</strong> de la pantalla para recorrer sus flujos clave.',
    tDone:'¡Recorrido completo! Ahora, a resolver casos reales en la calle.',
    tEyebrow:'Bloque 3.1 · Fase A · Recorrido guiado', tH:'Los 4 flujos clave de Mi Clip',
    tHint:'Toca un punto de la pantalla',
    flows:[
      { t:'Registro y activación', d:'Creación rápida de cuenta desde el celular sin trámites complejos.' },
      { t:'Fondeo y gestión de saldo', d:'Opciones prácticas para agregar fondos y revisar movimientos en tiempo real.' },
      { t:'Pagos cotidianos (NFC —pago sin contacto— y comercios)', d:'Pago ágil desde el celular en comercios aliados con terminal Clip.' },
      { t:'Transferencias y servicios del día a día', d:'Envío de dinero, recargas telefónicas y pago de servicios básicos desde la misma aplicación.' }
    ],
    seeFlow:'▶ Ver el flujo real de pago', step:'Paso', of:'de', back:'← Inicio',
    pay:[
      { t:'Pagar', d:'Pago sin contacto (NFC) o Escanear QR: el botón central abre las formas de pago.' },
      { t:'Escanear QR', d:'La cámara lee el QR dinámico del comercio, que ya trae el monto.' },
      { t:'Método de pago', d:'Confirmas con qué saldo pagas.' },
      { t:'¡Listo!', d:'Pago confirmado. El comercio recibe la notificación al instante.' }
    ],
    capNote:'Capturas reales de Mi Clip (Clip Design System). Validar autorización y que no muestren datos personales reales.',
    tCta:'A las 3 misiones en la calle ➜',
    mBubble:'<strong>Ponlo en práctica:</strong> selecciona en la pantalla de Mi Clip el flujo que resuelve cada situación.',
    mEyebrow:'Bloque 3.2 · Fase B · Misiones', mH:'3 misiones en la calle', mission:'Misión', ask:'¿Qué flujo usas?',
    opts:['Pagos cotidianos','Servicios y recargas','Transferencias','Fondeo y saldo'],
    mis:[
      { who:'Sofía', av:'☕', q:'Sofía compra café y pan en una tienda de barrio con terminal Clip, pero no lleva efectivo.', c:0,
        ok:'Correcto. Sofía paga desde su celular en segundos sin buscar un cajero automático.', ko:'Ese flujo no procesa pagos presenciales. Selecciona Pagos cotidianos para pagar en una terminal Clip.' },
      { who:'Carlos', av:'💡', q:'Carlos necesita pagar su recibo de luz y recargar saldo en su teléfono antes de salir de casa.', c:1,
        ok:'Correcto. Carlos resuelve ambas tareas en minutos desde Mi Clip, sin hacer filas.', ko:'Ese módulo no incluye recibos ni tiempo aire. Selecciona Servicios y recargas dentro de Transferencias y servicios.' },
      { who:'Ana', av:'💸', q:'Ana necesita enviar dinero a su hermano para un gasto imprevisto.', c:2,
        ok:'Correcto. Con la función de transferencia de Mi Clip, el dinero llega al instante.', ko:'Ese flujo no envía dinero entre personas. Selecciona Transferencias para hacer un envío inmediato.' },
      { who:'Don Beto', av:'🏪', q:'Don Beto, el dueño de la tienda, te cuenta: «Una clienta quiere pagar con Mi Clip, pero no tiene saldo en la app.» ¿Qué flujo le enseñas?', c:3,
        ok:'Correcto. Con Fondeo y saldo, la clienta agrega fondos en minutos y revisa sus movimientos en tiempo real; después paga en la terminal de Don Beto.', ko:'Ese flujo no agrega dinero a la cuenta. Selecciona Fondeo y saldo para que la clienta pueda cargar saldo.' }
    ],
    sBubble:'Bienvenido a la tiendita de <strong>Don Beto</strong>. Hay <strong>4 personas</strong> que necesitan ayuda: toca a cada una y resuelve su caso con el teléfono Mi Clip.',
    sDone:'<strong>¡Día resuelto!</strong> Usaste los flujos clave de Mi Clip donde la gente compra todos los días.',
    place:'Tienda de Don Beto', sEyebrow:'Bloque 3 · La tiendita', sH:'Un día en la tienda de Don Beto',
    sHint:'👆 Toca a una persona (o a Don Beto) para ayudarle', sAll:'✔ Ya ayudaste a todos. Revisa tu libreta.',
    sPick:'> Elige en el teléfono el flujo de Mi Clip que lo resuelve_',
    clock:'Hora', times:['9:00 AM','11:00 AM','1:00 PM','3:00 PM','5:00 PM'], notebook:'Libreta de flujos', nbEmpty:'Aquí se anotan los flujos de Mi Clip que vas usando.',
    backStore:'← Volver a la tienda', backStore2:'Volver a la tienda ➜', sFinish:'Ver cómo se resolvió el día ➜', learned:'Anotado en tu libreta',
    payH:'Así se ve un pago real en Mi Clip',
    done:'¡Resuelto!', retry:'Intenta otro flujo', nextMis:'Siguiente misión ➜', mCta:'Ver mi resultado ➜'
  },
  l4: {
    gtitle:'Estación 4 · <span class="hl">Valida y actúa</span>',
    wBubble:'Resuelve estos <strong>3 escenarios</strong> aplicando nuestra estructura regional y nuestros acuerdos de colaboración (<strong>Ways of Working</strong> o WOW).',
    places:['Papelería La Esquina · cowork','Café El Andén','Taquería El Güero','Tienda de Don Beto'],
    cast:{ lucia:['Lucía','Consumer México'], wei:['Wei','Consumer China'], vale:['Vale','Consumer Argentina'], pablo:['Pablo','People / PBP'], taquero:['Don Chuy','Taquero'], beto:['Don Beto','Tendero'] },
    clues:{
      c0wei:'En Consumer China nos enfocamos en el desarrollo de producto, la arquitectura tecnológica y la plataforma.',
      c0pablo:'Yo te apoyo con integración, cultura, herramientas y desarrollo del equipo… pero la arquitectura no es lo mío.',
      c1wei:'Mi jornada en China casi no coincide con la tuya: tenemos una ventana corta de traslape al día.',
      c1lucia:'Las actualizaciones de rutina las puedo leer por escrito cuando empiece mi día.',
      c2taquero:'¡Ya vamos a cerrar! Del otro lado del mundo apenas está empezando el día.',
      c2wei:'Si me escribes con todo el contexto, lo resuelvo en cuanto empiece mi mañana, sin esperar una llamada.',
      e0beto:'Aquí la mayoría todavía me paga en efectivo. Si pagar con el celular es fácil y rápido, la gente lo usa.',
      e1taquero:'Desde que acepto Clip llegan más clientes que pagan con el celular, y yo vendo más.',
      e2pablo:'Lo que documentas hoy, mañana lo lee otro equipo en otro huso horario.'
    },
    wEyebrow:'Bloque 4.1 · Simulador', wH:'¿A quién acudes?',
    who:[
      { tag:'Estructura regional', q:'Necesitas validar la arquitectura tecnológica y capacidades globales de una nueva función de la billetera. ¿Con qué equipo trabajas este tema?', o:['Consumer México','Consumer China','People / PBP'], c:1,
        f:'Consumer China enfoca el desarrollo de producto, arquitectura tecnológica y plataforma; Consumer México lidera operación local, negocio, alianzas y crecimiento; Consumer Argentina integra talento regional en equipos multifuncionales; y People / PBP apoya integración, cultura, herramientas y desarrollo.' },
      { tag:'Ventanas de traslape', q:'Tienes una decisión clave que involucra a México, Argentina y China, además de tres actualizaciones rutinarias de estatus. ¿Cómo usas la ventana de traslape entre husos horarios?', o:['Agendar una reunión larga para revisar en vivo la decisión y las tres actualizaciones.','Usar la ventana de traslape para la decisión clave y documentar por escrito los avances y acuerdos del resto.'], c:1,
        f:'Reservar las ventanas de traslape para decisiones clave y documentar avances por escrito permite que cada región avance sin esperar una llamada.' },
      { tag:'Comunicación asíncrona', q:'Al cerrar tu jornada necesitas un insumo de un equipo en otro huso horario. ¿Cuál mensaje sigue nuestro acuerdo de comunicación asíncrona (trabajo en horarios distintos)?', o:['“Hola, ¿tienes 5 minutos mañana para revisar un tema de la app?”','“Hola equipo: necesito validar el flujo X para el lanzamiento (por qué importa). Adjunto el enlace y los detalles. ¿Podemos recibir comentarios antes del jueves a las 10:00 AM CDMX?”'], c:1,
        f:'Incluir el contexto completo desde el primer mensaje (qué necesitas, por qué importa y para cuándo) en el canal oficial evita retrasos entre husos horarios.' }
    ],
    pBubbleCn:'Este bloque es <strong>para ti</strong>: como te unes desde China, revisa los lineamientos de Performance de tu equipo.',
    pBubble:'Este bloque es <strong>exclusivo de Consumer China</strong>. Puedes avanzar directamente a la evaluación.',
    pEyebrow:'Bloque 4.2 · Briefing estratégico', pH:'Lineamientos de Performance',
    pTag:'Bloque reservado · Exclusivo Consumer China',
    pText:'Si te unes a Consumer desde China, revisa a continuación los criterios, tiempos de evaluación y ciclos de Performance aplicables a tu equipo.',
    pBridge:'(Si te unes desde México o Argentina, puedes avanzar directamente a la sección Comprueba lo que aprendiste).',
    pSlot:'[INSERTAR AQUÍ EL CONTENIDO OFICIAL DE PERFORMANCE PARA CHINA]',
    pShow:'Ver el bloque de todos modos', pCta:'A Comprueba lo que aprendiste ➜',
    eBubble:'<strong>Evaluación final: El Reto de Lanzamiento.</strong> 3 casos que integran negocio, app y WOW.',
    eEyebrow:'Bloque 4.3 · Comprueba lo que aprendiste', eH:'El Reto de Lanzamiento', case:'Caso',
    ev:[
      { tag:'Mercado mexicano', q:'Una persona nueva en tu equipo pregunta por qué priorizamos eliminar pasos en el primer pago con Mi Clip si otras aplicaciones piden formularios más largos. ¿Cuál es la respuesta correcta?', o:['Porque buscamos reemplazar las terminales físicas de los comercios Clip.','Porque en México nuestro reto principal es facilitar los pagos digitales cotidianos para reducir la dependencia del efectivo.','Porque Mi Clip ofrece únicamente créditos empresariales.'], c:1,
        f:'En México el efectivo sigue dominando las compras diarias; Mi Clip ofrece una experiencia simple y confiable para pagar desde el celular.' },
      { tag:'Efecto Flywheel', q:'En una reunión se propone operar Merchant y Consumer de forma totalmente separada. ¿Por qué esto afectaría nuestra estrategia?', o:['Porque solo los comercios en China y Argentina aceptan Mi Clip.','Porque perderíamos el efecto Flywheel: más comercios Clip hacen más útil Mi Clip para los usuarios, y más usuarios usando Mi Clip generan más ventas para los comercios.','Porque los consumidores no utilizan Mi Clip en comercios físicos.'], c:1,
        f:'Nuestra red de comercios en México y la tecnología de billetera digital se refuerzan mutuamente para hacer crecer todo el ecosistema.' },
      { tag:'Colaboración global (WOW)', q:'Al colaborar entre México, China y Argentina, ¿cuál es una práctica esencial de Ways of Working?', o:['Esperar siempre a una reunión en vivo para compartir avances o dudas.','Enviar mensajes breves sin contexto para ahorrar tiempo.','Documentar acuerdos y contexto completo por escrito para facilitar el trabajo asíncrono entre husos horarios.'], c:2,
        f:'Compartir el contexto completo por escrito permite que el equipo en otros husos horarios avance con claridad al iniciar su jornada.' }
    ],
    kBubble:'Último paso, <strong>{name}</strong>: tus puntos clave y tu plan de acción. Marca lo que vas a hacer y descárgalo.',
    kEyebrow:'Bloque 4.4 · Resumen y Plan de Acción', kH:'Puntos clave y tu siguiente paso',
    kTitle:'Puntos clave',
    k:['Digitalizar los pagos cotidianos reduce la dependencia del efectivo en México.','La unión entre la red de comercios de Clip y la experiencia global de Ant International impulsa nuestro Flywheel.','La comunicación asíncrona con contexto completo conecta a México, China y Argentina.'],
    nTitle:'Tu siguiente paso', req:'Requerido', recm:'Recomendado',
    steps:[
      { t:'Firma tu Community Book anual.', r:1 },
      { t:'Completa tus cursos obligatorios de cumplimiento y ciberseguridad.', r:1 },
      { t:'Guarda el Consumer Starter Kit como guía de consulta rápida.', r:0 },
      { t:'Prepárate para tu Mesa de café con líderes al cumplir tu primer mes.', r:0 }
    ],
    dl:'⬇ Descargar mi plan', dlName:'mi-plan-de-accion-clip.txt', dlHead:'Mi Plan de Acción · Onboarding Consumer Mi Clip',
    win:'¡Lo lograste!', kNeed:'Marca los pasos requeridos para sellar', kCta:'Sellar mi pasaporte 🔏'
  },
  deb: [
    { k:['Digitalizar los pagos cotidianos reduce la dependencia del efectivo en México.','En México nuestro competidor es el efectivo: cada flujo debe ser más rápido y confiable que pagar en efectivo.','La unión entre la red de comercios de Clip y la experiencia global de Ant International impulsa nuestro Flywheel.'] },
    { k:['Mi Clip lleva a quienes compran todos los días la misma simplicidad que Merchant da a los negocios.','Consumidores y Comercios Clip ganan dentro del mismo ecosistema.','Los valores se viven en decisiones: menos pasos para las personas usuarias y contexto completo entre regiones.'] },
    { k:['Cuatro flujos resuelven el día a día: registro, fondeo, pagos cotidianos y transferencias y servicios.','Cada situación tiene su flujo: pagar en tienda, pagar servicios y recargas, o transferir.','Si pagar digital es más rápido que el efectivo, la persona se queda con Mi Clip.'] }
  ],
  done: {
    bubble:'<strong>{name}</strong>, completaste las 4 estaciones. Bienvenida y bienvenido oficialmente a Consumer.',
    gtitle:'Pasaporte <span class="hl">completo</span>',
    eyebrow:'Cierre · Onboarding Consumer', h:'¡Lo lograste, {name}!',
    lead:'Tus 4 sellos, tu puntaje y tu ruta MX · AR · EU · CN completa.',
    pass:'Aprobado', fail:'Por reforzar', min:'Mínimo 80% de aciertos al primer intento',
    map:'Volver al mapa', again:'Probar con otro Hub'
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
    todo:[ { v:'85%', p:'de las compras menores a $500 MXN se pagan en efectivo (INEGI, ENIF 2024).' } ],
    src:'Fuentes: material “Training Pagos con Mi Clip” y, para el % en efectivo, INEGI · ENIF 2024 (curso <em>Live it México</em>). Validar vigencia de cifras antes de publicar.',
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
  ui: { sound:'Sound', on:'On', off:'Off', reset:'Restart demo', next:'Continue ➜', back:'Back', prev:'← Back', points:'pts', streak:'Streak', stamps:'Stamps', station:'Station' },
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
    gtitle:'Your itinerary <span class="hl">MX · AR · EU · CN</span>',
    side1:'Clipper credential', side2:'Itinerary',
    fName:'Name', fHub:'Hub', fIssued:'Issued', fNo:'Passport no.',
    play:'In play', lock:'Coming soon', done:'Stamped', prio:'Performance prioritized',
    cta:'Go to Station 1 ➜', min:'min'
  },
  cc:{ MX:'Mexico', AR:'Argentina', EU:'Europe', CN:'China' },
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
    eyebrow:'Block 1.1 · Challenge', h:'Myth vs. Reality', card:'Statement', of:'of',
    myth:'Myth', reality:'Reality', ok:'Correct!', ko:'Not quite', answer:'Answer',
    nextCard:'Next statement ➜', done:'See the friction map ➜',
    vendor:'Don Beto · corner grocery store', says:'Don Beto tells you:', deny:'It\'s a myth!', affirm:'It\'s reality!', vOk:'“You got me! You\'re right.”', vKo:'“Hmm… not quite, my friend.”',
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
    bubble:'Build our <strong>Flywheel</strong>: a cycle where each side of the ecosystem drives growth for the other. <strong>Tap the photos in cycle order</strong>, starting at the top.',
    pick0:'> What starts the wheel turning? Tap the first one_', pickN:'> And what happens next? Tap the next one_',
    errW:'Follow the cycle: more Clip merchants make Mi Clip more useful; that attracts more consumers, and they generate more sales for merchants.',
    allyH:'What each partner brings',
    bubbleDone:'<strong>Flywheel running!</strong> This is how Merchant and Consumer reinforce each other.',
    gtitle:'Block 1.3 · <span class="hl">Flywheel Effect</span>',
    eyebrow:'Block 1.3 · Assembly', h:'Flywheel Effect',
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
    gtitle:'Wrap-up · <span class="hl">Station {n}</span>',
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
  map: {
    bubble:'This is your itinerary, <strong>{name}</strong>: <strong>4 stations</strong> around the world: Mexico, Argentina, Europe and China. Choose where to start; I recommend the one that is pulsing. Each challenge you complete earns its <strong>stamp</strong>.',
    bubbleOne:'Stamp earned! The route to your next destination is ready. Where to next?',
    bubbleAll:'<strong>Passport complete, {name}!</strong> All 4 stations are stamped.',
    gtitle:'Your itinerary <span class="hl">MX · AR · EU · CN</span>',
    legend:'Tap a station to enter', rec:'Recommended', play:'In play', done:'Stamped', replay:'Replay',
    complete:'See my complete passport 🏆', stampsOf:'stamps'
  },
  ctx: {
    src:'Source: INEGI, National Financial Inclusion Survey 2024 (Mar 2025), as cited in the course <em>Live it México: Making ideas happen</em>.',
    dBubble:'If you\'re joining from <strong>China or Argentina</strong>, start here: this is how people really pay in Mexico. These are the official figures we use in the <em>Live it México</em> course.',
    dGtitle:'Context · <span class="hl">How Mexico pays</span>',
    dEyebrow:'Lesson 1 · Mexico context', dH:'It may look like cards are accepted everywhere, but the data tells another story…',
    dLead:'Mexico is one of the largest economies in Latin America; yet, despite progress in financial inclusion, most small businesses remain outside the formal financial system. <strong>Digital payments are growing, but millions of businesses still depend almost entirely on cash.</strong>',
    hero:{ v:'85%', p:'of purchases under $500 MXN (25 USD) are paid in cash (vs 90% in 2021).' },
    s:[
      { v:'10%', p:'of those purchases are paid with a card present (vs 7% in 2021).', i:'terminal_pos' },
      { v:'4%', p:'are paid by electronic transfer (vs 2% in 2021).', i:'nfc_tap' },
      { v:'14%', p:'of the 10 to 12 million formal and informal merchants accept cards.', i:'tienda' },
      { v:'60%', p:'of businesses in Mexico have no level of banking at all.', i:'caja_registradora' }
    ],
    whyH:'Why does cash keep winning?',
    why:[
      { h:'Cash = control', p:'For a great many people, holding money in their hand still means security and control, more than seeing it in an app or an account.', i:'pago_efectivo' },
      { h:'Starting a business is costly', p:'The World Bank estimates that opening a business can take more than 8 calendar days, not counting getting a terminal (with a contract and monthly rent), opening an account and understanding fees. That is why many people don\'t prioritize opening a bank account or registering for taxes.', i:'calendario' },
      { h:'But they want to change', p:'People are already willing to change how they pay, as long as it is <strong>easy, safe and accepted</strong> in many places.', i:'qr' }
    ],
    dCta:'So how does Clip respond? ➜',
    pBubble:'Clip is a <strong>Mexican</strong> fintech. Meet the <strong>4 merchant profiles</strong> where your users will pay: tap each one to continue.',
    pBubbleDone:'<strong>All profiles seen!</strong> When the merchant and the person use the same ecosystem, everything flows better.',
    pGtitle:'Context · <span class="hl">Clip in Mexico</span>',
    pEyebrow:'Lesson 1 · Mexico context', pH:'How does Clip respond to Mexico\'s challenges?',
    pLead:'Clip is a Mexican fintech for the country\'s businesses, certified <strong>“Made in Mexico”</strong> by the Ministry of Economy. While the market is full of single-product options, Clip made a different choice: <strong>to be the leading financial ecosystem for commerce in Mexico</strong>, bringing software, payments and financial services together in one place.',
    offer:['Hardware','Financial services','Digital payments','Software'],
    profH:'The 4 merchant profiles', profHint:'Tap all 4 profiles to continue', profOf:'profiles seen',
    lab:['Profile','Industry','Technology'],
    prof:[
      { n:'Digital Pros', c:'#F28C28', d:['Average age of 36.','Food and beverage, professional and health services.','They value technology highly: they shop online and use apps and bank payment methods.'] },
      { n:'Commercial Influencers', c:'#C2185B', d:['Young people, averaging 36 years old.','Food and beverage, clothing and accessories, beauty and personal care.','Technology is very important in their lives; very high social media use.'] },
      { n:'Neighborhood Businesses', c:'#5B7FA6', d:['More women (55%) than men (45%).','Food and beverage, clothing, accessories, groceries and convenience goods.','They don\'t see technology as important and don\'t feel comfortable with it.'] },
      { n:'Established Merchants', c:'#E8380D', d:['6 out of 10 are men.','Food and beverage, professional and health services.','They don\'t use social media; only 10% prefer shopping online.'] }
    ],
    flowH:'Why this matters in Consumer',
    flow:'When the same ecosystem that gives tools to the business also offers solutions to the person, everything flows better:',
    flowK:['The business gets paid more easily.','The person pays more easily.','Both stay within the formal system.'],
    vidH:'A tour of Mexican businesses', vidStart:'▶ To start', big:'⛶ Watch full screen', closeV:'Close ✕',
    v:[ { t:'Clip | Made in Mexico', s:'Mexico\'s Ministry of Economy' }, { t:'Clip Taco Route: businesses with a taste of Mexico', s:'Clip' } ],
    play:'Play', open:'Open on YouTube ↗',
    pSrc:'Source: <em>Live it México: Making ideas happen</em> course (Clip).',
    pCta:'To the Myth vs. Reality challenge ➜'
  },
  l2: {
    gtitle:'Station 2 · <span class="hl">Understand</span>',
    vBubble:'Now, the product. This is how we define <strong>Mi Clip</strong> in one idea.',
    vEyebrow:'Block 2.0 · Value proposition', vH:'What is Mi Clip?',
    value:'<strong>Mi Clip</strong> is the consumer-focused digital experience within the Clip ecosystem. It lets people pay, transfer money, buy mobile top-ups, and pay bills from their mobile phone simply, safely, and without friction. While our Merchant unit helps businesses sell more, Consumer brings that same simplicity to everyday buyers.',
    vCta:'To the Value Sorter ➜',
    sBubble:'Sort each benefit based on who it directly impacts. <strong>Tap the card</strong>, then <strong>tap the column</strong>. Correct <strong>+50</strong>, wrong <strong>−15</strong>.',
    sDone:'<strong>Ecosystem mastered!</strong> What one side gains, the other gains too.',
    sEyebrow:'Block 2.1 · Value Sorter', sH:'Consumer or Clip Merchant?',
    sInstr:'Sort each benefit based on who it directly impacts: Consumers or Clip Merchants.',
    cons:'Consumers', merch:'Clip Merchants',
    items:[
      { t:'Pay quickly at physical and digital merchants without relying on cash.', a:'c' },
      { t:'Attract new customers looking to pay from their mobile phone.', a:'m' },
      { t:'Complete top-ups, utility bills, and transfers in one place.', a:'c' },
      { t:'Get paid quickly and securely within the same Clip ecosystem.', a:'m' },
      { t:'Rely on a clear experience backed by a trusted brand in Mexico.', a:'c' },
      { t:'Strengthen everyday relationships with repeat buyers.', a:'m' }
    ],
    sErr:'That benefit directly impacts the other side of the ecosystem. Try again.',
    pick:'> Select a benefit_', arm:'> Now tap the right column_',
    sCta:'To the Culture Dilemmas ➜',
    dBubble:'<strong>Put it into practice:</strong> solve these two scenarios by applying our official values.',
    dEyebrow:'Block 2.2 · Culture Dilemmas', dH:'Our Values in Action',
    values:['We OBSESS ...over our users','We ADAPT ...to embrace ambiguity and drive change','We SHARE ...early, often and honestly','We are TRUSTWORTHY ...of doing what is right, anytime, anywhere'],
    dil:[
      { q:'In tests with users in Mexico, 40% leave the Mi Clip sign-up at Step 3 because it asks for too much data. Launch is in 10 days. What do you propose?',
        o:['Keep the current flow to protect the date and review it next quarter.','Remove unnecessary steps with users in Mexico in mind and adjust the flow based on data before scaling.','Add a long text guide explaining how to complete Step 3.'], c:1,
        ok:'Correct. This decision reflects We OBSESS ...over our users (removing unnecessary steps for real people in Mexico) and We ADAPT ...to embrace ambiguity and drive change (adjusting course based on data).',
        ko:'Keeping complex steps or adding more text increases drop-off. To apply We OBSESS ...over our users and We ADAPT ...to embrace ambiguity and drive change, simplify the flow using test data.' },
      { q:'At the end of your workday, you find a potential data protection risk in a new module. Your counterpart in another time zone (China, Mexico, or Argentina) starts their day in 4 hours. How do you act?',
        o:['Wait for the weekly meeting to share it live.','Send a short message mentioning a pending issue without context.','Document the blocker today with full context in the official channel and prioritize data protection and compliance before moving forward.'], c:2,
        ok:'Correct. This applies We SHARE ...early, often and honestly (sharing context and blockers early across regions) and We are TRUSTWORTHY ...of doing what is right, anytime, anywhere (protecting user information with integrity and compliance).',
        ko:'Waiting or sending messages without context delays teams in other time zones and puts trust at risk. Share full context right away and prioritize data protection.' }
    ]
  },
  game: {
    ask:'Ask around', askS:'{n} to talk to', askNone:'you talked to everyone',
    travel:'Travel', travelS:'to {place}', travelLock:'solve the case', travelDone:'cases solved',
    tool:'Solve', toolLock:'talk first', nb:'Notebook', nbS:'{n} notes', nbH:'Clue notebook', nbEmpty:'Your clues and solved cases are noted here.',
    clock:'Time', hours:'{n} h left in the day', caseN:'Case {n} of {t}', log:'Log', mentor:'C.L.I.P.',
    talkTo:'Talk to <b>{who}</b>: tap them in the scene (they have a <b>•••</b> bubble).',
    clue:'Someone else can still give you a clue. When you are ready, open <b>{tool}</b>.',
    useTool:'You know what {who} needs. Open <b>{tool}</b> in the bar below to solve it.',
    goNext:'Case solved! Travel to <b>{place}</b> for the next one.', nextHere:'Solved! Help the next person in the store.',
    allDone:'All cases solved! Check your notebook and continue.',
    opened:'Case opened at {place}.', traveled:'You arrived at {place}.', solvedLog:'Case solved: {who}.', wrongLog:'That was not the option. Check the clues.',
    open:'Open {tool}', close:'Close', pick:'Pick your answer', cont:'Continue ➜', youAsk:'You', learned:'Added to your notebook',
    tools:{ phone:'Mi Clip phone', dir:'Team directory', agenda:'Calendar', msg:'Message', reply:'Reply' },
    note:'Scenes illustrated with AI. Character lines are new ambient text, to be validated.'
  },
  l3: {
    gtitle:'Station 3 · <span class="hl">Apply</span>',
    tBubble:'This is <strong>Mi Clip</strong>. Tap the <strong>4 points</strong> on the screen to explore its core flows.',
    tDone:'Tour complete! Now, let\'s solve real cases on the street.',
    tEyebrow:'Block 3.1 · Phase A · Guided tour', tH:'Mi Clip\'s 4 core flows',
    tHint:'Tap a point on the screen',
    flows:[
      { t:'Sign-up and Activation', d:'Fast account creation from a mobile phone without complex paperwork.' },
      { t:'Funding and Balance Management', d:'Practical options to add funds and check transactions in real time.' },
      { t:'Everyday Payments (NFC —contactless payment— and merchants)', d:'Fast mobile payment at partner merchants with a Clip terminal.' },
      { t:'Transfers and Daily Services', d:'Money transfers, mobile top-ups, and utility bill payments from the same app.' }
    ],
    seeFlow:'▶ See the real payment flow', step:'Step', of:'of', back:'← Home',
    pay:[
      { t:'Pay', d:'Contactless (NFC) or Scan QR: the center button opens the payment options.' },
      { t:'Scan QR', d:'The camera reads the merchant\'s dynamic QR, which already includes the amount.' },
      { t:'Payment method', d:'You confirm which balance you pay with.' },
      { t:'Done!', d:'Payment confirmed. The merchant is notified instantly.' }
    ],
    capNote:'Real Mi Clip screenshots (Clip Design System). Confirm authorization and that no real personal data is shown.',
    tCta:'To the 3 street missions ➜',
    mBubble:'<strong>Put it into practice:</strong> select the Mi Clip flow on screen that solves each situation.',
    mEyebrow:'Block 3.2 · Phase B · Missions', mH:'3 Everyday Scenarios', mission:'Mission', ask:'Which flow do you use?',
    opts:['Everyday Payments','Bills and top-ups','Transfers','Funding and balance'],
    mis:[
      { who:'Sofía', av:'☕', q:'Sofía buys coffee and bread at a neighborhood store with a Clip terminal, but she has no cash.', c:0,
        ok:'Correct. Sofía pays from her phone in seconds without looking for an ATM.', ko:'That flow does not process in-store payments. Select Everyday Payments to pay at a Clip terminal.' },
      { who:'Carlos', av:'💡', q:'Carlos needs to pay his electricity bill and top up his mobile phone before leaving home.', c:1,
        ok:'Correct. Carlos completes both tasks in minutes in Mi Clip, without waiting in line.', ko:'That module does not cover bills or top-ups. Select Bills and top-ups under Transfers and Daily Services.' },
      { who:'Ana', av:'💸', q:'Ana needs to send money to her brother for an unexpected expense.', c:2,
        ok:'Correct. With Mi Clip\'s transfer feature, the money arrives right away.', ko:'That flow does not send money between people. Select Transfers to send money right away.' },
      { who:'Don Beto', av:'🏪', q:'Don Beto, the store owner, tells you: “A customer wants to pay with Mi Clip, but she has no balance in the app.” Which flow do you show her?', c:3,
        ok:'Correct. With Funding and balance, the customer adds funds in minutes and checks her activity in real time; then she pays at Don Beto\'s terminal.', ko:'That flow does not add money to the account. Select Funding and balance so the customer can top up.' }
    ],
    sBubble:'Welcome to <strong>Don Beto</strong>\'s corner store. <strong>4 people</strong> need help: tap each one and solve their case with the Mi Clip phone.',
    sDone:'<strong>Day solved!</strong> You used Mi Clip\'s key flows where people shop every day.',
    place:'Don Beto\'s store', sEyebrow:'Block 3 · The corner store', sH:'A day at Don Beto\'s store',
    sHint:'👆 Tap a person (or Don Beto) to help them', sAll:'✔ You helped everyone. Check your notebook.',
    sPick:'> Choose the Mi Clip flow that solves it on the phone_',
    clock:'Time', times:['9:00 AM','11:00 AM','1:00 PM','3:00 PM','5:00 PM'], notebook:'Flow notebook', nbEmpty:'The Mi Clip flows you use are noted here.',
    backStore:'← Back to the store', backStore2:'Back to the store ➜', sFinish:'See how the day went ➜', learned:'Noted in your notebook',
    payH:'This is what a real Mi Clip payment looks like',
    done:'Solved!', retry:'Try another flow', nextMis:'Next mission ➜', mCta:'See my result ➜'
  },
  l4: {
    gtitle:'Station 4 · <span class="hl">Validate & act</span>',
    wBubble:'Solve these <strong>3 scenarios</strong> using our regional structure and our <strong>Ways of Working</strong> (WOW) agreements.',
    places:['La Esquina stationery · cowork','El Andén café','El Güero taquería','Don Beto\'s store'],
    cast:{ lucia:['Lucía','Consumer Mexico'], wei:['Wei','Consumer China'], vale:['Vale','Consumer Argentina'], pablo:['Pablo','People / PBP'], taquero:['Don Chuy','Taco cook'], beto:['Don Beto','Shopkeeper'] },
    clues:{
      c0wei:'At Consumer China we focus on product development, technology architecture and the platform.',
      c0pablo:'I support you with integration, culture, tools and team development… but architecture is not my thing.',
      c1wei:'My day in China barely overlaps with yours: we have a short overlap window each day.',
      c1lucia:'I can read routine updates in writing when my day starts.',
      c2taquero:'We are about to close! On the other side of the world the day is just starting.',
      c2wei:'If you write to me with the full context, I solve it as soon as my morning starts, without waiting for a call.',
      e0beto:'Most people here still pay me in cash. If paying with the phone is easy and fast, people use it.',
      e1taquero:'Since I accept Clip, more customers come who pay with their phone, and I sell more.',
      e2pablo:'What you document today is read tomorrow by another team in another time zone.'
    },
    wEyebrow:'Block 4.1 · Simulator', wH:'Who do you go to?',
    who:[
      { tag:'Regional Structure', q:'You need to validate the tech architecture and global platform capabilities for a new wallet feature. Which team do you work with?', o:['Consumer Mexico','Consumer China','People / PBP'], c:1,
        f:'Consumer China focuses on product development, tech architecture, and platform; Consumer Mexico leads local operations, business, partnerships, and growth; Consumer Argentina embeds regional talent across cross-functional teams; and People / PBP supports onboarding, culture, tools, and development.' },
      { tag:'Time Zone Overlap Windows', q:'You have a key decision involving Mexico, Argentina, and China, plus three routine status updates. How do you use the time zone overlap window?', o:['Schedule a long meeting to review the decision and all three updates live.','Use the overlap window for the key decision and document progress and agreements for the rest in writing.'], c:1,
        f:'Reserving overlap windows for key decisions and documenting updates in writing lets each region move forward without waiting for a call.' },
      { tag:'Asynchronous Communication', q:'At the end of your workday, you need input from a team in another time zone. Which message follows our asynchronous communication agreement (working across different schedules)?', o:['“Hi, do you have 5 minutes tomorrow to review an app topic?”','“Hi team: I need to validate Flow X for launch (why it matters). Here is the link and details. Can we receive feedback by Thursday at 10:00 AM CDMX?”'], c:1,
        f:'Sharing full context in your first message (what you need, why it matters, and by when) in the official channel prevents delays across time zones.' }
    ],
    pBubbleCn:'This block is <strong>for you</strong>: since you are joining from China, review your team\'s Performance guidelines.',
    pBubble:'This block is <strong>Consumer China only</strong>. You may skip directly to the knowledge check.',
    pEyebrow:'Block 4.2 · Strategic briefing', pH:'Performance Guidelines',
    pTag:'Reserved block · Consumer China Only',
    pText:'If you are joining Consumer from China, review the evaluation criteria, timelines, and Performance cycles applicable to your team below.',
    pBridge:'(If you are joining from Mexico or Argentina, you may skip directly to Check your understanding).',
    pSlot:'[INSERT OFFICIAL CHINA PERFORMANCE CONTENT HERE]',
    pShow:'Show the block anyway', pCta:'To Check your understanding ➜',
    eBubble:'<strong>Final assessment: The Launch Challenge.</strong> 3 cases that integrate business, app, and WOW.',
    eEyebrow:'Block 4.3 · Check your understanding', eH:'The Launch Challenge', case:'Case',
    ev:[
      { tag:'Mexican Market', q:'A new team member asks why we prioritize removing steps from the first Mi Clip payment when other apps require longer forms. What is the correct answer?', o:['Because we aim to replace physical payment terminals at Clip merchants.','Because in Mexico our main challenge is making everyday digital payments easier to reduce reliance on cash.','Because Mi Clip offers business loans only.'], c:1,
        f:'In Mexico, cash still dominates daily purchases; Mi Clip offers a simple, reliable experience to pay from a mobile phone.' },
      { tag:'The Flywheel Effect', q:'In a meeting, someone proposes running Merchant and Consumer completely separately. Why would this hurt our strategy?', o:['Because only merchants in China and Argentina accept Mi Clip.','Because we would lose the Flywheel effect: more Clip merchants make Mi Clip more useful for users, and more users using Mi Clip generate more sales for merchants.','Because consumers do not use Mi Clip at physical stores.'], c:1,
        f:'Our merchant network in Mexico and digital wallet technology reinforce each other to grow the entire ecosystem.' },
      { tag:'Global Collaboration (WOW)', q:'When collaborating across Mexico, China, and Argentina, what is an essential Ways of Working practice?', o:['Always waiting for a live meeting to share updates or questions.','Sending brief messages without context to save time.','Documenting agreements and full context in writing to support asynchronous work across time zones.'], c:2,
        f:'Sharing full context in writing lets teammates in other time zones move forward clearly when their workday begins.' }
    ],
    kBubble:'Last step, <strong>{name}</strong>: your key takeaways and your action plan. Check what you will do and download it.',
    kEyebrow:'Block 4.4 · Summary & Action Plan', kH:'Key takeaways & Your next step',
    kTitle:'Key takeaways',
    k:['Digitizing everyday payments reduces reliance on cash in Mexico.','Combining Clip\'s merchant network with Ant International\'s global expertise powers our Flywheel.','Asynchronous communication with full context connects Mexico, China, and Argentina.'],
    nTitle:'Your next step', req:'Required', recm:'Recommended',
    steps:[
      { t:'Sign your annual Community Book.', r:1 },
      { t:'Complete your mandatory compliance and cybersecurity courses.', r:1 },
      { t:'Bookmark the Consumer Starter Kit as a quick reference guide.', r:0 },
      { t:'Get ready for your Coffee Chat with Business Leaders at Month 1.', r:0 }
    ],
    dl:'⬇ Download my plan', dlName:'my-clip-action-plan.txt', dlHead:'My Action Plan · Onboarding Consumer Mi Clip',
    win:'You did it!', kNeed:'Check the required steps to stamp', kCta:'Stamp my passport 🔏'
  },
  deb: [
    { k:['Digitizing everyday payments reduces reliance on cash in Mexico.','In Mexico our competitor is cash: every flow must be faster and more trustworthy than paying in cash.','Combining Clip\'s merchant network with Ant International\'s global expertise powers our Flywheel.'] },
    { k:['Mi Clip brings everyday buyers the same simplicity Merchant brings to businesses.','Consumers and Clip Merchants win within the same ecosystem.','Values show up in decisions: fewer steps for users and full context across regions.'] },
    { k:['Four flows solve everyday needs: sign-up, funding, everyday payments, and transfers and services.','Each situation has its flow: paying in store, bills and top-ups, or transfers.','If paying digitally is faster than cash, people stay with Mi Clip.'] }
  ],
  done: {
    bubble:'<strong>{name}</strong>, you completed all 4 stations. Officially, welcome to Consumer.',
    gtitle:'Passport <span class="hl">complete</span>',
    eyebrow:'Wrap-up · Onboarding Consumer', h:'You did it, {name}!',
    lead:'Your 4 stamps, your score, and your full MX · AR · EU · CN route.',
    pass:'Passed', fail:'Needs review', min:'Minimum 80% first-try answers',
    map:'Back to the map', again:'Try another Hub'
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
    todo:[ { v:'85%', p:'of purchases under $500 MXN are paid in cash (INEGI, ENIF 2024).' } ],
    src:'Sources: “Training Pagos con Mi Clip” material and, for the cash %, INEGI · ENIF 2024 (<em>Live it México</em> course). Validate figures before publishing.',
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
