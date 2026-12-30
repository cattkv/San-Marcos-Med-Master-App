// Banco DECO: Bloque Habilidades (16 preguntas: 7 Verbal incl. inglés, 8 Lógico-Matemática, 1 Actitudinal)
window.UNMSM_Q_HABILIDADES = [
  {
    id: "hab-01",
    block: "Habilidades",
    course: "Habilidad Verbal",
    topic: "Jerarquía textual",
    question: "Lee el texto:\n«En la hipertensión arterial silenciosa, el paciente suele no presentar síntomas evidentes durante años. Sin embargo, el daño endotelial progresivo aumenta de forma sostenida el riesgo de infarto de miocardio, accidente cerebrovascular e insuficiencia renal crónica. Por ello, los programas de salud pública enfatizan la medición periódica de la presión arterial incluso en adultos jóvenes asintomáticos.»\n\n¿Cuál es la idea principal del texto?",
    options: [
      "Los adultos jóvenes jamás sufren de infarto de miocardio si controlan su dieta.",
      "La hipertensión silenciosa solo afecta al riñón en pacientes de la tercera edad.",
      "Dado que la hipertensión silenciosa daña órganos sin dar síntomas, resulta esencial medir la presión periódicamente.",
      "El accidente cerebrovascular es la única consecuencia del daño endotelial.",
      "La medicina moderna ya no necesita medir la presión arterial en personas sanas."
    ],
    answer: 2,
    rule: "Idea principal = tema central (hipertensión silenciosa) + afirmación rectora (necesidad de tamizaje periódico).",
    explanation: "El conector «Por ello» introduce la conclusión que engloba el argumento previo: la ausencia de síntomas no impide el daño orgánico, de allí que se recomiende la medición periódica.",
    distractors: "A y E contradicen el texto. B restringe falsamente el daño solo al riñón y ancianos. D usa el absoluto «única», lo cual es falso porque el texto cita tres complicaciones."
  },
  {
    id: "hab-02",
    block: "Habilidades",
    course: "Habilidad Verbal",
    topic: "Inferencia textual",
    question: "Lee el texto:\n«Durante el siglo XIX, Ignaz Semmelweis observó que la fiebre puerperal mataba a muchas más parturientas en la clínica atendida por médicos —quienes venían de realizar autopsias— que en la sala atendida por parteras. Al ordenar el lavado de manos con solución clorada antes de examinar a las pacientes, la mortalidad descendió drásticamente, aunque sus colegas rechazaron la medida durante décadas por carecer entonces de la teoría germinal.»\n\nDel texto se infiere válidamente que:",
    options: [
      "Las parteras realizaban autopsias todos los días antes de atender partos.",
      "La falta de un marco teórico aceptado puede retrasar la adopción de prácticas clínicas eficaces.",
      "Semmelweis descubrió el microscopio electrónico en el siglo XIX.",
      "La solución clorada solo funciona en hospitales del siglo XIX.",
      "La mortalidad puerperal desapareció por completo cuando se rechazó el lavado de manos."
    ],
    answer: 1,
    rule: "Inferencia = conclusión necesaria que no se copia literalmente pero se sustenta en las premisas.",
    explanation: "El texto señala que el lavado de manos funcionó (bajó la mortalidad), pero fue rechazado por carecer de la teoría germinal; por ende, se deduce que la ausencia de teoría puede retardar innovaciones efectivas.",
    distractors: "A contradice el contraste médico/partera. C introduce un anacronismo (el microscopio electrónico es del s. XX). D restringe indebidamente el efecto. E invierte la relación causal."
  },
  {
    id: "hab-03",
    block: "Habilidades",
    course: "Habilidad Verbal",
    topic: "Incompatibilidad textual",
    question: "Lee el texto:\n«La resistencia bacteriana a los antibióticos es un fenómeno evolutivo acelerado por el uso indebido de estos fármacos. Cuando un paciente abandona el tratamiento antes de tiempo o se automedica para infecciones virales, no se elimina al virus pero se ejerce presión selectiva sobre la microbiota, permitiendo que las bacterias portadoras de genes de resistencia sobrevivan y se multipliquen.»\n\nResulta INCOMPATIBLE con el texto afirmar que:",
    options: [
      "La automedicación frente a resfriados virales favorece la supervivencia de bacterias resistentes.",
      "Completar un tratamiento antibiótico prescrito busca evitar la selección de cepas resistentes.",
      "Los antibióticos son altamente eficaces para erradicar directamente infecciones causadas por virus.",
      "La resistencia bacteriana tiene una base de selección evolutiva.",
      "La microbiota del paciente puede verse afectada por el uso inadecuado de antibióticos."
    ],
    answer: 2,
    rule: "Incompatibilidad por contradicción directa con una afirmación explícita del pasaje.",
    explanation: "El texto afirma textualmente que al usar antibióticos para infecciones virales «no se elimina al virus». Por tanto, decir que los antibióticos erradican virus es directamente incompatible.",
    distractors: "A, B, D y E son compatibles (concuerdan con las premisas evolutivas y clínicas del texto)."
  },
  {
    id: "hab-04",
    block: "Habilidades",
    course: "Habilidad Verbal",
    topic: "Extrapolación textual",
    question: "Lee el texto:\n«El aprendizaje espaciado consiste en distribuir el estudio de un mismo contenido en varias sesiones separadas por intervalos crecientes, en lugar de concentrarlo en una sola maratón nocturna. Estudios neurocognitivos confirman que el olvido parcial entre sesiones obliga al cerebro a reconstruir la huella mnémica durante el repaso, fortaleciendo las sinapsis y la memoria a largo plazo.»\n\nSi un estudiante universitario decidiera estudiar todo el temario de Biología únicamente la madrugada previa al examen, entonces:",
    options: [
      "Activaría al máximo la consolidación sináptica de largo plazo.",
      "Tendría una retención más frágil a mediano plazo al omitir la recuperación tras el olvido parcial.",
      "Reemplazaría el aprendizaje significativo por aprendizaje motor.",
      "Aprobaría necesariamente con la nota máxima en el área de salud.",
      "El cerebro dejaría de formar cualquier tipo de recuerdo temporal."
    ],
    answer: 1,
    rule: "Extrapolación por negación: al negar la causa (intervalos espaciados), se revierte el efecto (memoria sólida a largo plazo).",
    explanation: "El mecanismo que explica la retención duradera es la reconstrucción de la huella mnémica entre sesiones. Estudiar todo de corrido elimina esos intervalos, generando una retención más débil.",
    distractors: "A afirma exactamente lo contrario. C mezcla conceptos ajenos (motor). D es una extrapolación injustificada. E exagera con un absoluto («cualquier tipo»)."
  },
  {
    id: "hab-05",
    block: "Habilidades",
    course: "Habilidad Verbal",
    topic: "Inglés básico de lectura",
    question: "Read the passage:\n«Sleep deprivation affects more than mood. During deep sleep, the brain clears metabolic waste products and consolidates newly acquired information. Consequently, medical students who sleep fewer than five hours before an exam often experience impaired attention and slower recall, even if they studied for many hours.»\n\nAccording to the passage, the word «impaired» is closest in meaning to:",
    options: [
      "enhanced",
      "weakened",
      "permanent",
      "immediate",
      "measured"
    ],
    answer: 1,
    rule: "Sentido contextual en inglés: usa conectores de consecuencia («Consequently») y contraste («even if»).",
    explanation: "La falta de sueño impide limpiar desechos y consolidar información; por eso, la atención se ve deteriorada o debilitada («weakened»), incluso tras haber estudiado muchas horas.",
    distractors: "«enhanced» (mejorada) es antónimo; «permanent», «immediate» y «measured» no reflejan el deterioro cognitivo descrito."
  },
  {
    id: "hab-06",
    block: "Habilidades",
    course: "Habilidad Verbal",
    topic: "Inglés básico de lectura",
    question: "Read the passage:\n«Unlike vaccines, which train the immune system to build long-term memory, antivenoms provide ready-made antibodies that neutralize snake toxins rapidly. Although antivenoms save lives in emergencies, they do not confer lasting immunity against future bites.»\n\nWhich statement is FALSE according to the passage?",
    options: [
      "Antivenoms contain ready-made antibodies.",
      "Vaccines help the immune system generate long-term memory.",
      "Antivenoms provide lifelong protection against future snakebites.",
      "Antivenoms are useful for emergency neutralization of toxins.",
      "Vaccines and antivenoms work through different mechanisms."
    ],
    answer: 2,
    rule: "En preguntas «FALSE / NOT TRUE», ubica el contraste directo («Unlike», «Although»).",
    explanation: "El texto dice explícitamente que los antivenenos «do not confer lasting immunity against future bites». Afirmar que brindan protección de por vida es falso.",
    distractors: "A, B, D y E reproducen fielmente ideas verdaderas del texto."
  },
  {
    id: "hab-07",
    block: "Habilidades",
    course: "Habilidad Verbal",
    topic: "Texto mixto",
    question: "Un informe sanitario presenta un texto y un cuadro:\n• Texto: «El dengue clásico suele resolverse con hidratación y vigilancia, pero los signos de alarma (dolor abdominal intenso, vómitos persistentes, sangrado de mucosas) exigen atención hospitalaria inmediata.»\n• Cuadro de casos por mes: Enero (120), Febrero (280), Marzo (460), Abril (310).\n\n¿Qué afirmación integra correctamente ambos elementos?",
    options: [
      "En marzo hubo menos casos que en enero, por lo que disminuyeron las hospitalizaciones.",
      "Durante el pico de 460 casos en marzo, el sistema de salud debió priorizar la detección temprana de signos de alarma para derivación inmediata.",
      "El cuadro demuestra que el 100 % de los 460 casos de marzo fueron hemorrágicos.",
      "La hidratación solo se aplica en el mes de abril.",
      "El dengue desapareció totalmente después de febrero."
    ],
    answer: 1,
    rule: "Texto mixto: la mejor respuesta articula un dato exacto del cuadro con la recomendación del texto escrito.",
    explanation: "Marzo concentra el máximo número de casos (460); combinar ese pico con la pauta clínica del texto explica la necesidad de vigilar signos de alarma en ese mes.",
    distractors: "A y E son falsas frente al cuadro. C inventa un porcentaje (100 %) no dado. D inventa una restricción temporal ausente en el texto."
  },
  {
    id: "hab-08",
    block: "Habilidades",
    course: "Habilidad Lógico-Matemática",
    topic: "Verdades y mentiras",
    question: "Cuatro postulantes conversan sobre quién rompió una probeta en el laboratorio. Se sabe que solo uno la rompió y que solo uno de ellos dice la verdad:\n• Ana: «Fue Beto.»\n• Beto: «Fue Carlos.»\n• Carlos: «Beto miente.»\n• Diego: «Yo no fui.»\n\n¿Quién rompió la probeta?",
    options: [
      "Ana",
      "Beto",
      "Carlos",
      "Diego",
      "No se puede determinar"
    ],
    answer: 3,
    rule: "Principio de contradicción: dos enunciados contradictorios contienen exactamente 1V y 1F.",
    explanation: "Beto («Fue Carlos») y Carlos («Beto miente») se contradicen, por lo que entre ellos está la única verdad. En consecuencia, Ana y Diego mienten. Como Diego miente al decir «Yo no fui», se concluye que Diego rompió la probeta. (Verificación: Ana=F, Beto=F, Carlos=V, Diego=F).",
    distractors: "Si hubiera sido Ana, Beto o Carlos, las afirmaciones de Diego y de los demás generarían más de una verdad."
  },
  {
    id: "hab-09",
    block: "Habilidades",
    course: "Habilidad Lógico-Matemática",
    topic: "Relojes y cronometría",
    question: "¿Qué ángulo menor forman las manecillas del horario y del minutero de un reloj analógico exactamente a las 4:20?",
    options: [
      "0°",
      "5°",
      "10°",
      "15°",
      "20°"
    ],
    answer: 2,
    rule: "θ = |(11/2)·M − 30·H| (si θ > 180°, se toma 360° − θ).",
    explanation: "Reemplazando H = 4 y M = 20: θ = |(11/2)(20) − 30(4)| = |110 − 120| = 10°.",
    distractors: "Quien marca 0° olvida que el horario también avanza 0.5° por cada minuto (en 20 min avanza 10° respecto al 4)."
  },
  {
    id: "hab-10",
    block: "Habilidades",
    course: "Habilidad Lógico-Matemática",
    topic: "Pesadas y trasvases",
    question: "Se tienen 27 esferas metálicas de idéntico tamaño y apariencia. Se sabe que 26 tienen el mismo peso y 1 es ligeramente más pesada. Si se dispone de una balanza de dos platillos sin pesas, ¿cuál es el mínimo número de pesadas para identificar con seguridad la esfera más pesada?",
    options: [
      "2",
      "3",
      "4",
      "5",
      "6"
    ],
    answer: 1,
    rule: "Balanza de 2 platillos (1 distinta de peso conocido): N ≤ 3^k.",
    explanation: "Como 27 = 3³, dividimos en tres grupos de 9 (1.ª pesada deja 9 sospechosas), luego en tres grupos de 3 (2.ª pesada deja 3) y finalmente 1 vs. 1 (3.ª pesada identifica la más pesada). Mínimo: 3 pesadas.",
    distractors: "Quien divide en dos mitades (potencias de 2) obtiene 4 o 5 pesadas, pero no aprovecha el tercer estado de la balanza (equilibrio)."
  },
  {
    id: "hab-11",
    block: "Habilidades",
    course: "Habilidad Lógico-Matemática",
    topic: "Poleas y engranajes",
    question: "Cuatro engranajes A, B, C y D tienen 12, 18, 24 y 16 dientes respectivamente. A engrana con B; B es concéntrico con C (mismo eje); y C engrana con D. Si A da 60 vueltas en sentido horario, ¿cuántas vueltas y en qué sentido da D?",
    options: [
      "40 vueltas, antihorario",
      "45 vueltas, horario",
      "60 vueltas, horario",
      "60 vueltas, antihorario",
      "80 vueltas, horario"
    ],
    answer: 2,
    rule: "Engranadas: D₁·V₁ = D₂·V₂ (sentido opuesto). Concéntricas: V₁ = V₂ (mismo sentido).",
    explanation: "1) A→B: V_B = (12×60)/18 = 40 vueltas (antihorario). 2) B y C concéntricos: V_C = 40 vueltas (antihorario). 3) C→D: V_D = (24×40)/16 = 60 vueltas (horario).",
    distractors: "D es error de sentido (olvidar que C→D invierte el giro antihorario a horario). A confunde el número de vueltas de B/C con el de D."
  },
  {
    id: "hab-12",
    block: "Habilidades",
    course: "Habilidad Lógico-Matemática",
    topic: "Cortes y estacas",
    question: "Se colocan postes de alumbrado a ambos lados de una avenida recta de 240 m de longitud, separados cada 15 m entre sí y empezando desde el inicio hasta el final. ¿Cuántos postes se necesitan en total?",
    options: [
      "16",
      "17",
      "32",
      "34",
      "36"
    ],
    answer: 3,
    rule: "Línea abierta: N.° estacas por lado = (L / d) + 1.",
    explanation: "Por cada lado de la avenida: (240 / 15) + 1 = 16 + 1 = 17 postes. Como se colocan en ambos lados: 17 × 2 = 34 postes.",
    distractors: "17 es solo un lado. 32 omite sumar +1 por cada extremo inicial."
  },
  {
    id: "hab-13",
    block: "Habilidades",
    course: "Habilidad Lógico-Matemática",
    topic: "Puntos cardinales",
    question: "Una ambulancia sale de un hospital y recorre 10 km al norte, luego 15 km al este, después 2 km al sur y finalmente 9 km al oeste para atender una emergencia. ¿A qué distancia en línea recta del hospital se encuentra?",
    options: [
      "6 km",
      "8 km",
      "10 km",
      "12 km",
      "14 km"
    ],
    answer: 2,
    rule: "Suma componentes Δx (E−O) y Δy (N−S); luego d = √(Δx² + Δy²).",
    explanation: "Eje horizontal: Δx = 15 − 9 = 6 km (este). Eje vertical: Δy = 10 − 2 = 8 km (norte). Distancia: d = √(6² + 8²) = √100 = 10 km.",
    distractors: "6 y 8 son solo los catetos parciales; 14 suma erróneamente ambos catetos en vez de aplicar Pitágoras."
  },
  {
    id: "hab-14",
    block: "Habilidades",
    course: "Habilidad Lógico-Matemática",
    topic: "Recorridos eulerianos",
    question: "Un grafo conexo de calles que desea recorrer un repartidor en el menor trayecto posible tiene exactamente 6 vértices de grado impar y 4 vértices de grado par. ¿Cuál es el mínimo número de tramos (aristas entre vértices impares) que debe repetir para recorrer toda la red sin levantar el lápiz?",
    options: [
      "0",
      "1",
      "2",
      "3",
      "4"
    ],
    answer: 2,
    rule: "Mínimo de trazos repetidos = (I − 2) / 2, donde I es la cantidad de vértices impares (I > 2).",
    explanation: "Como hay I = 6 vértices impares, necesitamos dejar solo 2 impares (inicio y fin). Por tanto, repetimos (6 − 2) / 2 = 2 caminos que conecten dos pares de vértices impares.",
    distractors: "3 sería si se quisiera volver obligatoriamente al mismo punto de partida (0 impares). 0 solo vale si I ≤ 2."
  },
  {
    id: "hab-15",
    block: "Habilidades",
    course: "Habilidad Lógico-Matemática",
    topic: "Cortes, estacas y pastillas",
    question: "Un médico indica a un paciente tomar 2 pastillas de un medicamento cada 6 horas durante 48 horas exactas (empezando al instante t = 0 y terminando al cumplirse las 48 horas). ¿Cuántas pastillas tomará en total?",
    options: [
      "14",
      "16",
      "18",
      "20",
      "24"
    ],
    answer: 2,
    rule: "N.° de tomas = (Tiempo total / intervalo) + 1; luego multiplicar por pastillas por toma.",
    explanation: "Cantidad de tomas = (48 / 6) + 1 = 9 tomas. Como toma 2 pastillas en cada toma: 9 × 2 = 18 pastillas.",
    distractors: "16 olvida la toma inicial (t = 0). 20 cuenta una toma extra."
  },
  {
    id: "hab-16",
    block: "Habilidades",
    course: "Actitudinal",
    topic: "Bioética y ciudadanía",
    question: "Durante una guardia hospitalaria, un interno nota que un compañero olvidó registrar una dosis de medicamento en la historia clínica, lo que podría generar una doble administración peligrosa. ¿Cuál es la actuación más ética?",
    options: [
      "Guardar silencio para evitar que sancionen a su compañero.",
      "Publicar el error en redes sociales para advertir a otros hospitales.",
      "Informar de inmediato al médico jefe y corregir el registro de forma transparente priorizando la seguridad del paciente.",
      "Inventar un horario distinto en la historia para cubrir el vacío.",
      "Esperar al cambio de turno del día siguiente sin avisar."
    ],
    answer: 2,
    rule: "Principios bioéticos: No maleficencia, beneficencia y transparencia profesional.",
    explanation: "En salud, la seguridad del paciente prevalece sobre cualquier encubrimiento. Notificar de inmediato y corregir el registro con trazabilidad previene un evento adverso grave.",
    distractors: "A y D comprometen la integridad clínica (falsa documentación/omisión). B viola la confidencialidad y el conducto regular. E expone al paciente a daño innecesario."
  }
];
