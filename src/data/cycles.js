// ---------------------------------------------------------------------------
// CICLOS: cada ciclo tiene 6 semanas x 3 ejercicios (18 en total), su propio
// set de insignias semanales y su propio súper regalo final.
//
// Cuando el usuario termina las 6 semanas de un ciclo, la app pasa
// automáticamente al siguiente ciclo de esta lista (y da la vuelta al llegar
// al final), así que los ejercicios y las insignias se renuevan cada vez.
//
// Los tres ciclos siguen la misma progresión pedagógica (respiración y calma
// → control postural → movimiento controlado → relajación y observación →
// concentración y precisión → clasificación y modelos) pero con actividades
// distintas, para que no se sienta repetitivo.
// ---------------------------------------------------------------------------

export const CYCLES = [
  // -------------------------------------------------------------------
  // CICLO 1 (el original de la app)
  // -------------------------------------------------------------------
  {
    label: "Ciclo 1: Primeros pasos",
    weeks: [
      { title: "Semana 1", subtitle: "Relajación y respiración", exercises: [
        { id: 1, name: "Respirar lentamente", minutes: 2, steps: [
          "Siéntate o ponte de pie en un lugar tranquilo.",
          "Inhala contando lentamente hasta diez.",
          "Exhala muy despacio, disminuyendo el número de respiraciones por minuto." ] },
        { id: 2, name: "Árbol balanceado por el viento", minutes: 2, steps: [
          "Ponte de pie, sin moverte del mismo sitio.",
          "Balancéate suavemente de un lado a otro, como un árbol con el viento.",
          "Mantén los pies en el mismo lugar durante todo el ejercicio." ] },
        { id: 13, name: "Conteo de respiraciones", minutes: 2, steps: [
          "Siéntate cómodamente con la espalda recta.",
          "Cierra los ojos e inhala contando 'uno', exhala contando 'dos'.",
          "Sigue contando cada respiración hasta llegar a diez, sin perder la cuenta." ] },
      ]},
      { title: "Semana 2", subtitle: "Control postural", exercises: [
        { id: 3, name: "Mirarse en el espejo", minutes: 1, steps: [
          "Siéntate o párate frente a un espejo.",
          "Permanece completamente inmóvil mirando tu reflejo.",
          "Si te mueves, vuelve a empezar desde el inicio." ] },
        { id: 4, name: "Equilibrio sobre la frente", minutes: 1, steps: [
          "Coloca un frijol (o algo similar) sobre tu frente.",
          "Intenta mantenerlo en equilibrio sin que se caiga.",
          "Quédate quieto controlando el equilibrio durante el tiempo del ejercicio." ] },
        { id: 14, name: "Estatua congelada", minutes: 2, steps: [
          "Camina o muévete libremente por el espacio.",
          "Cuando alguien diga '¡congelado!', quédate inmóvil al instante.",
          "Mantén la posición sin moverte hasta que te indiquen que puedes continuar." ] },
      ]},
      { title: "Semana 3", subtitle: "Movimiento controlado", exercises: [
        { id: 5, name: "Levantar una pierna despacio", minutes: 2, steps: [
          "Ponte de pie en un lugar seguro.",
          "Eleva lentamente una pierna desde el suelo.",
          "Súbela y bájala muy despacio, prolongando el movimiento lo más posible." ] },
        { id: 6, name: "Rodar sobre el cuerpo", minutes: 1, steps: [
          "Acuéstate sobre una colchoneta con los brazos extendidos hacia arriba.",
          "Rueda muy despacio de un lado a otro, controlando el movimiento.",
          "Mantén los brazos arriba durante todo el ejercicio." ] },
        { id: 15, name: "Caminata sobre la línea", minutes: 2, steps: [
          "Traza o imagina una línea recta en el piso.",
          "Camina sobre ella colocando un pie justo delante del otro.",
          "Hazlo muy despacio, manteniendo el equilibrio en cada paso." ] },
      ]},
      { title: "Semana 4", subtitle: "Relajación y observación", exercises: [
        { id: 7, name: "Globo", minutes: 1, steps: [
          "Respira profundo y de forma regular.",
          "Imagina que te inflas lentamente como un globo, inhalando despacio.",
          "Desínflate lentamente exhalando el aire poco a poco." ] },
        { id: 8, name: "Sombras", minutes: 1, steps: [
          "Ponte frente a otra persona (padre, madre o cuidador).",
          "Observa con atención sus movimientos lentos.",
          "Imítalos lo más fielmente posible, como si fueras su sombra." ] },
        { id: 16, name: "Escucha atenta", minutes: 2, steps: [
          "Cierra los ojos y escucha los sonidos a tu alrededor en silencio.",
          "Trata de identificar cuántos sonidos distintos puedes reconocer.",
          "Al terminar, cuenta en voz alta cuáles sonidos escuchaste." ] },
      ]},
      { title: "Semana 5", subtitle: "Concentración y precisión", exercises: [
        { id: 9, name: "Péndulo", minutes: 1, steps: [
          "Siéntate en la mesa con los codos apoyados sobre ella.",
          "Sostén un péndulo (un objeto colgado de un hilo) frente a ti.",
          "Concéntrate en mantenerlo inmóvil el mayor tiempo posible." ] },
        { id: 10, name: "Líneas de tiza", minutes: 1, steps: [
          "Con tiza, traza una línea en el piso lo más grande y precisa posible, despacio.",
          "Observa el modelo que te muestre un adulto.",
          "Camina sobre la línea haciendo el recorrido 'pico-monto' siguiendo el modelo." ] },
        { id: 17, name: "Torre de equilibrio", minutes: 2, steps: [
          "Apila bloques o fichas una sobre otra, con movimientos lentos y precisos.",
          "Construye la torre más alta posible sin que se caiga.",
          "Si se cae, vuelve a empezar con calma." ] },
      ]},
      { title: "Semana 6", subtitle: "Clasificación y modelos", exercises: [
        { id: 11, name: "Clasificar", minutes: 2, steps: [
          "Coloca frijoles, lentejas y pastas mezclados en un plato.",
          "Toma tres platos vacíos, uno para cada tipo de elemento.",
          "Clasifica rápidamente cada elemento en su plato correspondiente." ] },
        { id: 12, name: "Hacer modelos con monedas", minutes: 2, steps: [
          "Observa con atención el modelo armado con monedas durante 20 segundos.",
          "Memoriza la posición y forma del modelo.",
          "Reproduce el modelo con tus propias monedas siguiendo el criterio dado." ] },
        { id: 18, name: "Circuito final de atención", minutes: 2, steps: [
          "Combina tres movimientos lentos aprendidos en semanas anteriores.",
          "Realízalos en secuencia, uno después del otro, sin apresurarte.",
          "Termina con tres respiraciones profundas y lentas." ] },
      ]},
    ],
    weekRewards: [
      { icon: "🌱", title: "Semilla de constancia", message: "¡Completaste la Semana 1! Ya empezaste a crecer." },
      { icon: "⭐", title: "Estrella de equilibrio", message: "¡Semana 2 completada! Tu control postural mejora." },
      { icon: "🦋", title: "Mariposa de movimiento", message: "¡Semana 3 lista! Te mueves con más control." },
      { icon: "🌈", title: "Arcoíris de calma", message: "¡Semana 4 terminada! Qué bien te relajas." },
      { icon: "🎯", title: "Diana de precisión", message: "¡Semana 5 completa! Tu concentración es increíble." },
      { icon: "🏆", title: "Trofeo de atención", message: "¡Semana 6 lista! Terminaste todas las semanas." },
    ],
    superGift: {
      icon: "🎁",
      title: "¡SÚPER REGALO DESBLOQUEADO!",
      message: "Completaste las 6 semanas y los 18 ejercicios del Ciclo 1. ¡Eres un campeón de la atención y el autocontrol!",
    },
  },

  // -------------------------------------------------------------------
  // CICLO 2 — nuevos ejercicios
  // -------------------------------------------------------------------
  {
    label: "Ciclo 2: Exploradores de la calma",
    weeks: [
      { title: "Semana 1", subtitle: "Respiración y calma", exercises: [
        { id: 101, name: "Burbujas mágicas", minutes: 2, steps: [
          "Sostén un pomo de burbujas (o imagina que lo tienes).",
          "Sopla muy despacio para que salga una sola burbuja grande, sin que se reviente enseguida.",
          "Repite varias veces, controlando cuánto aire soplas cada vez." ] },
        { id: 102, name: "El globo del abdomen", minutes: 2, steps: [
          "Acuéstate boca arriba y coloca las manos sobre el abdomen.",
          "Inhala despacio sintiendo cómo tu abdomen se infla como un globo.",
          "Exhala poco a poco sintiendo cómo se desinfla suavemente." ] },
        { id: 103, name: "Cuenta atrás tranquila", minutes: 2, steps: [
          "Siéntate cómodamente y cierra los ojos.",
          "Cuenta en voz baja desde diez hasta uno, respirando profundo en cada número.",
          "Si te distraes, vuelve a empezar la cuenta desde diez con calma." ] },
      ]},
      { title: "Semana 2", subtitle: "Control postural", exercises: [
        { id: 104, name: "El semáforo", minutes: 2, steps: [
          "Camina libremente por el espacio cuando digan '¡verde!'.",
          "Muévete muy despacio cuando digan '¡amarillo!'.",
          "Quédate completamente inmóvil cuando digan '¡rojo!'." ] },
        { id: 105, name: "Caparazón de tortuga", minutes: 1, steps: [
          "Ponte de pie o sentado y encoge lentamente los hombros y la cabeza.",
          "Imagina que te escondes despacio dentro de un caparazón imaginario.",
          "Quédate quieto ahí dentro respirando calmadamente unos segundos." ] },
        { id: 106, name: "Guardián de la estatua", minutes: 2, steps: [
          "Ponte en una postura fija que elijas (de pie, en un pie, sentado).",
          "Mantente inmóvil mientras alguien intenta hacerte reír con muecas, sin tocarte.",
          "Gana quien logre quedarse quieto más tiempo sin moverse." ] },
      ]},
      { title: "Semana 3", subtitle: "Movimiento controlado", exercises: [
        { id: 107, name: "Camina como tortuga", minutes: 2, steps: [
          "Ponte en el punto de partida de un recorrido corto.",
          "Avanza en cámara súper lenta, como si fueras una tortuga.",
          "Intenta ser la última persona (o la más lenta) en llegar a la meta." ] },
        { id: 108, name: "Paso de oso", minutes: 2, steps: [
          "Colócate en el suelo apoyando manos y pies.",
          "Desplázate despacio como un oso, coordinando mano y pie contrarios.",
          "Mantén el ritmo lento y estable durante todo el recorrido." ] },
        { id: 109, name: "Cinta invisible", minutes: 2, steps: [
          "Imagina una cinta muy angosta en el piso.",
          "Camina de puntillas sobre ella, muy despacio, sin salirte.",
          "Si te sales, vuelve al inicio y comienza de nuevo con calma." ] },
      ]},
      { title: "Semana 4", subtitle: "Relajación y observación", exercises: [
        { id: 110, name: "Abrazo de mariposa", minutes: 1, steps: [
          "Cruza los brazos sobre el pecho, cada mano en el hombro contrario.",
          "Date palmaditas suaves y alternas, primero con una mano y luego la otra.",
          "Respira profundo mientras sigues el ritmo de las palmaditas." ] },
        { id: 111, name: "El detective de sonidos", minutes: 2, steps: [
          "Cierra los ojos y quédate en silencio total.",
          "Cuando escuches un sonido, señala con el dedo de dónde crees que viene.",
          "Al final, cuenta cuántos sonidos distintos lograste identificar." ] },
        { id: 112, name: "Nube de algodón", minutes: 1, steps: [
          "Acuéstate cómodamente y cierra los ojos.",
          "Imagina que flotas despacio sobre una nube suave y esponjosa.",
          "Relaja una parte del cuerpo a la vez: pies, piernas, brazos, cara." ] },
      ]},
      { title: "Semana 5", subtitle: "Concentración y precisión", exercises: [
        { id: 113, name: "El secreto guardado", minutes: 1, steps: [
          "Sostén un objeto pequeño en la palma de la mano.",
          "'Guarda el secreto' sin apretarlo ni dejarlo caer mientras cuentas hasta treinta.",
          "Mantén la mano quieta y relajada durante todo el conteo." ] },
        { id: 114, name: "Dibujo despacio", minutes: 1, steps: [
          "Dibuja en una hoja un círculo o un cuadrado simple.",
          "Trázalo lo más lento y preciso posible, sin apurarte.",
          "Repite el trazo intentando que cada línea salga más controlada." ] },
        { id: 115, name: "Torre de vasos", minutes: 2, steps: [
          "Toma varios vasos de plástico apilables.",
          "Construye una torre con movimientos lentos y cuidadosos.",
          "Si se cae, respira y vuelve a empezar con calma." ] },
      ]},
      { title: "Semana 6", subtitle: "Clasificación y modelos", exercises: [
        { id: 116, name: "Clasificación de colores", minutes: 2, steps: [
          "Reúne objetos pequeños de varios colores mezclados.",
          "Prepara un recipiente para cada color.",
          "Clasifica cada objeto en su recipiente lo más rápido y ordenado posible." ] },
        { id: 117, name: "Espejo de movimientos", minutes: 2, steps: [
          "Ponte frente a un adulto que hará un gesto lento (levantar un brazo, girar la cabeza).",
          "Copia exactamente el mismo gesto, como si fueras su espejo.",
          "Repite con distintos gestos, cada vez más despacio." ] },
        { id: 118, name: "Circuito de la calma", minutes: 2, steps: [
          "Encadena tres técnicas que ya aprendiste: respiración, estatua y caminata lenta.",
          "Realízalas en secuencia, una después de otra, sin apurarte.",
          "Cierra el circuito con un abrazo de mariposa y tres respiraciones profundas." ] },
      ]},
    ],
    weekRewards: [
      { icon: "🫧", title: "Burbuja de calma", message: "¡Semana 1 del Ciclo 2 lista! Respiras con muchísima calma." },
      { icon: "🚦", title: "Semáforo de control", message: "¡Semana 2 completada! Sabes esperar tu turno para moverte." },
      { icon: "🐢", title: "Paso de tortuga", message: "¡Semana 3 lista! Te mueves despacio y con control." },
      { icon: "🦋", title: "Mariposa tranquila", message: "¡Semana 4 terminada! Te relajas cada vez mejor." },
      { icon: "🔍", title: "Detective de precisión", message: "¡Semana 5 completa! Tu concentración sigue creciendo." },
      { icon: "🥈", title: "Medalla de clasificación", message: "¡Semana 6 lista! Terminaste el Ciclo 2 entero." },
    ],
    superGift: {
      icon: "🌟",
      title: "¡ERES UN EXPLORADOR DE LA CALMA!",
      message: "Completaste las 6 semanas y los 18 ejercicios del Ciclo 2. ¡Tu autocontrol es cada vez más fuerte!",
    },
  },

  // -------------------------------------------------------------------
  // CICLO 3 — más ejercicios nuevos
  // -------------------------------------------------------------------
  {
    label: "Ciclo 3: Campeones del autocontrol",
    weeks: [
      { title: "Semana 1", subtitle: "Respiración y calma", exercises: [
        { id: 201, name: "Respiración del oso", minutes: 2, steps: [
          "Ponte de pie e imagina que eres un oso que despierta despacio.",
          "Inhala profundo levantando los brazos lentamente hacia arriba.",
          "Exhala muy largo mientras bajas los brazos con suavidad." ] },
        { id: 202, name: "Vela imaginaria", minutes: 1, steps: [
          "Imagina que sostienes una vela encendida frente a tu boca.",
          "Sopla muy despacio para que la llama se doble sin apagarse de golpe.",
          "Repite varias veces controlando la fuerza del soplido." ] },
        { id: 203, name: "Respiración en cuadrado", minutes: 2, steps: [
          "Inhala contando lentamente hasta cuatro.",
          "Sostén el aire contando hasta cuatro sin exhalar.",
          "Exhala contando hasta cuatro y vuelve a sostener contando hasta cuatro antes de repetir." ] },
      ]},
      { title: "Semana 2", subtitle: "Control postural", exercises: [
        { id: 204, name: "Soldadito de plomo", minutes: 1, steps: [
          "Ponte de pie totalmente recto, con brazos pegados al cuerpo.",
          "Mantente completamente rígido e inmóvil, como un soldadito de plomo.",
          "Aguanta la postura sin doblar rodillas ni brazos durante el tiempo indicado." ] },
        { id: 205, name: "Banderita al viento", minutes: 1, steps: [
          "Ponte de pie sin mover los pies del sitio.",
          "Mueve solo los brazos suavemente de un lado a otro, como banderas al viento.",
          "Mantén el resto del cuerpo quieto y estable." ] },
        { id: 206, name: "Reto de la postura firme", minutes: 2, steps: [
          "Elige una postura estable, de pie o sentado con la espalda recta.",
          "Sostén esa postura sin moverte mientras cuentas lentamente hasta veinte.",
          "Si te mueves antes de tiempo, respira y vuelve a intentarlo desde cero." ] },
      ]},
      { title: "Semana 3", subtitle: "Movimiento controlado", exercises: [
        { id: 207, name: "Caminar en cámara lenta", minutes: 2, steps: [
          "Elige un recorrido corto y sencillo para caminar.",
          "Da cada paso exageradamente despacio, como si el tiempo se hiciera más lento.",
          "Llega a la meta manteniendo el mismo ritmo lento todo el trayecto." ] },
        { id: 208, name: "El caracol", minutes: 2, steps: [
          "Ponte en el suelo apoyando manos y rodillas.",
          "Desplázate muy despacio, imitando el ritmo tranquilo de un caracol.",
          "Mantén el cuerpo estable, sin apurar ningún movimiento." ] },
        { id: 209, name: "Transportar el vaso", minutes: 2, steps: [
          "Llena un vaso con un poco de agua (o imagina que lo haces).",
          "Camina despacio sosteniéndolo con cuidado, sin derramar nada.",
          "Intenta completar el recorrido controlando cada paso." ] },
      ]},
      { title: "Semana 4", subtitle: "Relajación y observación", exercises: [
        { id: 210, name: "Diario de mi calma", minutes: 1, steps: [
          "Piensa en cómo te sientes en este momento.",
          "Dibuja o señala una carita que represente esa emoción.",
          "Cuéntale a un adulto por qué elegiste esa carita, con calma." ] },
        { id: 211, name: "El bosque en silencio", minutes: 2, steps: [
          "Siéntate cómodamente y quédate en silencio total.",
          "Escucha con atención todos los sonidos que te rodean, sin hablar.",
          "Al terminar, cuenta cuántos sonidos diferentes lograste identificar." ] },
        { id: 212, name: "Masaje de nubes", minutes: 1, steps: [
          "Pide a un adulto un masaje suave y lento en las manos o la espalda.",
          "Respira profundo mientras sientes cada toque suave.",
          "Cierra los ojos y disfruta del momento de calma." ] },
      ]},
      { title: "Semana 5", subtitle: "Concentración y precisión", exercises: [
        { id: 213, name: "Hilo y aguja imaginarios", minutes: 1, steps: [
          "Imagina que sostienes una aguja muy pequeña en una mano y un hilo en la otra.",
          "Simula enhebrar la aguja con movimientos mínimos y muy precisos.",
          "Repite el gesto despacio, concentrándote en cada movimiento." ] },
        { id: 214, name: "Recorrido de fichas", minutes: 2, steps: [
          "Coloca varias fichas u objetos pequeños sobre una mesa.",
          "Muévelas una por una de un lado a otro siguiendo un orden exacto.",
          "Hazlo despacio, sin saltarte ninguna ficha del recorrido." ] },
        { id: 215, name: "Puntería tranquila", minutes: 2, steps: [
          "Coloca un objetivo simple (una caja o un aro) a corta distancia.",
          "Respira profundo antes de lanzar una pelota suave hacia el objetivo.",
          "Lanza con calma, controlando la fuerza en cada intento." ] },
      ]},
      { title: "Semana 6", subtitle: "Clasificación y modelos", exercises: [
        { id: 216, name: "Clasifica por tamaño", minutes: 2, steps: [
          "Reúne varios objetos de distintos tamaños mezclados.",
          "Ordénalos del más pequeño al más grande.",
          "Hazlo con calma, revisando el orden antes de terminar." ] },
        { id: 217, name: "Copia el modelo", minutes: 2, steps: [
          "Observa durante unos segundos una figura armada con fichas o bloques.",
          "Memoriza su forma y posición exacta.",
          "Reproduce el mismo modelo con tus propias fichas." ] },
        { id: 218, name: "Circuito final de campeón", minutes: 2, steps: [
          "Combina una respiración profunda, una postura firme y un movimiento lento.",
          "Realiza los tres pasos en secuencia, sin apresurarte.",
          "Cierra el circuito con un abrazo de mariposa y una gran sonrisa." ] },
      ]},
    ],
    weekRewards: [
      { icon: "🕯️", title: "Llama serena", message: "¡Semana 1 del Ciclo 3 lista! Controlas tu respiración muy bien." },
      { icon: "🪖", title: "Soldadito firme", message: "¡Semana 2 completada! Tu postura es cada vez más estable." },
      { icon: "🐌", title: "Caracol constante", message: "¡Semana 3 lista! Te mueves despacio con mucho control." },
      { icon: "☁️", title: "Nube de calma", message: "¡Semana 4 terminada! Sabes relajarte y observar con calma." },
      { icon: "🧵", title: "Aguja precisa", message: "¡Semana 5 completa! Tu precisión es admirable." },
      { icon: "🥇", title: "Medalla de campeón", message: "¡Semana 6 lista! Terminaste el Ciclo 3 entero." },
    ],
    superGift: {
      icon: "👑",
      title: "¡CAMPEÓN DEL AUTOCONTROL!",
      message: "Completaste las 6 semanas y los 18 ejercicios del Ciclo 3. ¡Tu constancia es una verdadera corona!",
    },
  },
];

export const GENERAL_RULES = [
  "Realiza los ejercicios en un horario estable todos los días.",
  "Si cumples bien entre semana, puedes descansar sábado y domingo.",
  "Ningún ejercicio debe durar más de 2 minutos.",
  "No hagas más de 2 ejercicios en el mismo día.",
  "Si interrumpes un ejercicio, vuelve a empezarlo hasta hacerlo bien.",
  "Acompaña cada ejercicio con ánimo y felicitación.",
];

export const CUES = ["Inhala...", "Sostén...", "Exhala..."];

export function getCycle(cycleIndex) {
  return CYCLES[cycleIndex % CYCLES.length];
}

export function getTotalExercises(weeks) {
  return weeks.reduce((sum, w) => sum + w.exercises.length, 0);
}
