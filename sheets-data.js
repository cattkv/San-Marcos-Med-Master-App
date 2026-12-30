// Biblioteca de Fichas Rápidas (Cheat Sheets) - Listas para copiar a Obsidian en Markdown
window.UNMSM_SHEETS = [
  {
    id: "sheet-formulas-fisica",
    category: "Física",
    title: "Tabla de fórmulas esenciales de Física",
    subtitle: "Cinemática, Dinámica, Energía, Hidrostática, Termodinámica y Electricidad",
    type: "table",
    headers: ["Tema", "Fórmula clave", "Notas / Unidades SI"],
    rows: [
      ["MRUV", "v_f = v_0 ± a·t | d = v_0·t ± ½a·t² | v_f² = v_0² ± 2ad", "m, s, m/s, m/s²"],
      ["Parabólico", "x = v_0 cosθ · t | R_máx = (v_0² sin 2θ) / g", "En H_máx: v_y = 0, v = v_x"],
      ["2.ª Ley de Newton", "ΣF = m · a | f_s,máx = μ_s · N | f_k = μ_k · N", "N = Newton, μ adimensional"],
      ["Trabajo y Energía", "W = F·d·cosθ | Ec = ½mv² | Epg = mgh | Epe = ½kx²", "Joules (J); W_nc = ΔEm"],
      ["Impulso y Momentum", "p = m·v | I = F·Δt = Δp | e = (v₂' − v₁')/(v₁ − v₂)", "Elástico: e=1 | Plástico: e=0"],
      ["Hidrostática", "P_h = ρ·g·h | E = ρ_líq·g·V_sum | F₁/A₁ = F₂/A₂", "Pa; g ≈ 10 m/s² en DECO"],
      ["Calor y 1.ª Ley", "Q = m·c·ΔT | Q = m·L | Q = ΔU + W", "Agua: c=1, L_f=80, L_v=540 cal/g"],
      ["Electrostática", "F = k|q₁q₂|/d² | E = k|Q|/d² | V = kQ/d", "k = 9×10⁹ N·m²/C²"],
      ["Electrodinámica", "V = I·R | R = ρL/A | P = V·I = I²R = V²/R", "Serie: suma R; Paralelo: suma 1/R"],
      ["Electromagnetismo", "B_recto = μ₀I/(2πd) | F = qvB sinθ | ε = −N ΔΦ/Δt", "μ₀ = 4π×10⁻⁷ T·m/A"]
    ]
  },
  {
    id: "sheet-formulas-quimica",
    category: "Química",
    title: "Tabla de fórmulas esenciales de Química",
    subtitle: "Estequiometría, Gases Ideales, Soluciones, pH, Equilibrio y Faraday",
    type: "table",
    headers: ["Tema", "Fórmula clave", "Dato fijo DECO"],
    rows: [
      ["Átomo", "A = Z + n° | Z = p⁺", "Átomo neutro: p⁺ = e⁻"],
      ["Mol y CN", "n = m / M = N / (6.022×10²³)", "En CN (1 atm, 0 °C): 1 mol gas = 22.4 L"],
      ["Gas ideal", "P·V = R·T·n | d = (P·M)/(R·T)", "R = 0.082 (atm·L) | 62.4 (mmHg·L) | T en K"],
      ["Procesos gases", "(P₁V₁)/T₁ = (P₂V₂)/T₂", "Boyle (T cte), Charles (P cte), Gay-Lussac (V cte)"],
      ["Molaridad / Normalidad", "M = n/V(L) = (10·%m·d)/M_sto | N = M·θ", "θ: H⁺, OH⁻, carga catión o e⁻ redox"],
      ["Dilución / Mezcla", "C₁V₁ = C₂V₂ | C_f = (C₁V₁+C₂V₂)/(V₁+V₂)", "Sirve para M o N"],
      ["Equilibrio químico", "Kp = Kc · (R·T)^Δn_gas", "No incluir sólidos ni líquidos puros"],
      ["pH y pOH (25 °C)", "pH = −log[H⁺] | pH + pOH = 14", "Neutralización: N_ác·V_ác = N_base·V_base"],
      ["Celda galvánica", "E°celda = E°red(cátodo) − E°red(ánodo)", "AN OX (ánodo oxida) | RED CAT (cátodo reduce)"],
      ["1.ª Ley Faraday", "m = (M_eq · I · t) / 96 500", "M_eq = M/θ; t en segundos; I en amperios"]
    ]
  },
  {
    id: "sheet-formulas-mate",
    category: "Matemática",
    title: "Tabla de fórmulas esenciales de Matemática",
    subtitle: "Aritmética, Álgebra, Geometría y Trigonometría",
    type: "table",
    headers: ["Área", "Fórmula / Identidad", "Aplicación típica"],
    rows: [
      ["Aritmética", "A·B = MCD·MCM | MA ≥ MG ≥ MH", "Velocidad prom. igual distancia = MH"],
      ["Porcentajes", "D_u = a + b − ab/100 | A_u = a + b + ab/100", "Descuentos y aumentos sucesivos"],
      ["Álgebra", "Δ = b² − 4ac | r₁+r₂ = −b/a | r₁·r₂ = c/a", "Raíces y vértice h = −b/(2a)"],
      ["Logaritmos", "log_b(N)=x ⇔ b^x=N | log_b(a)=log a / log b", "Ecuaciones exponenciales y logarítmicas"],
      ["Geometría (métricas)", "h² = mn | a² = cm | ab = ch | PT² = PA·PB", "Triángulo rectángulo y circunferencia"],
      ["Áreas planas", "A_Δ = √[p(p−a)(p−b)(p−c)] = pr = (ab senθ)/2", "Herón, inradio y forma trigonométrica"],
      ["Sólidos", "V_cyl = πr²h | V_cono = ⅓πr²h | V_esf = ⁴⁄₃πR³", "Poliedros convexos: C + V = A + 2"],
      ["Analítica", "d = |Ax₀+By₀+C|/√(A²+B²) | m₁·m₂ = −1", "Distancia punto-recta y perpendicularidad"],
      ["Trigonometría", "sen²x + cos²x = 1 | sen(2x) = 2senx cosx", "cos(2x) = cos²x − sen²x"],
      ["Leyes triangulares", "a/senA = b/senB = 2R | a² = b²+c²−2bc·cosA", "Resolución de triángulos oblicuángulos"]
    ]
  },
  {
    id: "sheet-mitosis-meiosis",
    category: "Biología",
    title: "Cuadro comparativo: Mitosis vs. Meiosis",
    subtitle: "Diferencias clave más preguntadas en UNMSM Área A",
    type: "table",
    headers: ["Criterio", "Mitosis", "Meiosis"],
    rows: [
      ["Tipo de célula", "Somáticas (crecimiento y reparación)", "Germinales (formación de gametos / esporas)"],
      ["Número de divisiones", "1 división nuclear", "2 divisiones sucesivas (I reduccional, II ecuacional)"],
      ["Células hijas", "2 células diploides (2n) idénticas", "4 células haploides (n) genéticamente distintas"],
      ["Crossing-over", "NO ocurre", "SÍ ocurre en Profase I (Paquiteno)"],
      ["Separación en Anafase", "Cromátidas hermanas", "Anafase I: homólogos | Anafase II: cromátidas hermanas"],
      ["Función biológica", "Crecimiento, regeneración, reproducción asexual", "Variabilidad genética y constancia cromosómica (2n)"]
    ]
  },
  {
    id: "sheet-procariota-eucariota",
    category: "Biología",
    title: "Cuadro comparativo: Célula procariota vs. eucariota",
    subtitle: "Diferencias estructurales, ADN, ribosomas y pared celular",
    type: "table",
    headers: ["Característica", "Procariota (Bacterias/Arqueas)", "Eucariota (Animal/Vegetal/Hongo/Protista)"],
    rows: [
      ["Núcleo definido", "Ausente (ADN libre en nucleoide)", "Presente (envuelto por carioteca doble)"],
      ["Tipo de ADN", "Circular, desnudo (sin histonas)", "Lineal, unido a histonas (cromatina)"],
      ["Organelas membranosas", "Ausentes", "Presentes (mitocondria, Golgi, RE, lisosoma, etc.)"],
      ["Ribosomas", "70S (subunidades 30S y 50S)", "80S (en citosol; 70S en mitocondria/cloroplasto)"],
      ["Pared celular", "Peptidoglucano (mureína) en bacterias", "Celulosa (plantas), quitina (hongos), ausente en animales"],
      ["División celular", "Fisión binaria (amitótica)", "Mitosis y Meiosis (con huso mitótico)"]
    ]
  },
  {
    id: "sheet-enlace-quimico",
    category: "Química",
    title: "Cuadro comparativo: Enlace iónico vs. covalente",
    subtitle: "Propiedades físicas, conductividad y tipo de partículas",
    type: "table",
    headers: ["Propiedad", "Enlace iónico (electrovalente)", "Enlace covalente"],
    rows: [
      ["Elementos participantes", "Metal (baja EN) + No metal (alta EN)", "No metal + No metal"],
      ["Mecanismo electrónico", "Transferencia de electrones (forma cationes y aniones)", "Compartición de pares de electrones"],
      ["Diferencia EN (aprox.)", "ΔEN ≥ 1.7 (referencial; excepción HF)", "ΔEN < 1.7 (polar ≠ 0, apolar = 0)"],
      ["Estado a 25 °C", "Sólidos cristalinos duros y quebradizos", "Gases, líquidos o sólidos moleculares blandos"],
      ["Puntos de fusión/ebullición", "Altos (ej. NaCl: 801 °C)", "Bajos a moderados (excepto redes: diamante, SiO₂)"],
      ["Conductividad eléctrica", "NO conduce sólido; SÍ fundido o disuelto en agua", "No conduce (salvo ácidos/bases fuertes ionizados en agua)"]
    ]
  },
  {
    id: "sheet-acentuacion",
    category: "Lenguaje",
    title: "Cuadro comparativo: Agudas, Graves, Esdrújulas y Sobresdrújulas",
    subtitle: "Reglas generales de tildación + recordatorios diacríticos",
    type: "table",
    headers: ["Clasificación", "Ubicación de sílaba tónica", "¿Cuándo llevan tilde?", "Ejemplos"],
    rows: [
      ["Agudas (oxítonas)", "Última sílaba", "Cuando terminan en N, S o VOCAL", "café, canción, compás | pared, reloj (sin)"],
      ["Graves/Llanas (paroxítonas)", "Penúltima sílaba", "Cuando NO terminan en N, S ni VOCAL", "árbol, lápiz, tórax | examen, tesis (sin)"],
      ["Esdrújulas (proparoxítonas)", "Antepenúltima sílaba", "SIEMPRE (sin excepción)", "médico, célula, química, rápido"],
      ["Sobresdrújulas", "Anterior a la antepenúltima", "SIEMPRE (sin excepción)", "dígaselo, cuéntamelo, rápidamente*"],
      ["Hiato acentual", "Vocal cerrada tónica junto a abierta", "SIEMPRE (rompe la regla general)", "pa-ís, ma-íz, rí-o, bú-ho, a-ta-úd"]
    ]
  },
  {
    id: "sheet-ddhh",
    category: "Educación Cívica",
    title: "Cuadro comparativo: Derechos de 1.ª, 2.ª y 3.ª generación",
    subtitle: "Contexto histórico, titular y ejemplos clave",
    type: "table",
    headers: ["Generación", "Tipo y contexto histórico", "Titular principal", "Ejemplos clave"],
    rows: [
      ["1.ª Generación", "Civiles y políticos (Rev. Francesa, s. XVIII)", "El individuo frente al Estado", "Vida, libertad, igualdad ante la ley, sufragio, debido proceso"],
      ["2.ª Generación", "Económicos, sociales y culturales (s. XX, OIT/ONU)", "El individuo en sociedad (Estado prestacional)", "Salud, educación, trabajo digno, sindicación, seguridad social"],
      ["3.ª Generación", "De solidaridad o colectivos (posguerra / fin s. XX)", "Los pueblos / la humanidad", "Paz, medio ambiente equilibrado, autodeterminación, patrimonio común"]
    ]
  },
  {
    id: "sheet-garantias",
    category: "Educación Cívica",
    title: "Cuadro comparativo: Garantías Constitucionales (Art. 200)",
    subtitle: "Qué derecho protege cada acción y contra qué procede",
    type: "table",
    headers: ["Garantía", "¿Qué protege / contra qué procede?", "Órgano resolutivo final"],
    rows: [
      ["Hábeas Corpus", "Libertad individual y derechos conexos (detención arbitraria, desaparición, tortura)", "Poder Judicial / Tribunal Constitucional"],
      ["Acción de Amparo", "Todos los demás derechos constitucionales (salud, educación, trabajo, propiedad), excepto libertad individual y datos", "Poder Judicial / Tribunal Constitucional"],
      ["Hábeas Data", "Acceso a la información pública y autodeterminación informativa (protección de datos personales)", "Poder Judicial / Tribunal Constitucional"],
      ["Inconstitucionalidad", "Contra normas con rango de ley (leyes, DL, ordenanzas regionales/municipales) que vulneran la Constitución", "Directo ante Tribunal Constitucional"],
      ["Acción Popular", "Contra normas infralegales (reglamentos, decretos supremos, resoluciones) que violan ley o Constitución", "Poder Judicial (Salas/Corte Suprema)"],
      ["Acción de Cumplimiento", "Contra autoridad o funcionario renuente a acatar una norma legal o acto administrativo firme", "Poder Judicial / Tribunal Constitucional"]
    ]
  },
  {
    id: "sheet-timeline-hp",
    category: "Historia del Perú",
    title: "Línea de tiempo rápida: Historia del Perú",
    subtitle: "Desde el Poblamiento y Chavín hasta fines del siglo XX",
    type: "timeline",
    items: [
      { date: "~1200–200 a. C.", text: "Horizonte Temprano: Chavín (síntesis cultural, teocracia) y Paracas (mantos y trepanaciones)." },
      { date: "200 a. C.–600 d. C.", text: "Intermedio Temprano: Moche (Señor de Sipán, huacos retrato) y Nazca (líneas y galerías filtrantes)." },
      { date: "600–1100 d. C.", text: "Horizonte Medio: Tiahuanaco (control de pisos ecológicos) y Wari (primer imperio andino, red vial)." },
      { date: "1100–1438", text: "Intermedio Tardío: Chimú (Chan Chan), Chincha (comercio), Chachapoyas y reinos aymaras." },
      { date: "1438–1532", text: "Horizonte Tardío: Tahuantinsuyo (expansión con Pachacútec, Túpac Yupanqui, Huayna Cápac)." },
      { date: "1542–1821", text: "Virreinato del Perú: Reformas toledanas (s. XVI) y Reformas Borbónicas (s. XVIII); rebelión de Túpac Amaru II (1780)." },
      { date: "1821–1824", text: "Independencia: San Martín (1821), Junín y Ayacucho con Bolívar (1824)." },
      { date: "1845–1872", text: "Prosperidad Falaz (Era del Guano): Castilla, consignaciones y Contrato Dreyfus." },
      { date: "1879–1883", text: "Guerra del Pacífico (Salitre): Combate de Angamos, campañas terrestres, Tratado de Ancón." },
      { date: "1919–1930", text: "Oncenio de Leguía: Patria Nueva, empréstitos de EE. UU., Ley Vial, surgen APRA y PSP." },
      { date: "1968–1980", text: "Gobierno Revolucionario de las FF. AA.: Velasco (Reforma Agraria, nacionalizaciones) y Morales Bermúdez." },
      { date: "1980–2000", text: "Retorno democrático, hiperinflación (1985–90), violencia terrorista y reformas neoliberales/Constitución de 1993." }
    ]
  },
  {
    id: "sheet-timeline-hu",
    category: "Historia Universal",
    title: "Línea de tiempo rápida: Historia Universal",
    subtitle: "Hitos de Edad Antigua, Media, Moderna y Contemporánea",
    type: "timeline",
    items: [
      { date: "s. V a. C.", text: "Grecia clásica: Siglo de Pericles en Atenas, Guerras Médicas y del Peloponeso." },
      { date: "27 a. C.–476 d. C.", text: "Imperio Romano: Pax Romana, Edicto de Milán (313), caída de Roma de Occidente (476)." },
      { date: "ss. IX–XIII", text: "Feudalismo europeo, vasallaje/servidumbre y Cruzadas (renacimiento comercial)." },
      { date: "s. XV–XVI", text: "Humanismo, Renacimiento, imprenta, Reforma Protestante (Lutero, 1517) y expansión europea (1492)." },
      { date: "1760–1830", text: "1.ª Revolución Industrial en Inglaterra (vapor, carbón, textil, proletariado)." },
      { date: "1789–1799", text: "Revolución Francesa: Declaración de Derechos, fin del absolutismo, ascenso de Napoleón." },
      { date: "1870–1914", text: "2.ª Revolución Industrial, Paz Armada e Imperialismo colonial en África y Asia." },
      { date: "1914–1918", text: "Primera Guerra Mundial, Revolución Rusa (1917) y Tratado de Versalles (1919)." },
      { date: "1929–1939", text: "Crack de 1929 (Gran Depresión) y ascenso de fascismo y nazismo." },
      { date: "1939–1945", text: "Segunda Guerra Mundial, Holocausto, bombas atómicas y creación de la ONU." },
      { date: "1947–1991", text: "Guerra Fría: mundo bipolar (OTAN vs. Pacto de Varsovia), Corea, Cuba, Vietnam y caída de la URSS (1991)." }
    ]
  },
  {
    id: "sheet-8-regiones",
    category: "Geografía",
    title: "Cuadro de las 8 Regiones Naturales (Javier Pulgar Vidal)",
    subtitle: "Altitud, relieve, clima, flora/fauna y ciudades representativas",
    type: "table",
    headers: ["Región (Toponimia)", "Altitud (m s. n. m.)", "Clima / Relieve clave", "Flora / Fauna / Ciudades"],
    rows: [
      ["Chala (Costa)", "0 – 500", "Árido subtropical (centro/sur) y semitropical (norte); valles, pampas, tablazos", "Algarrobo, caña brava; aves guaneras; Lima, Trujillo, Piura, Ica"],
      ["Yunga (valle cálido)", "500 – 2 300 (mar.) / 1 000 – 2 300 (fluv.)", "Cálido y soleado; quebradas, huaycos, valles estrechos", "Molle, sábila, frutales (chirimoya, lúcuma); Chosica, Tacna, Huánuco"],
      ["Quechua (templado)", "2 300 – 3 500", "Mejor clima del mundo (templado seco); valles interandinos", "Maíz, aliso, retama; zorzal gris; Cusco, Arequipa, Huancayo, Cajamarca"],
      ["Suni (tierras altas)", "3 500 – 4 000", "Frío seco, heladas; quebradas y laderas escarpadas", "Queñual, cantuta, quinua, maca; zorro andino; Puno, Huancavelica, Juliaca"],
      ["Puna (soroche)", "4 000 – 4 800", "Frígido; mesetas/altiplanos y lagunas altoandinas", "Ichu, totora, puya Raimondi; llama, alpaca, vicuña; Cerro de Pasco, Junín"],
      ["Janca (blanco)", "> 4 800", "Glacial; cumbres nevadas y precipicios", "Yareta, líquenes; cóndor andino; sin ciudades permanentes (Huascarán)"],
      ["Rupa-Rupa (caliente)", "400 – 1 000 (oriental)", "Tropical muy lluvioso; pongos, cavernas y valles longitudinales", "Árbol del pan, café, cacao; gallito de las rocas; Tingo María, Oxapampa, Jaén"],
      ["Omagua (peces de agua dulce)", "80 – 400 (oriental)", "Tropical cálido húmedo; tahuampas, restingas, altos y filos", "Caoba, cedro, aguaje; paiche, delfín rosado; Iquitos, Pucallpa, Tarapoto"]
    ]
  }
];
