// Banco DECO: Bloque Ciencias Naturales (26 preguntas: 10 Biología, 10 Química, 6 Física)
window.UNMSM_Q_CIENCIAS = [
  // ---------- BIOLOGÍA (10) ----------
  {
    id: "bio-q01",
    block: "Ciencias Naturales",
    course: "Biología",
    topic: "Citología y transporte",
    question: "Un estudiante coloca eritrocitos humanos en un tubo de ensayo con una solución acuosa al 3 % de NaCl (muy concentrada respecto al plasma fisiológico 0.9 %). Al observar al microscopio después de unos minutos, los glóbulos rojos se verán:",
    options: [
      "Turgentes por ingreso masivo de Na⁺ vía difusión simple.",
      "Lizados (hemólisis) por entrada rápida de agua.",
      "Crenados (arrugados) por salida neta de agua hacia el medio hipertónico.",
      "Sin ningún cambio morfológico por poseer pared celular de celulosa.",
      "Dividiéndose activamente por mitosis para compensar el estrés."
    ],
    answer: 2,
    rule: "Ósmosis: el agua siempre se mueve desde el medio de menor concentración de solutos (hipotónico) al de mayor concentración (hipertónico).",
    explanation: "La solución al 3 % de NaCl es hipertónica frente al citoplasma del eritrocito (0.9 %). Por ósmosis sale agua de la célula, produciendo deshidratación y crenación.",
    distractors: "B ocurre en un medio hipotónico (ej. agua destilada). D es falso porque las células animales carecen de pared celular. E es imposible: el eritrocito maduro carece de núcleo."
  },
  {
    id: "bio-q02",
    block: "Ciencias Naturales",
    course: "Biología",
    topic: "Biomoléculas",
    question: "Durante una investigación bioquímica se analiza una muestra de ARN mensajero maduro y se halla 24 % de uracilo (U). Si en cambio se analizara una molécula de ADN de doble hélice donde la adenina (A) representa el 22 %, ¿qué porcentaje de citosina (C) contiene dicho ADN?",
    options: [
      "22 %",
      "24 %",
      "28 %",
      "44 %",
      "56 %"
    ],
    answer: 2,
    rule: "Regla de Chargaff (ADN bicatenario): %A = %T y %G = %C, además %A + %T + %G + %C = 100 %.",
    explanation: "En el ADN de doble hélice: A = 22 %, entonces T = 22 %. Juntos suman 44 %. Queda 100 % − 44 % = 56 % para repartir equitativamente entre G y C: C = 56 % / 2 = 28 %.",
    distractors: "24 % confunde los datos del ARN monocatenario (donde Chargaff no aplica). 56 % olvida dividir entre 2."
  },
  {
    id: "bio-q03",
    block: "Ciencias Naturales",
    course: "Biología",
    topic: "Metabolismo celular",
    question: "En la fotosíntesis oxigénica realizada por las plantas, la fotólisis del agua que libera O₂ a la atmósfera y la fijación de CO₂ catalizada por la enzima RuBisCO ocurren, respectivamente, en:",
    options: [
      "Estroma y membrana externa del cloroplasto.",
      "Tilacoides (grana) y estroma del cloroplasto.",
      "Matriz mitocondrial y cresta mitocondrial.",
      "Citosol y retículo endoplasmático liso.",
      "Estroma y luz de los tilacoides."
    ],
    answer: 1,
    rule: "Fase luminosa (fotólisis H₂O → O₂, ATP, NADPH) en tilacoides; Fase oscura (Calvin/RuBisCO) en estroma.",
    explanation: "La etapa dependiente de la luz ocurre en las membranas tilacoidales, donde el fotosistema II rompe la molécula de agua liberando O₂. Luego, en el estroma, el ciclo de Calvin fija CO₂ mediante la enzima RuBisCO.",
    distractors: "E invierte el orden pedido. C corresponde a la respiración celular aeróbica en mitocondrias."
  },
  {
    id: "bio-q04",
    block: "Ciencias Naturales",
    course: "Biología",
    topic: "Dogma central",
    question: "Durante la replicación semiconservativa del ADN en la fase S del ciclo celular, la enzima encargada de unir covalentemente los fragmentos de Okazaki en la hebra rezagada es la:",
    options: [
      "Helicasa",
      "ADN ligasa",
      "ARN polimerasa II",
      "Primasa",
      "Topoisomerasa"
    ],
    answer: 1,
    rule: "Funciones enzimáticas: helicasa abre, primasa sintetiza cebador, ADN pol III elonga (5'→3'), ligasa une fragmentos.",
    explanation: "La hebra rezagada se sintetiza de manera discontinua en fragmentos de Okazaki. Una vez reemplazados los cebadores por ADN, la ADN ligasa forma los enlaces fosfodiéster para sellar las muescas.",
    distractors: "Helicasa rompe puentes de hidrógeno; ARN pol II transcribe ADN a ARNm; primasa crea el cebador; topoisomerasa alivia la tensión del superenrollamiento."
  },
  {
    id: "bio-q05",
    block: "Ciencias Naturales",
    course: "Biología",
    topic: "Mitosis y meiosis",
    question: "El entrecruzamiento genético (crossing-over), proceso fundamental que incrementa la variabilidad genética entre los gametos, ocurre específicamente durante la:",
    options: [
      "Metafase mitótica",
      "Anafase II meiótica",
      "Profase I — subetapa Paquiteno",
      "Telofase I meiótica",
      "Interfase — etapa G₂"
    ],
    answer: 2,
    rule: "Profase I: Le-Ci-Pa-Di-Di (Leptoteno, Cigoteno/sinapsis, Paquiteno/crossing-over, Diploteno/quiasmas, Diacinesis).",
    explanation: "En el paquiteno de la profase I los cromosomas homólogos apareados (tétradas) intercambian segmentos de ADN entre cromátidas no hermanas, generando recombinación genética.",
    distractors: "En la mitosis no ocurre crossing-over. Anafase II separa cromátidas hermanas ya recombinadas."
  },
  {
    id: "bio-q06",
    block: "Ciencias Naturales",
    course: "Biología",
    topic: "Genética mendeliana",
    question: "En una planta, el tallo alto (T) es completamente dominante sobre el tallo enano (t). Si se cruzan dos plantas heterocigotas (Tt × Tt) y se obtienen 200 descendientes, ¿cuántos se espera que sean heterocigotos de tallo alto?",
    options: [
      "25",
      "50",
      "100",
      "150",
      "200"
    ],
    answer: 2,
    rule: "1.ª Ley de Mendel (monohíbrido Aa × Aa): genotipo 1 AA : 2 Aa : 1 aa (50 % heterocigotos).",
    explanation: "Del cruce Tt × Tt resultan: 1/4 TT (50 plantas), 2/4 Tt (100 plantas) y 1/4 tt (50 plantas). Por ello se esperan 100 descendientes heterocigotos.",
    distractors: "150 corresponde al total de fenotipo dominante (TT + Tt), no solo heterocigotos. 50 corresponde a cada homocigoto."
  },
  {
    id: "bio-q07",
    block: "Ciencias Naturales",
    course: "Biología",
    topic: "Genética no mendeliana",
    question: "El daltonismo es una alteración recesiva ligada al cromosoma X. Una mujer portadora (X^D X^d) se casa con un varón de visión normal (X^D Y). ¿Cuál es la probabilidad de que tengan un hijo varón daltónico?",
    options: [
      "0 %",
      "25 %",
      "50 %",
      "75 %",
      "100 %"
    ],
    answer: 1,
    rule: "En herencia ligada al X, evalúa los 4 resultados equiprobables del cuadro de Punnett (2 mujeres y 2 varones).",
    explanation: "Del cruce X^D X^d × X^D Y resultan 4 posibles hijos: X^D X^D (hija normal), X^D X^d (hija portadora), X^D Y (hijo normal) y X^d Y (hijo varón daltónico). Probabilidad = 1/4 = 25 %.",
    distractors: "50 % sería si la pregunta ya asumiera «sabiendo que nace varón». Al decir «tengan un hijo varón daltónico», la probabilidad es sobre todos los descendientes (1/4)."
  },
  {
    id: "bio-q08",
    block: "Ciencias Naturales",
    course: "Biología",
    topic: "Sistemas del cuerpo humano",
    question: "En la fisiología respiratoria, aproximadamente el 70 % del dióxido de carbono (CO₂) producido por los tejidos es transportado en la sangre hacia los pulmones bajo la forma de:",
    options: [
      "Gas libre disuelto únicamente en las plaquetas.",
      "Ión bicarbonato (HCO₃⁻) en el plasma sanguíneo.",
      "Oxihemoglobina unida al grupo hemo.",
      "Ácido láctico unido a albúmina.",
      "Carboxihemoglobina irreversible."
    ],
    answer: 1,
    rule: "Transporte de CO₂: ~70 % bicarbonato (HCO₃⁻), ~23 % carbaminohemoglobina, ~7 % disuelto en plasma.",
    explanation: "Dentro del eritrocito la anhidrasa carbónica convierte CO₂ + H₂O en H₂CO₃, que se disocia en H⁺ + HCO₃⁻; el bicarbonato sale al plasma para su transporte mayoritario.",
    distractors: "C transporta O₂. E corresponde a la intoxicación por monóxido de carbono (CO)."
  },
  {
    id: "bio-q09",
    block: "Ciencias Naturales",
    course: "Biología",
    topic: "Sistema circulatorio y excretor",
    question: "Un paciente presenta deshidratación severa tras un episodio de diarrea intensa. Para ahorrar agua y evitar una caída brusca de la volemia, ¿qué hormona aumenta su secreción sobre los túbulos colectores del nefrón?",
    options: [
      "Insulina",
      "Glucagón",
      "Hormona antidiurética (ADH / vasopresina)",
      "Calcitonina",
      "Oxitocina"
    ],
    answer: 2,
    rule: "ADH (producida en hipotálamo, liberada en neurohipófisis) inserta acuaporinas en el túbulo colector → reabsorbe agua.",
    explanation: "Al elevarse la osmolaridad plasmática por deshidratación, la neurohipófisis libera ADH, lo que aumenta la permeabilidad al agua en los túbulos colectores y produce una orina más concentrada.",
    distractors: "Insulina y glucagón regulan glucemia; calcitonina regula calcio sérico; oxitocina actúa en parto y eyección láctea."
  },
  {
    id: "bio-q10",
    block: "Ciencias Naturales",
    course: "Biología",
    topic: "Inmunidad",
    question: "Tras la mordedura de un perro sospechoso de rabia, además de la vacunación, al paciente se le administra inmunoglobulina antirrábica (anticuerpos ya formados) alrededor de la herida. Este tipo de protección se clasifica como inmunidad:",
    options: [
      "Innata celular",
      "Activa natural",
      "Activa artificial",
      "Pasiva artificial",
      "Pasiva natural"
    ],
    answer: 3,
    rule: "Pasiva = recibe anticuerpos listos (sin memoria). Artificial = intervención médica (suero/inmunoglobulina).",
    explanation: "Administrar anticuerpos preformados brinda protección inmediata sin que el propio sistema inmune los elabore: es inmunidad pasiva artificial (a diferencia de la vacuna, que es activa artificial).",
    distractors: "Pasiva natural ocurre con anticuerpos maternos (IgG placentaria o IgA en leche). Activa natural se genera tras padecer la infección."
  },

  // ---------- QUÍMICA (10) ----------
  {
    id: "qui-q01",
    block: "Ciencias Naturales",
    course: "Química",
    topic: "Estructura atómica y números cuánticos",
    question: "El hierro (Fe, Z = 26) cumple un rol esencial en el grupo hemo de la hemoglobina bajo la forma de catión ferroso (Fe²⁺). ¿Cuántos electrones desapareados presenta el ion Fe²⁺ en su estado basal?",
    options: [
      "0",
      "2",
      "3",
      "4",
      "5"
    ],
    answer: 3,
    rule: "En cationes de transición se retiran primero los electrones de la capa de mayor nivel (n), es decir, 4s antes que 3d.",
    explanation: "Fe (Z=26): [Ar] 4s² 3d⁶. Al perder 2 e⁻ se vacían los dos del subnivel 4s → Fe²⁺: [Ar] 3d⁶. Aplicando la regla de Hund en los 5 orbitales d (↑↓ ↑ ↑ ↑ ↑), quedan 4 electrones desapareados.",
    distractors: "Si se quitaran erróneamente de 3d (quedando 4s² 3d⁴) se confundiría la configuración real. 5 electrones desapareados corresponden al Fe³⁺ (3d⁵)."
  },
  {
    id: "qui-q02",
    block: "Ciencias Naturales",
    course: "Química",
    topic: "Tabla periódica y enlaces",
    question: "Respecto a la molécula del agua (H₂O) y el cloruro de sodio sólido (NaCl), ¿cuál de las siguientes proposiciones es correcta?",
    options: [
      "El NaCl conduce bien la corriente eléctrica en estado sólido.",
      "Entre moléculas de agua predominan las fuerzas puente de hidrógeno.",
      "El enlace O–H en el agua es típicamente iónico.",
      "El NaCl presenta bajo punto de fusión debido a enlaces covalentes apolares.",
      "El agua es una molécula apolar lineal."
    ],
    answer: 1,
    rule: "Puente de hidrógeno ocurre cuando H está unido directamente a F, O o N.",
    explanation: "La alta electronegatividad del oxígeno y la geometría angular polar del H₂O permiten formar puentes de hidrógeno intermoleculares, responsables de su alto punto de ebullición.",
    distractors: "A es falsa: los iones en NaCl sólido están fijos en la red (solo conduce fundido o en solución). C y D confunden enlace iónico con covalente."
  },
  {
    id: "qui-q03",
    block: "Ciencias Naturales",
    course: "Química",
    topic: "Nomenclatura inorgánica",
    question: "En la práctica de laboratorio se neutraliza ácido sulfúrico (H₂SO₄) con hidróxido de calcio [Ca(OH)₂]. ¿Cuál es el nombre y la fórmula de la sal oxisal neutra que se forma?",
    options: [
      "Sulfito de calcio — CaSO₃",
      "Sulfuro de calcio — CaS",
      "Sulfato de calcio — CaSO₄",
      "Sulfato ácido de calcio — Ca(HSO₄)₂",
      "Bisulfito de calcio — Ca(HSO₃)₂"
    ],
    answer: 2,
    rule: "Ácido «-ico» → sal «-ato» («pico de pato»); ácido «-oso» → sal «-ito».",
    explanation: "H₂SO₄ (S con estado de oxidación +6, terminación -ico) aporta el anión sulfato SO₄²⁻, que se une al Ca²⁺ para dar CaSO₄ (sulfato de calcio).",
    distractors: "Sulfito deriva del H₂SO₃ (+4); sulfuro deriva del hidrácido H₂S (−2); sulfato ácido no es una sal neutra."
  },
  {
    id: "qui-q04",
    block: "Ciencias Naturales",
    course: "Química",
    topic: "Estequiometría y reactivo limitante",
    question: "En un reactor cerrado se mezclan 6 mol de H₂(g) y 2 mol de O₂(g) para sintetizar agua según: 2 H₂(g) + O₂(g) → 2 H₂O(g). Si la reacción tiene 100 % de rendimiento, ¿cuántos gramos de agua se obtienen? (Masas molares: H = 1, O = 16 g/mol)",
    options: [
      "36 g",
      "54 g",
      "72 g",
      "108 g",
      "144 g"
    ],
    answer: 2,
    rule: "Reactivo limitante (RL) = menor cociente (moles disponibles / coeficiente estequiométrico).",
    explanation: "H₂: 6/2 = 3. O₂: 2/1 = 2 (RL = O₂). Por cada 1 mol de O₂ se forman 2 mol de H₂O, así que 2 mol de O₂ producen 4 mol de H₂O. Masa = 4 × 18 g/mol = 72 g.",
    distractors: "108 g calcula erróneamente usando los 6 mol de H₂ (el reactivo en exceso; sobran 2 mol de H₂)."
  },
  {
    id: "qui-q05",
    block: "Ciencias Naturales",
    course: "Química",
    topic: "Estado gaseoso",
    question: "Un tanque contiene 2 mol de oxígeno gaseoso ideal a 27 °C y 1.23 atm de presión. ¿Qué volumen ocupa dicho gas? (Considere R = 0.082 atm·L/mol·K)",
    options: [
      "20 L",
      "24.6 L",
      "30 L",
      "40 L",
      "49.2 L"
    ],
    answer: 3,
    rule: "Ecuación universal: P·V = R·T·n, con T en Kelvin (K = °C + 273).",
    explanation: "T = 27 + 273 = 300 K. V = (n·R·T) / P = (2 × 0.082 × 300) / 1.23 = 49.2 / 1.23 = 40 L.",
    distractors: "49.2 L olvida dividir entre la presión. Si usas 27 °C en lugar de Kelvin obtienes un valor erróneo."
  },
  {
    id: "qui-q06",
    block: "Ciencias Naturales",
    course: "Química",
    topic: "Soluciones y dilución",
    question: "Se toman 200 mL de una solución de ácido sulfúrico (H₂SO₄) 3 M y se le agrega agua destilada hasta completar un volumen final de 600 mL. ¿Cuál es la NORMALIDAD (N) de la nueva solución diluida?",
    options: [
      "0.5 N",
      "1.0 N",
      "1.5 N",
      "2.0 N",
      "6.0 N"
    ],
    answer: 3,
    rule: "Dilución: M₁·V₁ = M₂·V₂ y Normalidad N = M · θ (para H₂SO₄, θ = 2).",
    explanation: "Primero hallamos la molaridad final: 3 × 200 = M₂ × 600 → M₂ = 1.0 M. Luego N = M₂ × θ = 1.0 × 2 = 2.0 N.",
    distractors: "1.0 N confunde molaridad con normalidad al omitir θ = 2 para el ácido diprótico H₂SO₄."
  },
  {
    id: "qui-q07",
    block: "Ciencias Naturales",
    course: "Química",
    topic: "Cinética y equilibrio químico",
    question: "Considera la síntesis industrial de Haber-Bosch en equilibrio:\nN₂(g) + 3 H₂(g) ⇌ 2 NH₃(g)   ΔH = −92 kJ/mol\n\nSegún el principio de Le Chatelier, ¿qué par de cambios desplazará el equilibrio hacia la formación de MÁS amoniaco (NH₃)?",
    options: [
      "Disminuir la presión y aumentar la temperatura.",
      "Aumentar la presión y disminuir la temperatura.",
      "Agregar únicamente un catalizador sólido y reducir la presión.",
      "Retirar N₂ y aumentar la temperatura.",
      "Aumentar el volumen del reactor y retirar H₂."
    ],
    answer: 1,
    rule: "↑P desplaza hacia menos moles gaseosos; ↓T favorece el sentido exotérmico (ΔH < 0).",
    explanation: "En reactantes hay 4 moles gaseosos (1+3) y en productos solo 2; subir la presión favorece los productos. Al ser exotérmica (ΔH < 0), bajar la temperatura desplaza hacia la derecha.",
    distractors: "Un catalizador solo acelera la llegada al equilibrio sin desplazarlo. Retirar reactantes desplaza a la izquierda."
  },
  {
    id: "qui-q08",
    block: "Ciencias Naturales",
    course: "Química",
    topic: "Ácidos-bases y pH",
    question: "¿Cuál es el pH y el pOH, respectivamente, de una solución acuosa diluida de HCl 0.01 M a 25 °C? (Considere ionización completa)",
    options: [
      "pH = 1 ; pOH = 13",
      "pH = 2 ; pOH = 12",
      "pH = 12 ; pOH = 2",
      "pH = 0.01 ; pOH = 13.99",
      "pH = 3 ; pOH = 11"
    ],
    answer: 1,
    rule: "Ácido fuerte monoprótico: [H⁺] = M; pH = −log[H⁺]; pH + pOH = 14 (a 25 °C).",
    explanation: "Como HCl es ácido fuerte: [H⁺] = 0.01 M = 10⁻² M. Entonces pH = −log(10⁻²) = 2 y pOH = 14 − 2 = 12.",
    distractors: "C invierte pH y pOH (correspondería a una base fuerte como NaOH 0.01 M)."
  },
  {
    id: "qui-q09",
    block: "Ciencias Naturales",
    course: "Química",
    topic: "Electroquímica",
    question: "Se realiza la electrólisis de una solución acuosa de sulfato cúprico (CuSO₄) aplicando una corriente constante de 9.65 A durante 1000 segundos. ¿Qué masa de cobre metálico se deposita en el cátodo? (M_Cu = 64 g/mol; 1 F = 96 500 C/mol e⁻)",
    options: [
      "1.6 g",
      "3.2 g",
      "6.4 g",
      "12.8 g",
      "32.0 g"
    ],
    answer: 1,
    rule: "1.ª Ley de Faraday: m = (M_eq · I · t) / 96 500, con M_eq = M / θ.",
    explanation: "En CuSO₄ el ion es Cu²⁺ (θ = 2), luego M_eq = 64 / 2 = 32 g/eq. Reemplazando: m = (32 × 9.65 × 1000) / 96 500 = 32 × 0.1 = 3.2 g.",
    distractors: "6.4 g olvida dividir la masa molar del cobre entre θ = 2 (equivalentes por mol)."
  },
  {
    id: "qui-q10",
    block: "Ciencias Naturales",
    course: "Química",
    topic: "Química orgánica",
    question: "En la molécula del etino o acetileno (H−C≡C−H), ¿qué hibridación presentan los átomos de carbono y cuántos enlaces sigma (σ) y pi (π) posee en total la molécula?",
    options: [
      "sp³; 5 σ y 0 π",
      "sp²; 4 σ y 1 π",
      "sp; 3 σ y 2 π",
      "sp; 2 σ y 3 π",
      "sp²; 3 σ y 2 π"
    ],
    answer: 2,
    rule: "Simple = 1σ (sp³); doble = 1σ + 1π (sp²); triple = 1σ + 2π (sp).",
    explanation: "Cada enlace simple C−H es 1σ (2 en total) y el enlace triple C≡C aporta 1σ + 2π. Total: 3 enlaces σ y 2 enlaces π. El carbono con triple enlace tiene hibridación sp (180°, lineal).",
    distractors: "B corresponde al eteno (C₂H₄ con doble enlace, aunque tendría 5σ y 1π). D invierte σ y π."
  },

  // ---------- FÍSICA (6) ----------
  {
    id: "fis-q01",
    block: "Ciencias Naturales",
    course: "Física",
    topic: "Cinemática (MRUV)",
    question: "Un móvil parte del reposo y acelera uniformemente a razón de 4 m/s² durante 5 segundos en una pista recta. ¿Qué distancia recorre y qué rapidez alcanza al finalizar dicho intervalo?",
    options: [
      "20 m y 20 m/s",
      "25 m y 10 m/s",
      "50 m y 20 m/s",
      "100 m y 20 m/s",
      "50 m y 40 m/s"
    ],
    answer: 2,
    rule: "MRUV (v₀ = 0): d = ½a·t² y v_f = a·t.",
    explanation: "d = ½(4)(5²) = 2 × 25 = 50 m. La rapidez final es v_f = 4 × 5 = 20 m/s.",
    distractors: "100 m olvida el factor ½ de la fórmula de distancia. 20 m multiplica a·t en lugar de usar la fórmula cuadrática."
  },
  {
    id: "fis-q02",
    block: "Ciencias Naturales",
    course: "Física",
    topic: "Dinámica y rozamiento",
    question: "Un bloque de 5 kg se desliza horizontalmente bajo la acción de una fuerza horizontal constante de 35 N. Si el coeficiente de rozamiento cinético entre el bloque y el piso es μ_k = 0.2 (g = 10 m/s²), ¿cuál es la aceleración del bloque?",
    options: [
      "3 m/s²",
      "4 m/s²",
      "5 m/s²",
      "7 m/s²",
      "9 m/s²"
    ],
    answer: 2,
    rule: "2.ª Ley de Newton: F − f_k = m·a, donde f_k = μ_k·N.",
    explanation: "Como no hay movimiento vertical, N = mg = 5×10 = 50 N. Luego f_k = 0.2 × 50 = 10 N. Aplicando Newton: a = (35 − 10) / 5 = 25 / 5 = 5 m/s².",
    distractors: "7 m/s² omite restar la fricción cinética (35/5)."
  },
  {
    id: "fis-q03",
    block: "Ciencias Naturales",
    course: "Física",
    topic: "Trabajo y energía",
    question: "Se suelta una esfera de 2 kg desde el reposo en la parte superior de una rampa curva completamente lisa a 20 m de altura. Despreciando el rozamiento con el aire (g = 10 m/s²), ¿con qué rapidez llega a la base?",
    options: [
      "10 m/s",
      "14 m/s",
      "20 m/s",
      "28 m/s",
      "40 m/s"
    ],
    answer: 2,
    rule: "Conservación de la energía mecánica: mgh = ½mv² → v = √(2gh).",
    explanation: "La energía potencial inicial (2×10×20 = 400 J) se transforma íntegramente en energía cinética: v = √(2 × 10 × 20) = √400 = 20 m/s.",
    distractors: "40 m/s olvida sacar raíz cuadrada o confunde con g·h/5."
  },
  {
    id: "fis-q04",
    block: "Ciencias Naturales",
    course: "Física",
    topic: "Hidrostática (Arquímedes)",
    question: "Un bloque macizo de madera cuya densidad es 0.6 g/cm³ se coloca en un recipiente con agua (ρ_agua = 1.0 g/cm³) y flota en equilibrio. ¿Qué porcentaje del volumen total del bloque permanece sumergido?",
    options: [
      "30 %",
      "40 %",
      "50 %",
      "60 %",
      "80 %"
    ],
    answer: 3,
    rule: "En flotación (E = W): V_sumergido / V_total = ρ_cuerpo / ρ_líquido.",
    explanation: "Fracción sumergida = 0.6 / 1.0 = 0.6, lo cual equivale al 60 % del volumen total (y el 40 % queda fuera del agua).",
    distractors: "40 % corresponde a la fracción que emerge por encima de la superficie, no la sumergida."
  },
  {
    id: "fis-q05",
    block: "Ciencias Naturales",
    course: "Física",
    topic: "Electrostática (Coulomb)",
    question: "Dos pequeñas esferas con cargas eléctricas iguales q₁ = q₂ = +2 μC se encuentran separadas en el vacío una distancia de 30 cm. ¿Cuál es el módulo de la fuerza de repulsión entre ellas? (k = 9×10⁹ N·m²/C²)",
    options: [
      "0.04 N",
      "0.12 N",
      "0.20 N",
      "0.40 N",
      "4.00 N"
    ],
    answer: 3,
    rule: "Ley de Coulomb: F = k · |q₁q₂| / d² (convertir cm→m y μC→10⁻⁶ C).",
    explanation: "d = 0.3 m (d² = 0.09 = 9×10⁻² m²). F = (9×10⁹)(2×10⁻⁶)(2×10⁻⁶) / (9×10⁻²) = (36×10⁻³) / (9×10⁻²) = 4×10⁻¹ = 0.40 N.",
    distractors: "A y E son errores de potencia de 10 al no pasar 30 cm a metros o μC a coulombs."
  },
  {
    id: "fis-q06",
    block: "Ciencias Naturales",
    course: "Física",
    topic: "Electrodinámica (Ohm)",
    question: "Dos resistores de 6 Ω y 3 Ω están conectados en paralelo, y este conjunto se conecta en serie con un resistor de 4 Ω. Si se aplica una fuente ideal de 24 V a todo el circuito, ¿qué potencia eléctrica total disipa el sistema?",
    options: [
      "24 W",
      "48 W",
      "72 W",
      "96 W",
      "144 W"
    ],
    answer: 3,
    rule: "Paralelo (2 R): R_p = R₁R₂/(R₁+R₂). Ley de Ohm: I = V/R_eq. Potencia: P = V·I = V²/R_eq.",
    explanation: "R_p = (6×3)/(6+3) = 2 Ω. R_eq total = 2 + 4 = 6 Ω. Corriente total: I = 24 / 6 = 4 A. Potencia total: P = V·I = 24 × 4 = 96 W.",
    distractors: "24 W y 48 W surgen de calcular mal la resistencia en paralelo (ej. sumar 6+3+4 = 13 Ω)."
  }
];
