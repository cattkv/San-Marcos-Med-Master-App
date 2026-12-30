// Catálogo de temas de alta rentabilidad - Prospecto UNMSM Área A (Ciencias de la Salud)
// Total: 111 temas reales con minirresúmenes integrados (fórmulas, mnemotecnias y datos fijos DECO)
window.UNMSM_TOPICS = [
  // ===================== BLOQUE 1: HABILIDADES (14) =====================
  {
    id: "hv-idea-principal",
    block: "Habilidades",
    course: "Habilidad Verbal",
    title: "Jerarquía textual: tema, idea principal e intención",
    priority: "Muy alta",
    summary: "• Tema: frase nominal sin verbo conjugado que responde a «¿de qué trata el texto?».\n• Idea principal: oración completa (con verbo) que sintetiza lo más importante; puede ser explícita o implícita.\n• Clasificación por ubicación: analizante (inicio), sintetizante (final), encuadrado (inicio y final), centrado (medio).\n• Clave DECO: el mejor resumen incluye el tema central + la afirmación rectora sin detalles secundarios ni opiniones ajenas."
  },
  {
    id: "hv-inferencia",
    block: "Habilidades",
    course: "Habilidad Verbal",
    title: "Inferencia textual (deducción e inducción)",
    priority: "Muy alta",
    summary: "• Inferir NO es repetir literalmente ni suponer sin sustento: es obtener una conclusión necesaria a partir de las premisas del texto.\n• Fórmulas frecuentes: «se desprende», «se deduce», «se colige», «se infiere».\n• Cuidado con las trampas: afirmaciones literales (son compatibles, no inferencias) o exageraciones («siempre», «nunca», «todos»).\n• Regla de oro: si niegas tu alternativa y se genera contradicción con el texto, probablemente es la inferencia correcta."
  },
  {
    id: "hv-incompatibilidad",
    block: "Habilidades",
    course: "Habilidad Verbal",
    title: "Compatibilidad e incompatibilidad textual",
    priority: "Muy alta",
    summary: "• Compatible: concuerda literalmente o por paráfrasis con el texto (siempre es verdadero respecto al pasaje).\n• Incompatible: contradice o tergiversa una idea explícita o implícita del texto (no es simplemente «no mencionado»).\n• Tipos de incompatibilidad: por negación directa, por tergiversación de relación causal o por cambio de cuantificador (algunos → todos).\n• Clave DECO: identifica primero el foco exacto de cada alternativa y contrástalo con la oración del texto."
  },
  {
    id: "hv-mixto-ingles",
    block: "Habilidades",
    course: "Habilidad Verbal",
    title: "Texto mixto (infografías) e inglés básico de lectura",
    priority: "Muy alta",
    summary: "• En textos discontinuos/mixtos: lee título, ejes, unidades y leyendas ANTES de revisar las alternativas.\n• Contrasta si la pregunta pide un dato del texto escrito, de la gráfica o una integración de ambos.\n• En inglés DECO (2 textos cortos/5 preguntas): busca cognados, conectores (however, therefore, although, because) y referentes (it, they, which).\n• Preguntas fijas en inglés: «mainly about» (tema), «best synonym/means» (sentido contextual), «false/not true» (incompatible)."
  },
  {
    id: "hv-extrapolacion",
    block: "Habilidades",
    course: "Habilidad Verbal",
    title: "Extrapolación textual (condicional y referencial)",
    priority: "Alta",
    summary: "• Plantea un supuesto hipotético («Si... entonces...») para proyectar qué ocurriría según la lógica del autor.\n• Extrapolación por negación: si se invierte una causa principal del texto, se invierte su efecto.\n• Extrapolación referencial: aplica la tesis del texto a un nuevo caso, país o época.\n• Regla clave: nunca contradigas el mecanismo causal que el autor defiende; proyecta con coherencia."
  },
  {
    id: "hlm-deduccion",
    block: "Habilidades",
    course: "Habilidad Lógico-Matemática",
    title: "Deducción lógica y orden de información",
    priority: "Muy alta",
    summary: "• Tipos: orden lineal (mayor/menor, pisos), circular (mesa redonda: derecha/izquierda miran al centro) y cuadros de decisiones.\n• En cuadros de doble entrada: marca con (✓) lo único confirmado y tacha (✗) automáticamente toda su fila y columna.\n• En arreglos circulares con N personas pares: el asiento opuesto está a N/2 lugares de distancia.\n• Comienza siempre por el dato más restrictivo o negativo absoluto antes de usar hipótesis."
  },
  {
    id: "hlm-verdades-mentiras",
    block: "Habilidades",
    course: "Habilidad Lógico-Matemática",
    title: "Verdades y mentiras (principio de contradicción)",
    priority: "Muy alta",
    summary: "• Paso 1: busca dos proposiciones CONTRADICTORIAS (p y ¬p); allí hay exactamente 1 verdad (V) y 1 mentira (F).\n• Paso 2: por equivalencia, dos proposiciones que dicen lo mismo tienen el mismo valor de verdad (ambas V o ambas F).\n• Paso 3: usa el dato total de V o F para deducir el resto y verifica al final que NO haya contradicciones.\n• Mnemotecnia: «Contradicción = 1V + 1F; Equivalencia = iguales»."
  },
  {
    id: "hlm-pesadas-trasvases",
    block: "Habilidades",
    course: "Habilidad Lógico-Matemática",
    title: "Pesadas (balanzas) y trasvases de líquidos",
    priority: "Alta",
    summary: "• Balanza de 2 platillos con 1 bola distinta de peso conocido (más pesada o ligera): mínimo de pesadas k tal que N ≤ 3^k (ej.: 9 bolas → 2 pesadas; 27 → 3).\n• En pesas y balanza: puedes colocar pesas en AMBOS platillos para restar pesos (sistema ternario: 1, 3, 9, 27...).\n• En trasvases sin marcas: cada operación debe llenar o vaciar un recipiente; busca el MCD de las capacidades para ver qué volúmenes son alcanzables.\n• Si solo quieres obtener un volumen V, verifica el estado (A, B, C) con suma constante."
  },
  {
    id: "hlm-relojes",
    block: "Habilidades",
    course: "Habilidad Lógico-Matemática",
    title: "Relojes, ángulos de manecillas y cronometría",
    priority: "Muy alta",
    summary: "• Ángulo entre horario (H) y minutero (M): θ = |(11/2)·M − 30·H| (si sale > 180°, resta de 360°).\n• Velocidades: minutero avanza 6°/min y horario 0.5°/min (relación 12:1 en divisiones).\n• Adelantos/atrasos: un reloj vuelve a marcar la hora correcta cuando acumula 12 horas (720 min) de desfase.\n• Campanadas: si da n campanadas en t segundos, existen (n − 1) intervalos → t = (n − 1)·i."
  },
  {
    id: "hlm-puntos-cardinales",
    block: "Habilidades",
    course: "Habilidad Lógico-Matemática",
    title: "Puntos cardinales y trayectorias con vectores",
    priority: "Alta",
    summary: "• Ejes: N (+y), S (−y), E (+x), O (−x). Direcciones intermedias (NE, NO, SE, SO) forman 45°.\n• N30°E significa: parte del Norte y gira 30° hacia el Este.\n• Descompón cada tramo en componentes (x, y) y suma; al final usa Pitágoras d = √(Δx² + Δy²).\n• Revisa bien si pide la distancia al punto de partida o el recorrido total sumado."
  },
  {
    id: "hlm-cortes-estacas",
    block: "Habilidades",
    course: "Habilidad Lógico-Matemática",
    title: "Cortes, estacas, pastillas y seccionamiento",
    priority: "Alta",
    summary: "• Línea abierta (longitud L, espaciado d): N.° estacas = (L/d) + 1; N.° cortes = (L/d) − 1.\n• Línea cerrada (aro, perímetro P): N.° estacas = N.° cortes = P/d.\n• Pastillas: N.° pastillas = (Tiempo total / intervalo) + 1 (por dosis si toma k pastillas juntas).\n• Cortes en figuras 2D/3D (guillotina o alambre): si puedes apilar o doblar, cuenta el mínimo de cortes rectos."
  },
  {
    id: "hlm-eulerianos",
    block: "Habilidades",
    course: "Habilidad Lógico-Matemática",
    title: "Recorridos eulerianos y trazos mínimos",
    priority: "Alta",
    summary: "• Grado de un vértice: cantidad de aristas que llegan a él (Par o Impar).\n• Sin repetir trazos: es posible si hay 0 vértices impares (inicia y termina en el mismo) o 2 impares (inicia en uno y termina en el otro).\n• Si hay I vértices impares (I > 2, siempre par): mínimo de trazos repetidos = (I − 2) / 2.\n• Recorrido mínimo = longitud total de aristas + suma mínima de caminos entre (I − 2)/2 parejas de impares."
  },
  {
    id: "hlm-poleas-engranajes",
    block: "Habilidades",
    course: "Habilidad Lógico-Matemática",
    title: "Poleas, engranajes, ruedas y transmisión",
    priority: "Alta",
    summary: "• Engranadas o unidas por faja: misma longitud recorrida → (#dientes₁)(#vueltas₁) = (#dientes₂)(#vueltas₂) o r₁·v₁ = r₂·v₂.\n• En contacto directo: giran en sentidos OPUESTOS; unidas por faja abierta: MISMO sentido; faja cruzada: OPUESTOS.\n• Concéntricas (mismo eje): MISMO sentido e IGUAL número de vueltas (v₁ = v₂).\n• Rueda rodando sin resbalar: #vueltas = distancia del centro / (2πr)."
  },
  {
    id: "act-etica",
    block: "Habilidades",
    course: "Actitudinal",
    title: "Habilidad actitudinal: ética, empatía y toma de decisiones",
    priority: "Media",
    summary: "• Evalúa conducta ciudadana, integridad académica, empatía, trabajo en equipo y respeto por los derechos humanos.\n• En dilemas médicos o universitarios: prioriza la beneficencia, la justicia, el diálogo asertivo y el cumplimiento de normas.\n• Evita respuestas extremas, punitivas sin diálogo, egoístas o que encubran faltas éticas.\n• Mnemotecnia de bioética: Autonomía, Beneficencia, No maleficencia y Justicia."
  },

  // ===================== BLOQUE 2: CIENCIAS NATURALES (36) =====================
  // Biología (14)
  {
    id: "bio-citologia",
    block: "Ciencias Naturales",
    course: "Biología",
    title: "Citología: organelas, membrana y transporte celular",
    priority: "Muy alta",
    summary: "• Modelo mosaico fluido (Singer-Nicholson): bicapa fosfolipídica anfipática + proteínas + colesterol (fluidez en animales).\n• Transporte pasivo (sin ATP, a favor de gradiente): difusión simple (O₂, CO₂), facilitada (canales/permeasas) y ósmosis.\n• Transporte activo (con ATP, en contra): bomba Na⁺/K⁺ (saca 3 Na⁺, mete 2 K⁺) y endocitosis/exocitosis.\n• Organelas fijas: mitocondria (ATP, doble membrana, ADN circular), lisosoma (digestión ácida), Golgi (secreción/glucoxilación), RER (proteínas de exportación), REL (lípidos/detoxificación)."
  },
  {
    id: "bio-biomoleculas",
    block: "Ciencias Naturales",
    course: "Biología",
    title: "Biomoléculas inorgánicas y orgánicas",
    priority: "Muy alta",
    summary: "• Agua: dipolar, enlaces puente de hidrógeno, alto calor específico (termorregulación) y solvente universal.\n• Glúcidos (enlace glucosídico): maltosa (Glu+Glu), sacarosa (Glu+Fru), lactosa (Glu+Gal); reserva: almidón/glucógeno; estructural: celulosa/quitina.\n• Lípidos (enlace éster): triglicéridos (reserva), fosfolípidos (membrana), esteroides (colesterol, hormonas sexuales).\n• Proteínas (enlace peptídico): enzimas (bajan energía de activación). Ácidos nucleicos (fosfodiéster): ADN (A-T, C-G, desoxirribosa) y ARN (A-U, C-G, ribosa)."
  },
  {
    id: "bio-metabolismo",
    block: "Ciencias Naturales",
    course: "Biología",
    title: "Metabolismo: fotosíntesis y respiración celular",
    priority: "Muy alta",
    summary: "• Fotosíntesis (cloroplasto): Fase luminosa en tilacoides (fotólisis del agua → libera O₂, produce ATP y NADPH); Fase oscura/Ciclo de Calvin en estroma (fija CO₂ por enzima RuBisCO → glucosa).\n• Respiración aeróbica: Glucólisis (citosol, 2 ATP, 2 piruvato) → Krebs (matriz mitocondrial, CO₂, NADH/FADH₂) → Cadena respiratoria/fosforilación oxidativa (cresta mitocondrial, O₂ aceptor final → H₂O).\n• Balance neto total: ~30-32 ATP (en textos pre clásicos suelen usar 36 o 38 ATP según lanzadera).\n• Fermentación (sin O₂): láctica (músculo, lactato) y alcohólica (levaduras, etanol + CO₂), ambas rinden 2 ATP."
  },
  {
    id: "bio-dogma",
    block: "Ciencias Naturales",
    course: "Biología",
    title: "Dogma central: replicación, transcripción y traducción",
    priority: "Muy alta",
    summary: "• Replicación (semiconservativa, bidireccional, núcleo en fase S): helicasa (abre), topoisomerasa (tensión), primasa (cebador ARN), ADN pol III (sintetiza 5'→3'), ligasa (une fragmentos de Okazaki).\n• Transcripción (ADN → ARNm, sentido 5'→3'): ARN polimerasa II; en eucariotas hay corte y empalme (splicing: se quitan intrones y quedan exones).\n• Traducción (ARNm → proteína, ribosomas): codón de inicio AUG (Metionina); codones STOP: UAA, UAG, UGA.\n• Código genético: universal, degenerado (varios codones por aminoácido) y no solapado."
  },
  {
    id: "bio-ciclo-celular",
    block: "Ciencias Naturales",
    course: "Biología",
    title: "Ciclo celular: mitosis y meiosis",
    priority: "Muy alta",
    summary: "• Interfase: G₁ (crecimiento), S (duplicación de ADN y centrosoma), G₂ (preparación). G₀: células sin división (neuronas).\n• Mitosis (células somáticas, 2n → 2 células 2n idénticas): Profase, Metafase (placa ecuatorial), Anafase (separan cromátidas hermanas), Telofase.\n• Meiosis (germinales, 2n → 4 células n distintas): en Profase I (Paquiteno) ocurre crossing-over (recombinación genética) gracias al complejo sinaptonémico.\n• Anafase I separa cromosomas homólogos; Anafase II separa cromátidas hermanas. Mnemotecnia de Profase I: «Le Ci Pa Di Di» (Leptoteno, Cigoteno, Paquiteno, Diploteno, Diacinesis)."
  },
  {
    id: "bio-genetica-mendel",
    block: "Ciencias Naturales",
    course: "Biología",
    title: "Genética mendeliana (1.ª y 2.ª ley)",
    priority: "Muy alta",
    summary: "• 1.ª Ley (Uniformidad/Segregación): monohíbrido Aa × Aa → genotipo 1:2:1 (AA, Aa, aa) y fenotipo 3:1.\n• 2.ª Ley (Distribución independiente): dihíbrido AaBb × AaBb → proporción fenotípica 9:3:3:1 (si los genes están en cromosomas distintos).\n• Cruce de prueba: individuo de fenotipo dominante (?_) × homocigoto recesivo (aa) para descubrir si es puro o heterocigoto.\n• Gametos diferentes de un individuo = 2^n, donde n es el número de loci heterocigotos."
  },
  {
    id: "bio-genetica-no-mendel",
    block: "Ciencias Naturales",
    course: "Biología",
    title: "Genética no mendeliana y ligada al sexo",
    priority: "Muy alta",
    summary: "• Dominancia incompleta: fenotipo intermedio (ej. flor roja × blanca = rosada; F2 → 1:2:1). Codominancia: se expresan ambos alelos (grupo AB).\n• Alelos múltiples ABO: I^A, I^B (codominantes) > i (recesivo). O (ii) donador universal de glóbulos rojos; AB receptor universal.\n• Herencia ligada al X recesiva: daltonismo y hemofilia; más frecuente en varones (hemizigotos X^a Y). Padre sano nunca tiene hijas enfermas.\n• Herencia holándrica (ligada al Y): solo se transmite de padre a todos sus hijos varones."
  },
  {
    id: "bio-digestivo-respiratorio",
    block: "Ciencias Naturales",
    course: "Biología",
    title: "Sistemas digestivo y respiratorio humano",
    priority: "Alta",
    summary: "• Digestivo: boca (amilasa salival), estómago (células parietales: HCl y factor intrínseco; principales: pepsinógeno), duodeno (jugo pancreático + bilis emulsifica grasas), yeyuno-íleon (absorción en vellosidades).\n• Hormonas GI: gastrina (estimula HCl), secretina (bicarbonato pancreático), colecistoquinina/CCK (contrae vesícula biliar).\n• Respiratorio: intercambio gaseoso (hematosis) en alvéolos (neumocitos I); neumocitos II producen sustancia surfactante (evita colapso alveolar).\n• Transporte de CO₂: ~70% como ión bicarbonato (HCO₃⁻), ~23% carbaminohemoglobina, ~7% disuelto en plasma."
  },
  {
    id: "bio-circulatorio-excretor",
    block: "Ciencias Naturales",
    course: "Biología",
    title: "Sistemas circulatorio y excretor humano",
    priority: "Muy alta",
    summary: "• Corazón: 4 cavidades. Válvula tricúspide (AD-VD), bicúspide/mitral (AI-VI), sigmoideas (aórtica y pulmonar). Nodo sinoauricular = marcapasos natural.\n• Ruidos cardíacos: 1.º «LUB» (cierre válvulas AV en sístole); 2.º «DUB» (cierre válvulas sigmoideas en diástole). Arterias llevan sangre que sale del corazón.\n• Nefrón (unidad renal): 1) Filtración glomerular (cápsula de Bowman), 2) Reabsorción tubular (principalmente en TCP: glucosa 100%, agua, Na⁺), 3) Secreción tubular.\n• Regulación: ADH (retiene agua en túbulo colector), Aldosterona (retiene Na⁺ y excreta K⁺)."
  },
  {
    id: "bio-nervioso-endocrino",
    block: "Ciencias Naturales",
    course: "Biología",
    title: "Sistemas nervioso y endocrino",
    priority: "Muy alta",
    summary: "• Neurona: potencial de reposo (−70 mV); despolarización (entra Na⁺), repolarización (sale K⁺). Mielina: células de Schwann (SNP) y oligodendrocitos (SNC).\n• SNC: corteza (funciones superiores), cerebelo (equilibrio y postura), tronco encefálico (bulbo: centro respiratorio y cardíaco), hipotálamo (homeostasis, hambre, sed).\n• SNA: simpático (alerta: noradrenalina, midriasis, taquicardia) vs. parasimpático (reposo: acetilcolina, miosis, digestión).\n• Endocrino clave: Adenohipófisis (TSH, ACTH, LH, FSH, GH, PRL); Neurohipófisis (almacena ADH y oxitocina); Páncreas (insulina β baja glucosa, glucagón α la sube)."
  },
  {
    id: "bio-inmunidad",
    block: "Ciencias Naturales",
    course: "Biología",
    title: "Sistema inmunológico y tipos de inmunidad",
    priority: "Alta",
    summary: "• Inmunidad innata (inespecífica, sin memoria): piel/mucosas, fiebre, macrófagos, neutrófilos, células NK y sistema del complemento.\n• Inmunidad adaptativa (específica, con memoria): humoral (linfocitos B → células plasmáticas → anticuerpos/Ig) y celular (linfocitos T citotóxicos CD8+ y cooperadores CD4+).\n• Tipos de Ig: IgG (cruza placenta, respuesta secundaria), IgM (infección aguda), IgA (mucosas/leche), IgE (alergias y parásitos).\n• Activa artificial = vacuna (genera memoria); pasiva artificial = suero con anticuerpos listos (inmediata, sin memoria)."
  },
  {
    id: "bio-microbiologia",
    block: "Ciencias Naturales",
    course: "Biología",
    title: "Microbiología: virus, bacterias y protozoarios",
    priority: "Alta",
    summary: "• Virus: acelulares, parásitos intracelulares obligados; ADN o ARN (nunca ambos) + cápside proteica (+ envoltura lipídica en VIH, gripe). Ciclo lítico vs. lisogénico.\n• Bacterias (Reino Monera, procariotas): pared de peptidoglucano (mureína). Gram+ (capa gruesa, violeta) vs. Gram− (capa fina + membrana externa con LPS, rosada).\n• Reproducción bacteriana: fisión binaria (asexual). Variabilidad: transformación, transducción (por fagos) y conjugación (pili sexual/plásmido).\n• Enfermedades fijas: TBC (Mycobacterium tuberculosis), sífilis (Treponema), cólera (Vibrio), malaria (Plasmodium, vector Anopheles), Chagas (Trypanosoma cruzi, vector chirimacha)."
  },
  {
    id: "bio-evolucion",
    block: "Ciencias Naturales",
    course: "Biología",
    title: "Teorías evolutivas y evidencias de la evolución",
    priority: "Alta",
    summary: "• Lamarck: uso y desuso + herencia de caracteres adquiridos (rechazada). Darwin-Wallace: variabilidad + sobrepoblación + selección natural.\n• Teoría sintética (Neodarwinismo): une selección natural + genética de poblaciones (mutaciones, deriva génica, flujo génico).\n• Órganos homólogos: igual origen embrionario, distinta función (evolución divergente: brazo humano y ala de murciélago).\n• Órganos análogos: distinto origen, igual función (evolución convergente: ala de ave y ala de insecto). Vestigiales: apéndice, coxis."
  },
  {
    id: "bio-ecologia",
    block: "Ciencias Naturales",
    course: "Biología",
    title: "Ecología: cadenas tróficas, relaciones y biomas",
    priority: "Alta",
    summary: "• Flujo de energía: unidireccional y abierto. Ley del 10% (diezmo ecológico): solo ~10% de la energía pasa al siguiente nivel trófico.\n• Relaciones interespecíficas: mutualismo (+/+), comensalismo (+/0), amensalismo (−/0), parasitismo y depredación (+/−), competencia (−/−).\n• Sucesión ecológica: primaria (sobre roca desnuda sin suelo) vs. secundaria (tras incendio o tala, ya hay suelo y semillas).\n• Contaminación: eutrofización (exceso de nitratos/fosfatos en lagos → algas → baja O₂), lluvia ácida (SO₂ y NOₓ), efecto invernadero (CO₂, CH₄)."
  },

  // Química (11)
  {
    id: "qui-atomica",
    block: "Ciencias Naturales",
    course: "Química",
    title: "Estructura atómica, isótopos y números cuánticos",
    priority: "Muy alta",
    summary: "• Número atómico Z = p⁺ (define el elemento). Número de masa A = p⁺ + n°. En átomo neutro: p⁺ = e⁻.\n• Isótopos (igual Z), isóbaros (igual A), isótonos (igual n°), isoelectrónicos (igual e⁻).\n• Números cuánticos: n (1,2,3... nivel), l (0=s, 1=p, 2=d, 3=f; subnivel), m_l (−l a +l; orbital), m_s (±1/2; espín).\n• Configuración electrónica (Aufbau): 1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d¹⁰... Ojo con anomalías: Cr (Z=24: [Ar]4s¹3d⁵) y Cu (Z=29: [Ar]4s¹3d¹⁰). Para cationes, se quita primero de la capa más externa (mayor n)."
  },
  {
    id: "qui-tabla-enlaces",
    block: "Ciencias Naturales",
    course: "Química",
    title: "Tabla periódica y enlaces químicos",
    priority: "Muy alta",
    summary: "• Tendencias periódicas: Radio atómico aumenta ↓ y ←. Electronegatividad (EN), energía de ionización y afinidad electrónica aumentan ↑ y → (F = más EN: 4.0).\n• Enlace iónico (metal + no metal, ΔEN ≥ 1.7 típico): transferencia de e⁻, altos puntos de fusión, conducen corriente fundidos o en solución acuosa.\n• Enlace covalente (no metales): compartición de e⁻; polar (ΔEN ≠ 0) vs. apolar (ΔEN = 0); simple (1σ), doble (1σ+1π), triple (1σ+2π).\n• Fuerzas intermoleculares: Puente de hidrógeno (H con F, O o N) > Dipolo-dipolo > Dispersión de London (en apolares)."
  },
  {
    id: "qui-nomenclatura",
    block: "Ciencias Naturales",
    course: "Química",
    title: "Nomenclatura inorgánica (óxidos, ácidos y sales)",
    priority: "Alta",
    summary: "• Óxido básico (metal + O) + H₂O → Hidróxido (OH⁻). Óxido ácido/anhídrido (no metal + O) + H₂O → Oxácido.\n• Hidrácidos: H₂S, HCl, HF en solución acuosa terminan en «-hídrico»; en fase gas son «-uro de hidrógeno».\n• Regla de sales oxisales: ácido «-oso» → sal «-ito»; ácido «-ico» → sal «-ato» (mnemotecnia: «Oso chiquito, pico de pato»).\n• Estados de oxidación fijos: H (+1; −1 en hidruros metálicos), O (−2; −1 en peróxidos), IA (+1), IIA (+2), Al (+3)."
  },
  {
    id: "qui-estequiometria",
    block: "Ciencias Naturales",
    course: "Química",
    title: "Estequiometría, mol y reactivo limitante",
    priority: "Muy alta",
    summary: "• n = m / M = N / (6.022×10²³). A condiciones normales (CN: 1 atm y 0°C = 273 K): 1 mol de cualquier gas ocupa 22.4 L.\n• Paso 1 obligatorio: BALANCEAR la ecuación química antes de relacionar moles o gramos.\n• Reactivo limitante (RL): divide (moles disponibles / coeficiente estequiométrico); el menor cociente es el RL y define cuánto producto se forma.\n• Rendimiento % = (masa real obtenida / masa teórica) × 100. Pureza: solo reacciona la fracción pura de la muestra."
  },
  {
    id: "qui-gases",
    block: "Ciencias Naturales",
    course: "Química",
    title: "Estado gaseoso (gases ideales) y procesos restringidos",
    priority: "Muy alta",
    summary: "• Ecuación universal: P·V = R·T·n. Con P en atm y V en L → R = 0.082; con P en mmHg → R = 62.4. SIEMPRE T en Kelvin (K = °C + 273).\n• Ecuación combinada: (P₁·V₁)/T₁ = (P₂·V₂)/T₂.\n• Leyes: Boyle (T cte: P₁V₁ = P₂V₂), Charles (P cte: V₁/T₁ = V₂/T₂), Gay-Lussac (V cte: P₁/T₁ = P₂/T₂).\n• Densidad del gas: d = (P·M)/(R·T). Presión parcial (Dalton): P_i = X_i · P_total."
  },
  {
    id: "qui-soluciones",
    block: "Ciencias Naturales",
    course: "Química",
    title: "Soluciones: molaridad, normalidad y dilución",
    priority: "Muy alta",
    summary: "• Molaridad: M = n_soluto / V_solución(L) = (10 · %m · d) / M_sto.\n• Normalidad: N = M · θ (θ: n.° de H⁺ en ácidos, OH⁻ en bases, carga total del catión en sales, e⁻ transferidos en redox).\n• Dilución (solo se agrega solvente): C₁·V₁ = C₂·V₂ (también M₁V₁ = M₂V₂).\n• Mezcla de soluciones del mismo soluto: C_f = (C₁V₁ + C₂V₂) / (V₁ + V₂)."
  },
  {
    id: "qui-cinetica-equilibrio",
    block: "Ciencias Naturales",
    course: "Química",
    title: "Cinética química, equilibrio y Le Chatelier",
    priority: "Alta",
    summary: "• Un catalizador aumenta la velocidad porque disminuye la energía de activación (E_a); NO cambia ΔH ni la constante de equilibrio K.\n• Constante Kc = [productos]^coef / [reactantes]^coef (NO se incluyen sólidos ni líquidos puros). Kp = Kc · (R·T)^Δn_gas.\n• Principio de Le Chatelier: si aumentas presión (o bajas V), el equilibrio va hacia donde hay MENOS moles gaseosos.\n• Si aumentas temperatura, favorece el sentido endotérmico (ΔH > 0); si disminuyes T, el exotérmico (ΔH < 0)."
  },
  {
    id: "qui-acidos-bases",
    block: "Ciencias Naturales",
    course: "Química",
    title: "Ácidos, bases, pH y neutralización",
    priority: "Muy alta",
    summary: "• Brønsted-Lowry: ácido dona H⁺, base acepta H⁺. Lewis: ácido acepta par de e⁻, base dona par de e⁻.\n• A 25 °C: Kw = [H⁺][OH⁻] = 10⁻¹⁴. pH = −log[H⁺], pOH = −log[OH⁻], y pH + pOH = 14.\n• Ácidos fuertes comunes: HCl, HBr, HI, HNO₃, H₂SO₄, HClO₄. Bases fuertes: NaOH, KOH, Ca(OH)₂.\n• Neutralización completa: N_ác · V_ác = N_base · V_base (equivalentes iguales)."
  },
  {
    id: "qui-electroquimica",
    block: "Ciencias Naturales",
    course: "Química",
    title: "Electroquímica: celdas galvánicas y electrólisis",
    priority: "Alta",
    summary: "• Mnemotecnia universal: «AN OX — RED CAT» (ÁNodo = OXidación, pérdida de e⁻; CÁTodo = REDacción/REDucción, ganancia de e⁻).\n• Celda galvánica (espontánea, E°celda > 0): ánodo (−), cátodo (+). E°celda = E°red(cátodo) − E°red(ánodo).\n• Electrólisis (no espontánea, fuente externa): ánodo (+), cátodo (−).\n• 1.ª Ley de Faraday: m = (M_eq · I · t) / 96500, donde M_eq = Masa molar / θ, I en amperios y t en segundos."
  },
  {
    id: "qui-organica-1",
    block: "Ciencias Naturales",
    course: "Química",
    title: "Química orgánica I: hibridación e hidrocarburos",
    priority: "Muy alta",
    summary: "• Carbono: tetravalente (4 enlaces). Hibridación: enlace simple = sp³ (109.5°, tetraédrica), doble = sp² (120°, trigonal), triple = sp (180°, lineal).\n• Alcanos (C_n H_{2n+2}): saturados, reacciones de sustitución. Alquenos (C_n H_{2n}) y alquinos (C_n H_{2n−2}): insaturados, reacciones de adición.\n• Benceno (C₆H₆): anillo aromático con 6 e⁻ π deslocalizados (resonancia), reacciona por sustitución electrofílica.\n• Nomenclatura IUPAC: elige la cadena principal más larga con el enlace múltiple/grupo funcional y numera desde el extremo más cercano a ellos."
  },
  {
    id: "qui-organica-2",
    block: "Ciencias Naturales",
    course: "Química",
    title: "Química orgánica II: funciones oxigenadas, nitrogenadas e isomería",
    priority: "Muy alta",
    summary: "• Orden de prioridad de grupos: Ácido carboxílico (−COOH) > Éster (−COO−) > Amida (−CONH₂) > Aldehído (−CHO) > Cetona (−CO−) > Alcohol (−OH) > Amina (−NH₂).\n• Oxidación de alcoholes: 1.° → aldehído → ácido carboxílico; 2.° → cetona; 3.° no se oxida fácilmente.\n• Reacción clave: Ácido carboxílico + Alcohol ⇌ Éster + Agua (esterificación).\n• Isómeros: igual fórmula global, distinta estructura (cadena, posición, función) o distribución espacial (geométrica cis/trans en alquenos, óptica en carbonos quirales)."
  },

  // Física (11)
  {
    id: "fis-vectores",
    block: "Ciencias Naturales",
    course: "Física",
    title: "Análisis vectorial y descomposición rectangular",
    priority: "Alta",
    summary: "• Resultante de dos vectores: R = √(A² + B² + 2AB·cosθ). R_máx = A + B (θ = 0°); R_mín = |A − B| (θ = 180°).\n• Casos rápidos: θ = 90° → √(A²+B²); vectores iguales y θ = 60° → A√3; θ = 120° → A.\n• Descomposición: V_x = V·cosα, V_y = V·sinα. Suma todas las componentes x e y por separado.\n• Producto escalar (A·B = AB cosθ, da escalar) y vectorial (|A×B| = AB sinθ, da vector perpendicular)."
  },
  {
    id: "fis-cinematica",
    block: "Ciencias Naturales",
    course: "Física",
    title: "Cinemática: MRU, MRUV, caída libre y parabólico",
    priority: "Muy alta",
    summary: "• MRU: d = v·t. MRUV: v_f = v_0 ± a·t; d = v_0·t ± ½a·t²; v_f² = v_0² ± 2a·d; d = ((v_0+v_f)/2)·t.\n• En caída libre (sin aire): g ≈ 10 m/s² (usar valor que indique el problema). Números de Galileo desde reposo: 5 m, 15 m, 25 m, 35 m...\n• Movimiento parabólico: eje X es MRU (v_x = v_0 cosθ); eje Y es MVCL (v_y = v_0 sinθ − gt). En la altura máx., v_y = 0 pero v = v_x ≠ 0.\n• Alcance máx. horizontal: R = (v_0² sin 2θ)/g (máximo para θ = 45°; ángulos complementarios tienen igual alcance)."
  },
  {
    id: "fis-estatica-dinamica",
    block: "Ciencias Naturales",
    course: "Física",
    title: "Estática, dinámica, Newton y rozamiento",
    priority: "Muy alta",
    summary: "• 1.ª condición de equilibrio: ΣF = 0 (ΣF_x = 0, ΣF_y = 0). 2.ª condición: ΣM = 0 (momento M = F · d_⊥).\n• 2.ª Ley de Newton: ΣF_favor − ΣF_contra = m · a. Peso W = m·g.\n• Rozamiento estático máx.: f_s,máx = μ_s · N; cinético: f_k = μ_k · N (siempre μ_s > μ_k).\n• En plano inclinado ángulo θ: componente paralela = mg·sinθ; normal N = mg·cosθ (si no hay otras fuerzas verticales)."
  },
  {
    id: "fis-trabajo-energia",
    block: "Ciencias Naturales",
    course: "Física",
    title: "Trabajo mecánico, energía y potencia",
    priority: "Muy alta",
    summary: "• Trabajo constante: W = F·d·cosθ (en Joules). Positivo si favorece, negativo si se opone, cero si θ = 90°.\n• Energías: cinética Ec = ½mv²; potencial gravitatoria Epg = mgh; elástica Epe = ½kx².\n• Teorema trabajo-energía: W_neto = ΔEc; W_no conservativas = ΔEm (si no hay fricción ni fuerzas externas: Em_inicial = Em_final).\n• Potencia: P = W/t = F·v (en Watts). Eficiencia η = (P_útil / P_entregada) × 100%."
  },
  {
    id: "fis-impulso-momentum",
    block: "Ciencias Naturales",
    course: "Física",
    title: "Cantidad de movimiento, impulso y choques",
    priority: "Alta",
    summary: "• Cantidad de movimiento: p = m·v (vector). Impulso: I = F_prom · Δt = Δp = p_f − p_i.\n• Si ΣF_ext = 0, se conserva el momento lineal: Σp_antes = Σp_después.\n• Coeficiente de restitución e = (v₂' − v₁') / (v₁ − v₂): choque elástico e = 1 (conserva Ec); inelástico 0 < e < 1; plástico e = 0 (quedan juntos).\n• En el choque plástico se pierde la máxima fracción de energía cinética."
  },
  {
    id: "fis-hidrostatica",
    block: "Ciencias Naturales",
    course: "Física",
    title: "Hidrostática: Pascal, presión y Arquímedes",
    priority: "Alta",
    summary: "• Presión hidrostática: P_h = ρ_líq · g · h (en Pa). Presión absoluta: P_abs = P_atm + ρgh. (1 atm ≈ 1.01×10⁵ Pa).\n• Principio de Pascal (prensa hidráulica): F₁/A₁ = F₂/A₂ y A₁·d₁ = A₂·d₂.\n• Empuje de Arquímedes: E = ρ_líq · g · V_sumergido (dirigido verticalmente hacia arriba).\n• Si flota en equilibrio: E = W → (ρ_cuerpo / ρ_líq) = (V_sumergido / V_total)."
  },
  {
    id: "fis-termodinamica",
    block: "Ciencias Naturales",
    course: "Física",
    title: "Termometría, calorimetría y termodinámica",
    priority: "Alta",
    summary: "• Escalas: C/5 = (F−32)/9 = (K−273)/5. Calor sensible: Q = m·c·ΔT. Calor latente: Q = m·L (agua: L_f = 80 cal/g, L_v = 540 cal/g, c = 1 cal/g°C).\n• 1.ª Ley de Termodinámica: Q = ΔU + W (Q > 0 absorbe calor; W > 0 el gas se expande).\n• En proceso isobárico: W = P·ΔV. En isocórico (V cte): W = 0 → Q = ΔU. En isotérmico (gas ideal): ΔU = 0 → Q = W.\n• Eficiencia de máquina térmica: η = W/Q_H = 1 − Q_C/Q_H. Carnot máx.: η_C = 1 − T_C/T_H (en Kelvin)."
  },
  {
    id: "fis-electrostatica",
    block: "Ciencias Naturales",
    course: "Física",
    title: "Electrostática: Coulomb, campo y potencial",
    priority: "Alta",
    summary: "• Cuantización de la carga: q = ±n·e (e = 1.6×10⁻¹⁹ C). Ley de Coulomb: F = k·|q₁q₂|/d² (k = 9×10⁹ N·m²/C²).\n• Campo eléctrico: E = k·|Q|/d² = F/q_prueba (sale de +, entra a −).\n• Potencial eléctrico (escalar, con signo): V = k·Q/d. Trabajo del campo: W_{A→B} = q(V_A − V_B).\n• Condensadores: C = Q/V; en paralelo se suman (C_eq = C₁+C₂); en serie: 1/C_eq = 1/C₁ + 1/C₂."
  },
  {
    id: "fis-electrodinamica",
    block: "Ciencias Naturales",
    course: "Física",
    title: "Electrodinámica: Ley de Ohm, Kirchhoff y potencia",
    priority: "Muy alta",
    summary: "• Corriente I = q/t (A). Resistencia de un conductor: R = ρ·L/A. Ley de Ohm: V = I·R.\n• Asociación: en serie R_eq = R₁+R₂ (misma I); en paralelo 1/R_eq = 1/R₁ + 1/R₂ (mismo V; para dos: R₁R₂/(R₁+R₂)).\n• Kirchhoff: en un nodo ΣI_entra = ΣI_sale; en una malla ΣV = 0.\n• Potencia eléctrica: P = V·I = I²·R = V²/R. Energía consumida en kWh = P(kW) × t(h)."
  },
  {
    id: "fis-electromagnetismo",
    block: "Ciencias Naturales",
    course: "Física",
    title: "Electromagnetismo: Oersted, Lorentz y Faraday",
    priority: "Alta",
    summary: "• Regla de la mano derecha: en alambre recto infinito, B = (μ₀·I)/(2πd), con μ₀ = 4π×10⁻⁷ T·m/A.\n• Fuerza magnética sobre carga: F = q·v·B·sinθ (si v ∥ B, F = 0). Sobre conductor: F = I·L·B·sinθ.\n• Flujo magnético: Φ = B·A·cosθ (en Weber). Ley de Faraday: ε = −N·(ΔΦ/Δt).\n• Ley de Lenz: la corriente inducida se opone al cambio de flujo magnético que la origina."
  },
  {
    id: "fis-ondas-optica",
    block: "Ciencias Naturales",
    course: "Física",
    title: "Ondas mecánicas, sonido y óptica",
    priority: "Media",
    summary: "• Ecuación de onda: v = λ·f = λ/T. Onda en cuerda tensa: v = √(T/μ). Ondas sonoras son longitudinales y requieren medio.\n• Espectro EM (mayor a menor λ): Radio → Microondas → IR → Visible (R→V) → UV → Rayos X → Gamma (mayor f y energía E = h·f).\n• Reflexión: θ_i = θ_r. Refracción (Ley de Snell): n₁·sinθ₁ = n₂·sinθ₂, con n = c/v.\n• Espejo cóncavo y lente convergente pueden formar imágenes reales (invertidas) o virtuales (derechas); convexo y divergente solo virtuales y menores."
  },

  // ===================== BLOQUE 3: MATEMÁTICA (22) =====================
  // Aritmética (6)
  {
    id: "ari-razones",
    block: "Matemática",
    course: "Aritmética",
    title: "Razones, proporciones y magnitudes proporcionales",
    priority: "Alta",
    summary: "• Razón aritmética: a − b = r. Razón geométrica: a/b = k.\n• Magnitudes DP (directa): A/B = k (ambas suben o bajan). IP (inversa): A·B = k (una sube, otra baja).\n• En engranajes: #dientes IP #vueltas. En obra: Obreros IP días; Obreros DP obra.\n• Media diferencial: (a+c)/2; media proporcional: √(a·c); tercera y cuarta proporcional según el número de términos."
  },
  {
    id: "ari-porcentajes",
    block: "Matemática",
    course: "Aritmética",
    title: "Tanto por ciento, descuentos y variaciones",
    priority: "Muy alta",
    summary: "• Aumentos sucesivos de a% y b%: A_u = a + b + (a·b)/100. Descuentos sucesivos: D_u = a + b − (a·b)/100.\n• Variación porcentual de área: convierte cada lado a porcentaje final (ej. +20% → 1.2) y multiplica: 1.2×1.2 = 1.44 → +44%.\n• Comercio: P_venta = P_costo + Ganancia; P_venta = P_fijado − Descuento.\n• Mezcla alcohólica: grado = (volumen alcohol puro / volumen total) × 100°."
  },
  {
    id: "ari-regla-tres",
    block: "Matemática",
    course: "Aritmética",
    title: "Regla de tres simple y compuesta",
    priority: "Alta",
    summary: "• Método práctico (causa–circunstancia–efecto): (Obreros × días × h/día × eficiencia) / (obra × dificultad) = cte.\n• Compara siempre cada magnitud respecto a la incógnita: DP (aspa) o IP (en línea).\n• Si a mitad de obra cambia el número de obreros, divide en dos tramos cuya suma iguala la obra total (1 o 100%).\n• Verifica unidades homogéneas (horas con horas, días con días)."
  },
  {
    id: "ari-mcd-mcm",
    block: "Matemática",
    course: "Aritmética",
    title: "Divisibilidad, números primos, MCD y MCM",
    priority: "Alta",
    summary: "• Descomposición canónica N = p₁^a · p₂^b · ... → Cantidad de divisores: CD(N) = (a+1)(b+1)...\n• Propiedad clave para 2 números A y B: A · B = MCD(A,B) · MCM(A,B).\n• Si MCD = d, escribe A = d·p y B = d·q con p y q PESI (primos entre sí).\n• Criterios rápidos: ÷3 (suma de cifras), ÷9 (suma de cifras), ÷11 (alternado +−+−), ÷4 (2 últimas cifras), ÷8 (3 últimas)."
  },
  {
    id: "ari-promedios",
    block: "Matemática",
    course: "Aritmética",
    title: "Promedios (MA, MG, MH) y regla de mezcla",
    priority: "Alta",
    summary: "• Para datos positivos: MA ≥ MG ≥ MH (igualdad solo si todos son iguales).\n• Para 2 números a y b: MG² = MA · MH; MA = (a+b)/2; MG = √(ab); MH = 2ab/(a+b).\n• Velocidad promedio en distancias iguales ida y vuelta: usa la MEDIA ARMÓNICA (MH).\n• Precio medio de mezcla: P_m = (P₁·C₁ + P₂·C₂) / (C₁ + C₂)."
  },
  {
    id: "ari-estadistica",
    block: "Matemática",
    course: "Aritmética",
    title: "Estadística básica y probabilidad clásica",
    priority: "Muy alta",
    summary: "• Media (x̄), Mediana (valor central ordenado), Moda (mayor frecuencia). En datos agrupados, la marca de clase x_i es el punto medio.\n• Probabilidad clásica (Laplace): P(A) = casos favorables / casos totales. Complemento: P(A') = 1 − P(A).\n• Eventos mutuamente excluyentes: P(A∪B) = P(A) + P(B). No excluyentes: resta P(A∩B).\n• Independientes: P(A∩B) = P(A)·P(B). Combinatoria: C(n,k) sin orden; V(n,k) con orden."
  },

  // Álgebra (6)
  {
    id: "alg-exponentes",
    block: "Matemática",
    course: "Álgebra",
    title: "Teoría de exponentes y productos notables",
    priority: "Alta",
    summary: "• Leyes: a^m · a^n = a^{m+n}; (a^m)^n = a^{mn}; a^{-n} = 1/a^n (a ≠ 0).\n• Productos notables fijos: (a±b)² = a²±2ab+b²; a²−b² = (a+b)(a−b); (a±b)³ = a³±b³±3ab(a±b).\n• Identidades de Legendre: (a+b)² + (a−b)² = 2(a²+b²); (a+b)² − (a−b)² = 4ab.\n• Si a + b + c = 0 → a³ + b³ + c³ = 3abc y a² + b² + c² = −2(ab+bc+ca)."
  },
  {
    id: "alg-polinomios",
    block: "Matemática",
    course: "Álgebra",
    title: "Polinomios, división y teorema del resto",
    priority: "Alta",
    summary: "• Suma de coeficientes = P(1). Término independiente = P(0).\n• Teorema del resto: el residuo de dividir P(x) entre (ax + b) es R = P(−b/a).\n• División: D(x) = d(x)·q(x) + R(x), donde grado(R) < grado(d). Usa Ruffini si d(x) es lineal, Horner si grado ≥ 2.\n• Cardano-Vieta en ax² + bx + c = 0: r₁ + r₂ = −b/a; r₁·r₂ = c/a."
  },
  {
    id: "alg-ecuaciones",
    block: "Matemática",
    course: "Álgebra",
    title: "Ecuaciones, inecuaciones y valor absoluto",
    priority: "Muy alta",
    summary: "• Discriminante Δ = b² − 4ac: Δ > 0 (2 reales distintas), Δ = 0 (real única/doble), Δ < 0 (complejas conjugadas).\n• Inecuación cuadrática: factoriza, halla puntos críticos y aplica método de zonas (+, −, +) con coeficiente principal > 0.\n• Valor absoluto: |x| < a ⇔ −a < x < a; |x| > a ⇔ x < −a o x > a (para a > 0).\n• Cuidado al multiplicar/dividir una desigualdad por un negativo: INVIERTE el sentido del signo."
  },
  {
    id: "alg-funciones",
    block: "Matemática",
    course: "Álgebra",
    title: "Funciones, dominio, rango y parábola",
    priority: "Muy alta",
    summary: "• Dominio real: denominador ≠ 0; radicando de índice par ≥ 0; argumento de logaritmo > 0.\n• Cuadrática f(x) = ax² + bx + c: vértice V(h, k) con h = −b/(2a) y k = f(h). Si a > 0, k es mínimo; si a < 0, k es máximo.\n• Composición (f∘g)(x) = f(g(x)). Función inyectiva (uno a uno) es condición para tener inversa f⁻¹.\n• Traslaciones: f(x−h) mueve h a la derecha; f(x)+k sube k unidades."
  },
  {
    id: "alg-logaritmos",
    block: "Matemática",
    course: "Álgebra",
    title: "Logaritmos y ecuaciones exponenciales",
    priority: "Alta",
    summary: "• Definición: log_b(N) = x ⇔ b^x = N (con N > 0, b > 0, b ≠ 1).\n• Propiedades: log(AB) = logA + logB; log(A/B) = logA − logB; log(A^n) = n·logA.\n• Cambio de base: log_b(a) = log_c(a) / log_c(b). Regla de la cadena: log_b(a)·log_a(c) = log_b(c).\n• Identidad útil: b^{log_b(N)} = N. Si la base 0 < b < 1, la desigualdad se invierte al quitar el logaritmo."
  },
  {
    id: "alg-prog-lineal",
    block: "Matemática",
    course: "Álgebra",
    title: "Programación lineal (optimización)",
    priority: "Alta",
    summary: "• Estructura: función objetivo z = ax + by (maximizar utilidad o minimizar costo) + restricciones lineales + x ≥ 0, y ≥ 0.\n• Grafica las rectas frontera y sombrea la región factible (polígono convexo).\n• Teorema fundamental: el valor óptimo (máx. o mín.) se alcanza en alguno de los VÉRTICES de la región factible.\n• Si dos vértices dan el mismo óptimo, toda la arista entre ellos ofrece infinitas soluciones óptimas."
  },

  // Geometría (6)
  {
    id: "geo-triangulos",
    block: "Matemática",
    course: "Geometría",
    title: "Triángulos, líneas notables y polígonos",
    priority: "Alta",
    summary: "• Desigualdad triangular: |a − b| < c < a + b. Suma de ángulos internos = 180°; externos = 360°.\n• Puntos notables: baricentro (medianas, divide 2:1), incentro (bisectrices internas), circuncentro (mediatrices), ortocentro (alturas).\n• En polígono de n lados: Σ∠i = 180°(n−2); #diagonales = n(n−3)/2.\n• Bisectrices interiores: ángulo formado = 90° + θ/2; exteriores: 90° − θ/2."
  },
  {
    id: "geo-congruencia-semejanza",
    block: "Matemática",
    course: "Geometría",
    title: "Congruencia, semejanza y teorema de Tales",
    priority: "Alta",
    summary: "• Congruencia: LAL, ALA, LLL (misma forma y tamaño). Teorema de la bisectriz y de la mediatriz.\n• Base media: une puntos medios de dos lados → es paralela al tercer lado y mide la mitad.\n• Semejanza (AA, LAL, LLL): lados homólogos proporcionales (razón k); áreas en razón k²; volúmenes en razón k³.\n• Teorema de Tales: rectas paralelas determinan segmentos proporcionales sobre secantes."
  },
  {
    id: "geo-relaciones-metricas",
    block: "Matemática",
    course: "Geometría",
    title: "Relaciones métricas en triángulo rectángulo y circunferencia",
    priority: "Alta",
    summary: "• Triángulo rectángulo (altura h sobre hipotenusa c, proyecciones m y n): h² = m·n; a² = c·m; b² = c·n; a·b = c·h; a² + b² = c².\n• Circunferencia: ángulo central = arco; inscrito = arco/2. Dos tangentes exteriores desde un punto son iguales.\n• Cuerdas: a·b = c·d. Secantes: PA·PB = PC·PD. Tangente y secante: PT² = PA·PB.\n• Poncelet (triángulo rectángulo): a + b = c + 2r (r = inradio)."
  },
  {
    id: "geo-areas",
    block: "Matemática",
    course: "Geometría",
    title: "Áreas de regiones triangulares, cuadrangulares y circulares",
    priority: "Muy alta",
    summary: "• Triángulo: b·h/2 = (ab·sinθ)/2 = p·r = (abc)/(4R) = √[p(p−a)(p−b)(p−c)] (Herón).\n• Trapecio: ((B + b)/2)·h. Rombo: (D·d)/2. Círculo: πR². Sector circular: (θ·R²)/2 (θ en radianes).\n• Relación de áreas: misma altura → áreas proporcionales a las bases.\n• La mediana divide a cualquier triángulo en dos regiones de igual área."
  },
  {
    id: "geo-solidos",
    block: "Matemática",
    course: "Geometría",
    title: "Geometría del espacio: prismas, cilindros, conos y esferas",
    priority: "Alta",
    summary: "• Prisma y cilindro: V = A_base · h. Cilindro: A_lat = 2πrh, V = πr²h.\n• Pirámide y cono: V = (1/3)·A_base · h. Cono: A_lat = πr·g (g = generatriz), V = (1/3)πr²h.\n• Esfera: A_sup = 4πR²; V = (4/3)πR³.\n• Teorema de Euler en poliedros convexos: C + V = A + 2."
  },
  {
    id: "geo-analitica",
    block: "Matemática",
    course: "Geometría",
    title: "Geometría analítica: recta, circunferencia y parábola",
    priority: "Alta",
    summary: "• Distancia: d = √[(x₂−x₁)² + (y₂−y₁)²]. Pendiente: m = (y₂−y₁)/(x₂−x₁). Rectas paralelas: m₁ = m₂; perpendiculares: m₁·m₂ = −1.\n• Distancia punto–recta: |Ax₀ + By₀ + C| / √(A² + B²).\n• Circunferencia: (x−h)² + (y−k)² = r².\n• Parábola vertical: (x−h)² = 4p(y−k) (vértice (h,k), foco a distancia |p|)."
  },

  // Trigonometría (4)
  {
    id: "tri-razones",
    block: "Matemática",
    course: "Trigonometría",
    title: "Razones trigonométricas y ángulos notables",
    priority: "Muy alta",
    summary: "• SOH-CAH-TOA: sen = CO/H, cos = CA/H, tan = CO/CA. Recíprocas: csc, sec, cot.\n• Triángulos notables fijos: 30°–60° (1, √3, 2); 45°–45° (1, 1, √2); 37°–53° (3, 4, 5); 16°–74° (7, 24, 25).\n• Co-razones (α + β = 90°): sen α = cos β; tan α = cot β; sec α = csc β.\n• Ángulos verticales: elevación (sobre horizontal) y depresión (debajo horizontal)."
  },
  {
    id: "tri-identidades",
    block: "Matemática",
    course: "Trigonometría",
    title: "Identidades trigonométricas y ángulo doble",
    priority: "Alta",
    summary: "• Pitagóricas: sen²x + cos²x = 1; 1 + tan²x = sec²x; 1 + cot²x = csc²x.\n• Compuestos: sen(A±B) = senA·cosB ± cosA·senB; cos(A±B) = cosA·cosB ∓ senA·senB.\n• Doble: sen(2x) = 2senx·cosx; cos(2x) = cos²x − sen²x = 1 − 2sen²x = 2cos²x − 1.\n• Truco DECO: cuando una identidad parezca larga, lleva todo a senos y cosenos o evalúa un ángulo sencillo para verificar."
  },
  {
    id: "tri-reduccion",
    block: "Matemática",
    course: "Trigonometría",
    title: "Reducción al primer cuadrante y signos",
    priority: "Alta",
    summary: "• Signos por cuadrante («Todas las Señoritas Toman Café»): IC (todas +), IIC (sen, csc +), IIIC (tan, cot +), IVC (cos, sec +).\n• Para (180°±x) o (360°−x): se MANTIENE la razón trigonométrica (+/− según cuadrante original).\n• Para (90°±x) o (270°±x): cambia a la CO-RAZÓN (sen↔cos, tan↔cot, sec↔csc).\n• Si el ángulo es > 360°, divide entre 360° y quédate con el residuo."
  },
  {
    id: "tri-ecuaciones-resol",
    block: "Matemática",
    course: "Trigonometría",
    title: "Ecuaciones trigonométricas y resolución de triángulos",
    priority: "Media",
    summary: "• Ley de senos: a/senA = b/senB = c/senC = 2R (R = circunradio).\n• Ley de cosenos: a² = b² + c² − 2bc·cosA (ideal cuando tienes LAL o LLL).\n• Solución básica: halla el ángulo principal en [0°, 360°] verificando todos los cuadrantes donde el signo coincide.\n• Longitud de arco: L = θ·R (θ siempre en radianes; π rad = 180°)."
  },

  // ===================== BLOQUE 4: COMUNICACIÓN Y HUMANIDADES (17) =====================
  // Lenguaje (5)
  {
    id: "len-comunicacion",
    block: "Comunicación y Humanidades",
    course: "Lenguaje",
    title: "Comunicación y funciones del lenguaje",
    priority: "Alta",
    summary: "• Elementos: emisor (codifica), receptor (decodifica), mensaje, código (sistema), canal (medio físico), referente (tema), contexto/circunstancia.\n• Funciones (Jakobson–Bühler): Referencial (referente/informa), Emotiva (emisor/sentimiento), Apelativa (receptor/ordena o pide), Metalingüística (código/define lengua), Poética (mensaje/estética), Fática (canal/verifica contacto).\n• Dialecto: variación geográfica (diatópica). Sociolecto: social (diastrática). Idiolecto: individual."
  },
  {
    id: "len-fonologia-acento",
    block: "Comunicación y Humanidades",
    course: "Lenguaje",
    title: "Fonología, concurrencia vocálica y acentuación",
    priority: "Muy alta",
    summary: "• Vocales abiertas (a, e, o) y cerradas (i, u). Diptongo: VA+VC, VC+VA o VC≠VC (misma sílaba). Hiato acentual: VC tónica + VA (tilde obligatoria y separa sílabas: pa-ís, rí-o). Hiato simple: VA+VA o VC iguales.\n• Tildación general: Agudas (terminan en n, s o vocal), Graves (NO n, s, vocal), Esdrújulas y Sobresdrújulas (SIEMPRE).\n• Tilde diacrítica: tú/tu, él/el, mí/mi, sí/si, té/te, dé/de, sé/se, más/mas. «Solo» y demostrativos (este, ese, aquel) NO llevan tilde según RAE 2010.\n• Monosílabos NUNCA se tildan salvo los diacríticos (fue, vio, dio, ti, fe van SIN tilde)."
  },
  {
    id: "len-morfologia",
    block: "Comunicación y Humanidades",
    course: "Lenguaje",
    title: "Morfología y procesos de formación de palabras",
    priority: "Alta",
    summary: "• Raíz/lexema (significado léxico) + morfemas derivativos (prefijos/sufijos) o flexivos (género, número, tiempo/persona).\n• Derivación: lexema + derivativo (libr-ería). Composición: dos lexemas (saca-corchos, agridulce).\n• Parasíntesis: composición + derivación simultáneas (siete-mes-ino, pordiosero) o prefijo + lexema + sufijo sin palabra intermedia (en-amor-ar, a-terriz-ar).\n• Sigla (se deletrea o pronuncia: ONU, DNI), acrónimo (sílabas integradas: ovni, sida)."
  },
  {
    id: "len-sintaxis",
    block: "Comunicación y Humanidades",
    course: "Lenguaje",
    title: "Sintaxis: frase nominal, predicado y oración compuesta",
    priority: "Muy alta",
    summary: "• OD (¿qué? o reemplaza por lo/la/los/las). OI (¿a quién/para quién? o le/les). En voz pasiva, el OD pasa a ser sujeto.\n• Oración coordinada: yuxtapuesta (signo de puntuación) o conjuntiva (copulativa, disyuntiva, adversativa, ilativa, explicativa).\n• Subordinada sustantiva: reemplaza por «ESO» (sujeto, OD, atributo). Adjetiva: modifica a un sustantivo antecedente (explicativa con comas / especificativa sin comas). Adverbial: tiempo, lugar, modo, causa, condición.\n• Uso de mayúsculas: cargos y estaciones en minúscula; nombres propios, instituciones y épocas históricas en mayúscula."
  },
  {
    id: "len-puntuacion",
    block: "Comunicación y Humanidades",
    course: "Lenguaje",
    title: "Signos de puntuación (coma, punto y coma, dos puntos)",
    priority: "Alta",
    summary: "• Tipos de coma: enumerativa, vocativa (llama al interlocutor), apositiva (apodo/aclaración), incidental/explicativa, elíptica (reemplaza verbo omitido), hiperbática (desorden sintáctico).\n• Prohibido: coma criminal entre sujeto y verbo, o entre verbo y OD (salvo inciso encerrado entre dos comas).\n• Punto y coma (;): separa proposiciones ya que incluyen comas o yuxtapuestas con relación semántica estrecha.\n• Dos puntos (:): anuncian enumeración, cita textual o conclusión/causa-efecto."
  },

  // Literatura (5)
  {
    id: "lit-griega-medieval",
    block: "Comunicación y Humanidades",
    course: "Literatura",
    title: "Literatura griega clásica y medieval",
    priority: "Alta",
    summary: "• Homero: Ilíada (cólera de Aquiles, muerte de Héctor; NO narra el caballo de Troya) y Odisea (retorno de Ulises, astucia).\n• Sófocles: Edipo rey (fatalismo, destino inevitable, anagnórisis cuando descubre la verdad y se saca los ojos).\n• Dante Alighieri: Divina Comedia (alegoría; 3 reinos: Infierno, Purgatorio, Paraíso; guías Virgilio = razón y Beatriz = fe/gracia; número simbólico 3).\n• Edad Media española: Poema de Mio Cid (mester de juglaría, pérdida y recuperación del honor)."
  },
  {
    id: "lit-siglo-oro",
    block: "Comunicación y Humanidades",
    course: "Literatura",
    title: "Siglo de Oro español (Renacimiento y Barroco)",
    priority: "Alta",
    summary: "• Picaresca: Lazarillo de Tormes (anónima, antihéroe, crítica social al clero y la honra).\n• Cervantes: El Quijote (novela moderna, contraposición idealismo/realismo, quijotización de Sancho y sanchificación de Don Quijote).\n• Teatro barroco: Lope de Vega (Fuenteovejuna, justicia popular/colectiva) y Calderón de la Barca (La vida es sueño: libre albedrío, fugacidad).\n• Garcilaso (Églogas, tópicos carpe diem, locus amoenus); Góngora (culteranismo) vs. Quevedo (conceptismo)."
  },
  {
    id: "lit-romanticismo-realismo",
    block: "Comunicación y Humanidades",
    course: "Literatura",
    title: "Romanticismo y Realismo (universal y peruano)",
    priority: "Alta",
    summary: "• Romanticismo: emoción sobre razón, libertad, paisaje subjetivo. Goethe (Las cuitas del joven Werther), Bécquer (Rimas y Leyendas).\n• Costumbrismo/Romanticismo peruano: Segura (Ña Catita) vs. Ricardo Palma (Tradiciones peruanas: humor, oralidad, mezcla historia/ficción).\n• Realismo: objetividad, denuncia social. Dostoyevski (Crimen y castigo: culpa y redención de Raskólnikov), Flaubert (Madame Bovary).\n• Realismo peruano: Clorinda Matto (Aves sin nido: precursora del indigenismo) y González Prada (Pájinas libres)."
  },
  {
    id: "lit-vanguardismo",
    block: "Comunicación y Humanidades",
    course: "Literatura",
    title: "Vanguardismo y poesía peruana (Vallejo)",
    priority: "Muy alta",
    summary: "• Kafka: La metamorfosis (alienación burocrática y deshumanización en Gregorio Samsa). Vanguardia rompe métricas tradicionales.\n• César Vallejo (3 etapas): 1) Modernista (Los heraldos negros: dolor/orfandad), 2) Vanguardista (Trilce: ruptura sintáctica, cárcel), 3) Compromiso social (Poemas humanos / España, aparta de mí este cáliz: solidaridad).\n• Pablo Neruda: Veinte poemas de amor... (neorromanticismo) y Residencia en la tierra (vanguardismo).\n• José María Eguren: simbolismo peruano (Simbólicas)."
  },
  {
    id: "lit-indigenismo-boom",
    block: "Comunicación y Humanidades",
    course: "Literatura",
    title: "Indigenismo peruano y Boom latinoamericano",
    priority: "Muy alta",
    summary: "• Indigenismo: Ciro Alegría (El mundo es ancho y ajeno: comunidad de Rumi, Rosendo Maqui) y José María Arguedas (Los ríos profundos: visión mítica andina, Ernesto, el zumbayllu).\n• Realismo mágico / Boom: Gabriel García Márquez (Cien años de soledad: Macondo, familia Buendía, incesto y soledad; estructura circular).\n• Mario Vargas Llosa: La ciudad y los perros (colegio Leoncio Prado, técnicas modernas: vasos comunicantes, monólogo interior).\n• Julio Cortázar (Rayuela, cuentos fantásticos) y Juan Rulfo (Pedro Páramo)."
  },

  // Psicología (4)
  {
    id: "psi-cognitivos-memoria",
    block: "Comunicación y Humanidades",
    course: "Psicología",
    title: "Procesos cognitivos: atención, percepción y memoria",
    priority: "Alta",
    summary: "• Atención: selectiva (filtra estímulos), sostenida (concentración), dividida (multitarea).\n• Percepción (Gestalt): principios de figura-fondo, cierre, proximidad, semejanza, continuidad.\n• Memoria (Atkinson y Shiffrin): sensorial (icónica/ecoica, <1 s) → corto plazo/trabajo (~20 s, 7±2 ítems) → largo plazo.\n• Memoria a largo plazo: explícita/declarativa (episódica = eventos, semántica = conceptos) e implícita/procedimental (hábitos motores)."
  },
  {
    id: "psi-aprendizaje",
    block: "Comunicación y Humanidades",
    course: "Psicología",
    title: "Teorías del aprendizaje (clásico, operante y cognitivo)",
    priority: "Muy alta",
    summary: "• Condicionamiento clásico (Pavlov): EI → RI; EN + EI → RI; luego EC → RC (asociación de estímulos, respuestas involuntarias).\n• Condicionamiento operante (Skinner): conducta seguida de consecuencia. Refuerzo (+) añade estímulo agradable, refuerzo (−) retira aversivo → AUMENTAN conducta. Castigo (+) y (−) → DISMINUYEN conducta.\n• Aprendizaje vicario/social (Bandura): observación e imitación de modelos (autoeficacia).\n• Cognitivo: Ausubel (aprendizaje significativo, conecta con saberes previos), Vygotsky (zona de desarrollo próximo y andamiaje)."
  },
  {
    id: "psi-desarrollo",
    block: "Comunicación y Humanidades",
    course: "Psicología",
    title: "Desarrollo humano: Piaget y Erikson",
    priority: "Muy alta",
    summary: "• Piaget (etapas cognitivas): Sensoriomotora (0-2: permanencia del objeto), Preoperacional (2-7: egocentrismo, animismo, juego simbólico), Operaciones concretas (7-11: conservación, reversibilidad, clasificación), Operaciones formales (11+: pensamiento abstracto e hipotético-deductivo).\n• Erikson (crisis psicosociales): Confianza vs. desconfianza (infancia), Autonomía vs. vergüenza (niñez temprana), Identidad vs. confusión de roles (adolescencia), Generatividad vs. estancamiento (adultez media), Integridad vs. desesperación (vejez).\n• Apego (Bowlby): seguro vs. inseguro (ansioso/evitativo)."
  },
  {
    id: "psi-personalidad-afectividad",
    block: "Comunicación y Humanidades",
    course: "Psicología",
    title: "Personalidad, afectividad y motivación",
    priority: "Alta",
    summary: "• Personalidad = Temperamento (innato, biológico) + Carácter (aprendido, ético-social).\n• Psicoanálisis (Freud): Ello (principio del placer), Yo (realidad), Superyó (moral). Mecanismos de defensa: represión, negación, proyección, sublimación, racionalización.\n• Afectividad: emociones (breves, intensas, fisiológicas), sentimientos (duraderos, menos intensos), estados de ánimo, pasiones.\n• Pirámide de Maslow: fisiológicas → seguridad → afiliación/amor → estima → autorrealización."
  },

  // Educación Cívica (3)
  {
    id: "civ-ddhh",
    block: "Comunicación y Humanidades",
    course: "Educación Cívica",
    title: "Derechos humanos y sus tres generaciones",
    priority: "Alta",
    summary: "• Características: universales, inalienables, imprescriptibles, indivisibles, progresivos e inherentes.\n• 1.ª generación (civiles y políticos, Rev. Francesa): vida, libertad, sufragio, debido proceso.\n• 2.ª generación (económicos, sociales y culturales, s. XX): salud, educación, trabajo, seguridad social.\n• 3.ª generación (de solidaridad/colectivos, posguerra): paz, medio ambiente sano, autodeterminación de los pueblos."
  },
  {
    id: "civ-garantias",
    block: "Comunicación y Humanidades",
    course: "Educación Cívica",
    title: "Garantías constitucionales (Art. 200)",
    priority: "Muy alta",
    summary: "• Hábeas Corpus: protege la libertad individual y derechos conexos (detención arbitraria).\n• Acción de Amparo: protege los demás derechos constitucionales (salud, educación, propiedad, trabajo).\n• Hábeas Data: protege acceso a información pública y autodeterminación informativa (intimidad/datos personales).\n• Acción de Inconstitucionalidad: contra leyes/decretos legislativos ante el Tribunal Constitucional. Acción Popular: contra reglamentos/decretos supremos. Cumplimiento: exige acatar ley o acto administrativo."
  },
  {
    id: "civ-estado",
    block: "Comunicación y Humanidades",
    course: "Educación Cívica",
    title: "Estructura del Estado peruano y organismos autónomos",
    priority: "Alta",
    summary: "• Poder Legislativo: Congreso (funciones de legislar, fiscalizar y representar). Poder Ejecutivo: Presidente + Consejo de Ministros. Poder Judicial: Corte Suprema, Cortes Superiores, Juzgados.\n• Sistema electoral (3 entes autónomos): JNE (fiscaliza y proclama), ONPE (organiza y ejecuta comicios), RENIEC (identificación y padrón electoral).\n• Otros OCA: Tribunal Constitucional (intérprete supremo), Defensoría del Pueblo, Ministerio Público (Fiscalía, defiende legalidad), Contraloría, BCRP, SBS."
  },

  // ===================== BLOQUE 5: CIENCIAS SOCIALES (22) =====================
  // Historia del Perú (5)
  {
    id: "hp-horizontes",
    block: "Ciencias Sociales",
    course: "Historia del Perú",
    title: "Horizontes e Intermedios prehispánicos (Rowe)",
    priority: "Muy alta",
    summary: "• Horizonte Temprano: Chavín (sociedad teocrática, litoescultura: Lanzón, Estela Raimondi) y Paracas (cavernas/necrópolis, trepanaciones y mantos).\n• Intermedio Temprano: Moche (huacos retrato, Señor de Sipán, metalurgia) y Nazca (geoglifos, galerías filtrantes, cerámica polícroma con horror al vacío).\n• Horizonte Medio: Tiahuanaco (control vertical de pisos ecológicos, Portada del Sol) y Wari (primer imperio panandino, red vial/ciudades cabecera de región).\n• Intermedio Tardío: Chimú (Chan Chan, orfebrería) y Chincha (comercio marítimo). Horizonte Tardío: Incas."
  },
  {
    id: "hp-tahuantinsuyo",
    block: "Ciencias Sociales",
    course: "Historia del Perú",
    title: "Tahuantinsuyo: economía, sociedad y cosmovisión",
    priority: "Muy alta",
    summary: "• Principios económicos: Reciprocidad (ayni entre miembros del ayllu) y Redistribución (el Estado devuelve bienes en crisis/fiestas).\n• Formas de trabajo: Ayni (ayuda mutua), Minka (obra comunal/para el ayllu), Mita (trabajo obligatorio por turnos para el Estado).\n• Sociedad: Inca/Panaca → Curaca (nexo con ayllus) → Hatun runa (campesino tributario) → Mitimaes (colonizadores) → Yanaconas (sirvientes perpetuos).\n• Cosmovisión: Hanan Pacha (arriba/dioses), Kay Pacha (aquí/humanos), Ukhu Pacha (abajo/muertos y germinación)."
  },
  {
    id: "hp-virreinato",
    block: "Ciencias Sociales",
    course: "Historia del Perú",
    title: "Virreinato: reformas toledanas, economía y borbónicas",
    priority: "Alta",
    summary: "• Virrey Toledo: creó reducciones (concentrar indígenas), mita minera (Potosí/Huancavelica) y tributo en moneda.\n• Monopolio comercial: Casa de Contratación de Sevilla; flotas y galeones hacia Portobelo y Callao (Tribunal del Consulado).\n• Reformas Borbónicas (s. XVIII): reducir poder criollo y aumentar ingresos; libre comercio (1778), creación de Virreinatos de Nueva Granada y Río de la Plata (pérdida de Potosí), intendencias, expulsión de jesuitas (1767).\n• Causa directa de la rebelión de Túpac Amaru II (1780): abusos de corregidores, repartos mercantiles y alza de alcabala."
  },
  {
    id: "hp-emancipacion",
    block: "Ciencias Sociales",
    course: "Historia del Perú",
    title: "Emancipación: precursores y corrientes libertadoras",
    priority: "Alta",
    summary: "• Precursores reformistas (Baquíjano, Rodríguez de Mendoza, Unanue) vs. separatistas (Viscardo y Guzmán: Carta a los españoles americanos; Riva-Agüero).\n• Corriente del Sur (San Martín): planteaba monarquía constitucional; proclamó independencia en 1821; Protectorado y Entrevista de Guayaquil (1822).\n• Corriente del Norte (Bolívar): república vitalicia/confederación; batallas definitivas de Junín y Ayacucho (1824) → Capitulación de Ayacucho."
  },
  {
    id: "hp-republica",
    block: "Ciencias Sociales",
    course: "Historia del Perú",
    title: "República: Guano, Salitre, Oncenio y Gobierno de Velasco",
    priority: "Muy alta",
    summary: "• Prosperidad Falaz (1845-1872): contratos de guano (consignaciones → Contrato Dreyfus). Ramón Castilla: abolición del tributo y esclavitud. Crisis fiscal y dependencia.\n• Guerra del Pacífico (1879-1883): causas (salitre de Tarapacá y Antofagasta, Tratado defensivo con Bolivia 1873). Fin: Tratado de Ancón (cesión perpetua de Tarapacá; plebiscito para Tacna/Arica).\n• Oncenio de Leguía (1919-1930): «Patria Nueva», empréstitos de EE. UU., consolidación vial (Ley de Conscripción Vial), auge del APRA (Haya) y socialismo (Mariátegui).\n• Gobierno de Velasco (1968-1975): reforma agraria (SAIS/CAPS), nacionalización de petróleo (IPC) y minería, estatizaciones y control estatal."
  },

  // Historia Universal (5)
  {
    id: "hu-grecia-roma",
    block: "Ciencias Sociales",
    course: "Historia Universal",
    title: "Antigüedad clásica: Grecia y Roma",
    priority: "Alta",
    summary: "• Atenas (democracia esclavista, Siglo de Pericles, Ekklesía) vs. Esparta (oligarquía militarista). Guerras Médicas (contra persas) y del Peloponeso (Atenas vs. Esparta).\n• Roma República: patricios vs. plebeyos (Ley de las XII Tablas, Tribuno de la Plebe). Guerras Púnicas contra Cartago → control del Mediterráneo.\n• Imperio Romano: Augusto inicia el Principado (Pax Romana); Constantino legaliza el cristianismo (Edicto de Milán, 313); Teodosio divide el imperio (395).\n• Caída del Imperio Romano de Occidente: 476 d. C. (invasiones bárbaras)."
  },
  {
    id: "hu-feudalismo",
    block: "Ciencias Sociales",
    course: "Historia Universal",
    title: "Feudalismo, Cruzadas y Renacimiento",
    priority: "Alta",
    summary: "• Feudalismo (ss. IX–XIII): economía autárquica de base agraria; relaciones de vasallaje (homenaje + investidura entre nobles) y servidumbre (campesinos adscritos a la tierra).\n• Cruzadas: guerras religiosas/comerciales por Tierra Santa → revitalizan el comercio mediterráneo, nacen burgos y la burguesía.\n• Crisis del s. XIV: Peste Negra, malas cosechas, revueltas campesinas.\n• Humanismo y Renacimiento (ss. XV–XVI): antropocentrismo, retorno a clásicos grecorromanos, imprenta de Gutenberg."
  },
  {
    id: "hu-revoluciones",
    block: "Ciencias Sociales",
    course: "Historia Universal",
    title: "Revolución Industrial y Revolución Francesa",
    priority: "Muy alta",
    summary: "• 1.ª Rev. Industrial (s. XVIII, Inglaterra): máquina de vapor (carbón/hierro), sector textil, nacimiento del proletariado y urbanización acelerada. 2.ª Rev. (s. XIX): petróleo, electricidad, acero.\n• Revolución Francesa (1789): crisis fiscal y estamental (Tercer Estado paga impuestos). Declaración de los Derechos del Hombre y del Ciudadano; fin del absolutismo/Antiguo Régimen.\n• Etapas clave: Asamblea Nacional → Monarquía constitucional → Convención (terror jacobino de Robespierre) → Directorio → Golpe de Napoleón (18 de Brumario, 1799).\n• La Ilustración (Montesquieu: división de poderes; Rousseau: contrato social; Voltaire: tolerancia) fue su sustento ideológico."
  },
  {
    id: "hu-guerras-mundiales",
    block: "Ciencias Sociales",
    course: "Historia Universal",
    title: "Primera y Segunda Guerra Mundial (1914–1945)",
    priority: "Muy alta",
    summary: "• I GM (1914-1918): causa profunda = imperialismo y reparto colonial; pretexto = asesinato en Sarajevo. Guerra de trincheras, Revolución Rusa (1917), ingreso de EE. UU. Fin: Tratado de Versalles (duras sanciones a Alemania → caldo de cultivo del nazismo).\n• Periodo entreguerras: Crack de 1929 (Gran Depresión), ascenso de fascismo (Mussolini) y nazismo (Hitler).\n• II GM (1939-1945): invasión a Polonia; Eje (Alemania, Italia, Japón) vs. Aliados (URSS, EE. UU., R. Unido, Francia). Puntos de quiebre: Stalingrado, Día D, bombas en Hiroshima/Nagasaki.\n• Consecuencia: creación de la ONU (1945), descolonización y mundo bipolar."
  },
  {
    id: "hu-guerra-fria",
    block: "Ciencias Sociales",
    course: "Historia Universal",
    title: "Guerra Fría (1947–1991) y mundo contemporáneo",
    priority: "Alta",
    summary: "• Enfrentamiento ideológico, económico y tecnológico entre EE. UU. (capitalismo, Plan Marshall, OTAN) y la URSS (socialismo, COMECON, Pacto de Varsovia) sin choque directo.\n• Hitos: división de Alemania/Muro de Berlín (1961), Guerra de Corea y Vietnam, Crisis de los Misiles en Cuba (1962), carrera espacial.\n• Reformas de Gorbachov en URSS: Perestroika (reestructuración económica) y Glasnost (apertura política).\n• Fin: caída del Muro de Berlín (1989) y disolución de la URSS (1991) → hegemonía unipolar y globalización."
  },

  // Geografía (4)
  {
    id: "geog-geomorfologia",
    block: "Ciencias Sociales",
    course: "Geografía",
    title: "Geomorfología peruana: costa, sierra y selva",
    priority: "Alta",
    summary: "• Costa: valles (aluviales, más poblados), pampas (suelos fértiles, falta agua → irrigaciones), tablazos (elevación lenta, petróleo), depresiones (hundimiento, fosfatos/sal: Bayóvar).\n• Sierra: cordilleras, valles interandinos (despensa agrícola: Mantaro), mesetas (altiplanos ganaderos: Collao, Bombón), cañones (erosión fluvial: Colca, Pato), pasos/abras (conectan vertientes: Ticlio).\n• Selva alta: pongos (erosión fluvial, potencial hidroeléctrico: Manseriche), valles longitudinales (Chanchamayo). Selva baja: tahuampas (inundadas siempre), restingas (estacionales), altos (ciudades).\n• Los Andes son el factor principal de la diversidad climática y ecológica del Perú."
  },
  {
    id: "geog-regiones-ecorregiones",
    block: "Ciencias Sociales",
    course: "Geografía",
    title: "8 regiones naturales (Pulgar Vidal) y 11 ecorregiones (Brack)",
    priority: "Muy alta",
    summary: "• Pulgar Vidal (criterio altitud/toponimia): Chala (0–500 m), Yunga (500–2300), Quechua (2300–3500, mejor clima), Suni (3500–4000, heladas), Puna (4000–4800, ichu/camélidos), Janca (>4800, glaciares), Rupa-Rupa (selva alta, 400–1000), Omagua (selva baja, 80–400).\n• Antonio Brack (11 ecorregiones, criterio flora/fauna/clima): incluye Mar Frío (Corriente Peruana/Humboldt) y Mar Tropical (Corriente del Niño), Bosque Seco Ecuatorial, Páramo, Sabana de Palmeras (Madre de Dios).\n• Clave fija: la ciudad de Lima y desiertos están en Chala; Cusco/Huancayo en Quechua; Cerro de Pasco/Lago Titicaca en Puna."
  },
  {
    id: "geog-clima-rios",
    block: "Ciencias Sociales",
    course: "Geografía",
    title: "Clima del Perú, corrientes marinas y vertientes hidrográficas",
    priority: "Alta",
    summary: "• Corriente Peruana (fría, S→N): afloramiento → gran biodiversidad marina, inversión térmica y costa árida con neblinas. Corriente del Niño (cálida, N→S): lluvias intensas en costa norte.\n• Vertiente del Pacífico: ríos cortos, torrentosos, régimen irregular, no navegables (ej. Rímac, Santa — el más caudaloso).\n• Vertiente del Amazonas/Atlántico: ríos largos, caudalosos, régimen regular, navegables (ej. Amazonas, Ucayali, Marañón).\n• Hoya del Titicaca: ríos cortos, endorreicos, radiales (ej. Ramis, Coata, Ilave, Suches)."
  },
  {
    id: "geog-demografia",
    block: "Ciencias Sociales",
    course: "Geografía",
    title: "Demografía peruana, población y migraciones",
    priority: "Media",
    summary: "• Indicadores: tasa de natalidad, mortalidad, crecimiento vegetativo (TN − TM), densidad poblacional (hab/km²).\n• Perú: población mayoritariamente urbana (>75%) y concentrada en la Costa (>55%).\n• Transición demográfica: caída de natalidad y aumento de esperanza de vida → base de la pirámide se angosta.\n• Migración interna histórica (s. XX): del campo (Sierra) a las ciudades costeras (Lima) por centralismo económico y violencia."
  },

  // Economía (4)
  {
    id: "eco-oferta-demanda",
    block: "Ciencias Sociales",
    course: "Economía",
    title: "Oferta, demanda, equilibrio y elasticidad",
    priority: "Muy alta",
    summary: "• Ley de demanda: relación inversa entre precio y cantidad demandada (ceteris paribus). Ley de oferta: relación directa.\n• Cambio en el precio = movimiento SOBRE la curva. Cambio en ingreso, gustos, tecnología o precios de bienes relacionados = DESPLAZAMIENTO de toda la curva.\n• Bienes sustitutos: sube precio de A → sube demanda de B. Complementarios: sube precio de A → baja demanda de B. Inferiores: sube ingreso → baja demanda.\n• Elasticidad precio |Ep| > 1 elástica (bienes con sustitutos); |Ep| < 1 inelástica (bienes de primera necesidad: insulina, sal)."
  },
  {
    id: "eco-mercado",
    block: "Ciencias Sociales",
    course: "Economía",
    title: "Modelos de mercado y fallos de mercado",
    priority: "Alta",
    summary: "• Competencia perfecta: muchos vendedores/compradores, producto homogéneo, libre entrada, precio-aceptantes.\n• Monopolio: 1 vendedor, producto sin sustituto cercano, altas barreras (fija precio o cantidad). Oligopolio: pocos vendedores interdependientes (cártel, colusión).\n• Competencia monopolística: muchos vendedores, producto diferenciado (restaurantes, marcas de ropa).\n• Monopsonio: 1 solo comprador. Fallos: externalidades, bienes públicos, asimetría de información (regulados por Indecopi/organismos supervisores)."
  },
  {
    id: "eco-dinero-bcrp",
    block: "Ciencias Sociales",
    course: "Economía",
    title: "Dinero, inflación, política monetaria y BCRP",
    priority: "Muy alta",
    summary: "• Finalidad constitucional del BCRP: preservar la ESTABILIDAD MONETARIA (controlar la inflación; rango meta 1%–3%). Funciones: regular moneda/crédito, administrar reservas internacionales (RIN), emitir billetes/monedas.\n• Teoría cuantitativa (Fisher): M·V = P·Q. Si sube M (emisión inorgánica) más rápido que Q (producción), sube P (inflación).\n• Política monetaria expansiva: baja tasa de referencia y encaje legal → más dinero circulante. Contractiva: sube tasa/encaje para frenar inflación.\n• Inflación erosiona poder adquisitivo de ingresos fijos y beneficia a deudores con tasa nominal fija."
  },
  {
    id: "eco-tributos-pbi",
    block: "Ciencias Sociales",
    course: "Economía",
    title: "Sistema tributario, PBI y comercio exterior",
    priority: "Alta",
    summary: "• Tributos: Impuestos (sin contraprestación directa: IGV indirecto/regresivo, Impuesto a la Renta directo/progresivo), Contribuciones (EsSalud, ONP) y Tasas (arbitrios, licencias, derechos).\n• PBI (método del gasto): PBI = C + I + G + (X − M). Mide producción final dentro del país (sin importar nacionalidad del productor). PNB mide por nacionales.\n• Balanza comercial = Exportaciones (X) − Importaciones (M). Superávit si X > M; déficit si X < M.\n• Ventaja comparativa (David Ricardo): cada país debe especializarse en producir bienes con menor costo de oportunidad."
  },

  // Filosofía (4)
  {
    id: "fil-historia",
    block: "Ciencias Sociales",
    course: "Filosofía",
    title: "Historia de la filosofía: antigua y moderna",
    priority: "Alta",
    summary: "• Sócrates: mayéutica («solo sé que nada sé»), intelectualismo moral. Platón: dualismo (mundo de las ideas vs. sensible). Aristóteles: hilemorfismo (materia+forma), cuatro causas, zoon politikon.\n• Racionalismo (Descartes): la razón es fuente de conocimiento seguro (ideas innatas, duda metódica, «cogito ergo sum»).\n• Empirismo (Locke, Hume): la experiencia es fuente del conocimiento (mente como «tabula rasa», crítica a la causalidad).\n• Criticismo (Kant): une racionalismo y empirismo («el conocimiento inicia en la experiencia pero no todo procede de ella»; fenómeno vs. noúmeno)."
  },
  {
    id: "fil-gnoseologia-epistemologia",
    block: "Ciencias Sociales",
    course: "Filosofía",
    title: "Gnoseología y epistemología (teoría de la ciencia)",
    priority: "Alta",
    summary: "• Características del conocimiento: objetivo, necesario, universal y fundamentado. Dogmatismo (sí es posible) vs. Escepticismo (duda/imposible).\n• Funciones de la ciencia: describir, explicar, predecir y aplicar. Método científico (Bunge): problema → hipótesis → contrastación → ley/teoría.\n• Popper (falsacionismo): una teoría es científica si puede ser REFUTADA por la experiencia (no basta la verificación inductiva).\n• Kuhn (paradigmas): la ciencia avanza por revoluciones científicas (ciencia normal → anomalías → crisis → nuevo paradigma)."
  },
  {
    id: "fil-logica",
    block: "Ciencias Sociales",
    course: "Filosofía",
    title: "Lógica proposicional y falacias no formales",
    priority: "Alta",
    summary: "• Conectivos: conjunción (p∧q: V si ambas V), disyunción inclusiva (p∨q: F si ambas F), condicional (p→q: solo F si V→F), bicondicional (p↔q: V si iguales).\n• Falacias clave: ad hominem (ataca a la persona), ad verecundiam (apela a falsa autoridad), ad baculum (fuerza/amenaza), ad misericordiam (lástima), ad populum (mayoría/emoción), ad ignorantiam (no se ha probado lo contrario).\n• Ley de De Morgan: ¬(p∧q) ≡ ¬p∨¬q; ¬(p∨q) ≡ ¬p∧¬q."
  },
  {
    id: "fil-etica-axiologia",
    block: "Ciencias Sociales",
    course: "Filosofía",
    title: "Ética, moral y axiología",
    priority: "Media",
    summary: "• Moral: conjunto de normas concretas vigentes en una sociedad. Ética: reflexión filosófica crítica sobre la moral.\n• Ética deontológica (Kant): imperativo categórico (obra por deber, no por inclinación o consecuencia). Utilitarismo (Bentham, Mill): maximizar la mayor felicidad para el mayor número.\n• Axiología (valores): características = polaridad (bueno/malo), jerarquía (superiores/inferiores), grado (intensidad) y objetividad/subjetividad.\n• Persona moral: debe poseer conciencia moral y libertad moral para asumir responsabilidad."
  }
];
