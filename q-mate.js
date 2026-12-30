// Banco DECO: Bloque Matemática (12 preguntas: 3 Aritmética, 3 Álgebra, 3 Geometría, 3 Trigonometría)
window.UNMSM_Q_MATE = [
  {
    id: "mat-q01",
    block: "Matemática",
    course: "Aritmética",
    topic: "Porcentajes",
    question: "Una librería ofrece un libro de anatomía con un precio fijado de S/ 500. Por campaña universitaria aplica dos descuentos sucesivos del 20 % y 25 %. ¿Cuál es el descuento único equivalente y cuánto paga finalmente el estudiante?",
    options: [
      "45 % y S/ 275",
      "40 % y S/ 300",
      "35 % y S/ 325",
      "42 % y S/ 290",
      "38 % y S/ 310"
    ],
    answer: 1,
    rule: "Descuento único sucesivo: D_u = a + b − (a·b)/100.",
    explanation: "D_u = 20 + 25 − (20×25)/100 = 45 − 5 = 40 %. El estudiante paga el 60 % de S/ 500: 0.60 × 500 = S/ 300.",
    distractors: "A suma erróneamente ambos porcentajes (20 + 25 = 45 %), error clásico en descuentos sucesivos."
  },
  {
    id: "mat-q02",
    block: "Matemática",
    course: "Aritmética",
    topic: "Promedios",
    question: "Un autobús cubre el tramo de ida de Lima a Cañete a 60 km/h y regresa exactamente por la misma ruta a 40 km/h. ¿Cuál fue su rapidez promedio en todo el viaje de ida y vuelta?",
    options: [
      "45 km/h",
      "48 km/h",
      "50 km/h",
      "52 km/h",
      "54 km/h"
    ],
    answer: 1,
    rule: "Para distancias iguales en ida y vuelta, la velocidad promedio es la Media Armónica (MH) = 2ab/(a+b).",
    explanation: "MH = (2 × 60 × 40) / (60 + 40) = 4800 / 100 = 48 km/h.",
    distractors: "50 km/h es la media aritmética simple, válida solo cuando los TIEMPOS (no las distancias) son iguales."
  },
  {
    id: "mat-q03",
    block: "Matemática",
    course: "Aritmética",
    topic: "MCD y MCM",
    question: "Si el MCD de dos números enteros positivos A y B es 12 y su MCM es 180, además se sabe que A = 36, ¿cuál es el valor de B?",
    options: [
      "48",
      "54",
      "60",
      "72",
      "90"
    ],
    answer: 2,
    rule: "Propiedad fundamental para dos números: A · B = MCD(A,B) · MCM(A,B).",
    explanation: "36 · B = 12 · 180 → B = (12 × 180) / 36 = 180 / 3 = 60. (Verificación: MCD(36,60)=12 y MCM(36,60)=180).",
    distractors: "48 y 72 no dan MCM = 180 con 36 (darían 144 y 72 respectivamente)."
  },
  {
    id: "mat-q04",
    block: "Matemática",
    course: "Álgebra",
    topic: "Funciones cuadráticas",
    question: "La utilidad mensual (en cientos de soles) de un pequeño laboratorio al producir x lotes de reactivos está modelada por U(x) = −2x² + 40x − 100. ¿Cuántos lotes debe producir para obtener la utilidad máxima y cuál es dicha utilidad?",
    options: [
      "10 lotes; 100 cientos de soles",
      "20 lotes; 100 cientos de soles",
      "10 lotes; 200 cientos de soles",
      "15 lotes; 50 cientos de soles",
      "5 lotes; 150 cientos de soles"
    ],
    answer: 0,
    rule: "Para f(x) = ax² + bx + c con a < 0, el máximo se halla en el vértice h = −b/(2a) y k = f(h).",
    explanation: "h = −40 / (2×(−2)) = 10 lotes. Evaluando: U(10) = −2(100) + 40(10) − 100 = −200 + 400 − 100 = 100 cientos de soles.",
    distractors: "B confunde h = −b/a. C olvida restar el término independiente −100."
  },
  {
    id: "mat-q05",
    block: "Matemática",
    course: "Álgebra",
    topic: "Logaritmos",
    question: "Halla la solución real de la ecuación logarítmica:\nlog₂(x − 1) + log₂(x − 3) = 3",
    options: [
      "x = −1",
      "x = 3",
      "x = 4",
      "x = 5",
      "x = 7"
    ],
    answer: 3,
    rule: "log_b(A) + log_b(B) = log_b(AB) y validar SIEMPRE que cada argumento sea > 0.",
    explanation: "Restricción de dominio: x > 3. Agrupando: log₂[(x−1)(x−3)] = 3 → (x−1)(x−3) = 2³ = 8 → x² − 4x − 5 = 0 → (x−5)(x+1) = 0. Como x > 3, la única solución válida es x = 5.",
    distractors: "x = −1 satisface la cuadrática pero NO el dominio de los logaritmos."
  },
  {
    id: "mat-q06",
    block: "Matemática",
    course: "Álgebra",
    topic: "Teorema del resto",
    question: "¿Cuál es el residuo de dividir el polinomio P(x) = x³ − 2x² + 5x − 3 entre (x − 2)?",
    options: [
      "3",
      "5",
      "7",
      "9",
      "11"
    ],
    answer: 2,
    rule: "Teorema del resto: el residuo de dividir P(x) entre (x − a) es R = P(a).",
    explanation: "Igualamos x − 2 = 0 → x = 2. Evaluamos: P(2) = 2³ − 2(2²) + 5(2) − 3 = 8 − 8 + 10 − 3 = 7.",
    distractors: "Un error de signo al evaluar −2(4) o −3 lleva a 3 o 11."
  },
  {
    id: "mat-q07",
    block: "Matemática",
    course: "Geometría",
    topic: "Relaciones métricas y áreas",
    question: "En un triángulo rectángulo, la altura relativa a la hipotenusa divide a esta en dos proyecciones que miden 4 cm y 9 cm. ¿Cuál es el área de dicho triángulo?",
    options: [
      "26 cm²",
      "36 cm²",
      "39 cm²",
      "52 cm²",
      "78 cm²"
    ],
    answer: 2,
    rule: "h² = m · n y Área = (c · h) / 2, donde c = m + n.",
    explanation: "Hipotenusa c = 4 + 9 = 13 cm. Altura: h = √(4×9) = 6 cm. Área = (13 × 6) / 2 = 39 cm².",
    distractors: "78 cm² olvida dividir entre 2 en la fórmula del área del triángulo."
  },
  {
    id: "mat-q08",
    block: "Matemática",
    course: "Geometría",
    topic: "Geometría del espacio",
    question: "Un depósito cilíndrico macizo de radio 3 cm y altura 10 cm se esculpe para extraer el máximo cono circular recto que comparte la misma base y altura. ¿Qué volumen de material se desecha?",
    options: [
      "30π cm³",
      "45π cm³",
      "60π cm³",
      "75π cm³",
      "90π cm³"
    ],
    answer: 2,
    rule: "V_cilindro = πr²h; V_cono = (1/3)πr²h → sobran 2/3 del cilindro.",
    explanation: "V_cil = π(3²)(10) = 90π cm³. V_cono = 30π cm³. Material desechado = 90π − 30π = 60π cm³.",
    distractors: "30π es el volumen del cono conservado; 90π es el volumen total del cilindro."
  },
  {
    id: "mat-q09",
    block: "Matemática",
    course: "Geometría",
    topic: "Geometría analítica",
    question: "¿Cuál es la distancia perpendicular desde el punto P(2, 1) hasta la recta L: 3x + 4y − 20 = 0?",
    options: [
      "1",
      "2",
      "3",
      "4",
      "5"
    ],
    answer: 1,
    rule: "d(P, L) = |Ax₀ + By₀ + C| / √(A² + B²).",
    explanation: "Sustituyendo P(2, 1): d = |3(2) + 4(1) − 20| / √(3² + 4²) = |6 + 4 − 20| / 5 = |−10| / 5 = 2.",
    distractors: "El error frecuente es no dividir entre √(3²+4²) = 5 u olvidar el valor absoluto."
  },
  {
    id: "mat-q10",
    block: "Matemática",
    course: "Trigonometría",
    topic: "Ángulos notables",
    question: "Una escalera de 10 m de longitud se apoya contra una pared vertical formando un ángulo de 53° con el piso horizontal. ¿A qué altura del piso se encuentra el extremo superior de la escalera?",
    options: [
      "5 m",
      "6 m",
      "7.5 m",
      "8 m",
      "9 m"
    ],
    answer: 3,
    rule: "Triángulo notable 37°–53°: lados proporcionales a 3k, 4k y 5k (sen 53° = 4/5).",
    explanation: "h = 10 · sen 53° = 10 × (4/5) = 8 m.",
    distractors: "6 m corresponde a la distancia horizontal de la base a la pared (10 · cos 53°)."
  },
  {
    id: "mat-q11",
    block: "Matemática",
    course: "Trigonometría",
    topic: "Reducción al primer cuadrante",
    question: "Calcula el valor numérico exacto de la expresión:\nE = sen(150°) + cos(240°) + tan(225°)",
    options: [
      "−1",
      "0",
      "1/2",
      "1",
      "2"
    ],
    answer: 3,
    rule: "Signos por cuadrante: IIC (sen +), IIIC (tan +; cos −).",
    explanation: "sen(150°) = sen(180°−30°) = +sen 30° = 1/2. cos(240°) = cos(180°+60°) = −cos 60° = −1/2. tan(225°) = tan(180°+45°) = +tan 45° = 1. Suma: 1/2 − 1/2 + 1 = 1.",
    distractors: "2 resulta de olvidar el signo negativo de cos(240°) en el tercer cuadrante."
  },
  {
    id: "mat-q12",
    block: "Matemática",
    course: "Trigonometría",
    topic: "Identidades trigonométricas",
    question: "Si sen(x) + cos(x) = 4/3, ¿cuál es el valor de sen(2x)?",
    options: [
      "5/9",
      "7/9",
      "8/9",
      "1/3",
      "2/3"
    ],
    answer: 1,
    rule: "(sen x + cos x)² = 1 + sen(2x).",
    explanation: "Elevamos al cuadrado: sen²x + cos²x + 2senx·cosx = (4/3)² → 1 + sen(2x) = 16/9 → sen(2x) = 16/9 − 1 = 7/9.",
    distractors: "16/9 olvida restar 1 (la identidad pitagórica sen²x + cos²x)."
  }
];
