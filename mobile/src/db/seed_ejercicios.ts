export type EjercicioSeed = {
  nombre: string;
  grupo_muscular: string;
  descripcion_tecnica: string;
  indicador_correcto: string;
};

export const EJERCICIOS_SEED: EjercicioSeed[] = [
  // PECHO
  { nombre: "Press de banca", grupo_muscular: "Pecho", descripcion_tecnica: "Acostado en banco plano, agarre algo más ancho que hombros. Baja la barra controlada hasta rozar el pecho y empuja sin rebotar.", indicador_correcto: "Sientes el pecho trabajando y no dolor en hombros. La barra sube en línea recta sobre el pecho." },
  { nombre: "Press inclinado con mancuernas", grupo_muscular: "Pecho", descripcion_tecnica: "Banco a 30-45 grados. Empuja las mancuernas hacia arriba y ligeramente hacia dentro, sin bloquear del todo los codos.", indicador_correcto: "Trabajo claro en la parte superior del pecho. No tiras con los hombros hacia adelante." },
  { nombre: "Press declinado", grupo_muscular: "Pecho", descripcion_tecnica: "Banco declinado, barra a la altura del pecho bajo. Baja controlado y empuja.", indicador_correcto: "Sientes el pecho inferior. La trayectoria es estable, sin bamboleo." },
  { nombre: "Aperturas con mancuernas", grupo_muscular: "Pecho", descripcion_tecnica: "Banco plano, mancuernas arriba con codos ligeramente flexionados. Abre en arco hasta sentir el estiramiento y cierra.", indicador_correcto: "Estiramiento controlado en el pecho, sin tirar de los hombros." },
  { nombre: "Fondos en paralelas", grupo_muscular: "Pecho", descripcion_tecnica: "Cuerpo ligeramente inclinado al frente, baja hasta que los hombros queden a la altura de los codos y empuja.", indicador_correcto: "Pecho y tríceps trabajando. Sin molestia en la parte frontal del hombro." },
  { nombre: "Flexiones", grupo_muscular: "Pecho", descripcion_tecnica: "Cuerpo recto como una tabla, manos a la altura del pecho. Baja hasta rozar el suelo con el pecho y empuja.", indicador_correcto: "Cadera no se hunde. El pecho baja antes que la cabeza." },
  // ESPALDA
  { nombre: "Dominadas", grupo_muscular: "Espalda", descripcion_tecnica: "Agarre prono algo más ancho que hombros. Tira hasta pasar la barbilla por la barra y baja controlado.", indicador_correcto: "Trabajas la espalda, no solo los brazos. Sin balanceo." },
  { nombre: "Remo con barra", grupo_muscular: "Espalda", descripcion_tecnica: "Torso inclinado ~45 grados, espalda recta. Tira la barra hacia el abdomen bajo y baja controlado.", indicador_correcto: "Sientes la espalda media y alta. La cadera no sube y baja." },
  { nombre: "Remo con mancuerna", grupo_muscular: "Espalda", descripcion_tecnica: "Apoya rodilla y mano en banco, tira la mancuerna hacia la cadera con el codo pegado al cuerpo.", indicador_correcto: "Trabajo en un lado a la vez, sin girar el torso." },
  { nombre: "Jalón al pecho en polea", grupo_muscular: "Espalda", descripcion_tecnica: "Sentado, agarre ancho. Tira la barra hacia la parte superior del pecho y controla la subida.", indicador_correcto: "Codos bajan hacia los costados. Sin echar el torso muy atrás." },
  { nombre: "Remo en polea baja", grupo_muscular: "Espalda", descripcion_tecnica: "Sentado con rodillas semiflexionadas, tira el triángulo hacia el abdomen y aprieta escápulas.", indicador_correcto: "Espalda recta, sin balanceo del torso." },
  { nombre: "Peso muerto convencional", grupo_muscular: "Espalda", descripcion_tecnica: "Barra pegada a las espinillas, espalda neutra. Empuja con las piernas y sube extendiendo cadera.", indicador_correcto: "La barra sube pegada al cuerpo. Espalda no se redondea." },
  { nombre: "Pullover en polea alta", grupo_muscular: "Espalda", descripcion_tecnica: "De pie frente a la polea, brazos casi rectos. Baja la barra en arco hasta los muslos.", indicador_correcto: "Trabajo en dorsales, sin encoger los hombros." },
  // PIERNAS
  { nombre: "Sentadilla trasera", grupo_muscular: "Piernas", descripcion_tecnica: "Barra en trapecio, pies al ancho de hombros. Baja rompiendo paralelo con rodillas siguiendo la punta del pie y sube.", indicador_correcto: "Talones no se levantan. Espalda recta todo el recorrido." },
  { nombre: "Sentadilla frontal", grupo_muscular: "Piernas", descripcion_tecnica: "Barra apoyada en la parte frontal de los hombros, codos altos. Baja controlado y sube.", indicador_correcto: "Torso erguido. Codos siempre altos, sin caída hacia adelante." },
  { nombre: "Prensa 45", grupo_muscular: "Piernas", descripcion_tecnica: "Espalda y cadera pegadas al respaldo. Empuja con los talones sin bloquear del todo las rodillas.", indicador_correcto: "Rodillas no colapsan hacia dentro. Cadera no se despega." },
  { nombre: "Peso muerto rumano", grupo_muscular: "Piernas", descripcion_tecnica: "Rodillas ligeramente flexionadas, bisagra de cadera hacia atrás. Baja la barra pegada a los muslos hasta sentir el estiramiento.", indicador_correcto: "Estiramiento en isquios, espalda recta. Rodillas no se flexionan de más." },
  { nombre: "Zancadas con mancuernas", grupo_muscular: "Piernas", descripcion_tecnica: "Da un paso al frente, baja la rodilla trasera casi al suelo y empuja con la pierna delantera.", indicador_correcto: "Rodilla delantera alineada con el pie. Torso erguido." },
  { nombre: "Extensión de cuádriceps", grupo_muscular: "Piernas", descripcion_tecnica: "Sentado en máquina, extiende las rodillas controladamente y baja sin soltar.", indicador_correcto: "Trabajo claro en cuádriceps. Sin impulso al subir." },
  { nombre: "Curl femoral tumbado", grupo_muscular: "Piernas", descripcion_tecnica: "Boca abajo en máquina, flexiona las rodillas llevando el rodillo hacia los glúteos y baja controlado.", indicador_correcto: "Cadera pegada al banco. Sin tirones." },
  { nombre: "Elevación de gemelos de pie", grupo_muscular: "Piernas", descripcion_tecnica: "De pie en máquina o escalón, sube sobre la punta de los pies y baja hasta sentir el estiramiento.", indicador_correcto: "Recorrido completo, sin rebotar." },
  { nombre: "Hip thrust", grupo_muscular: "Piernas", descripcion_tecnica: "Espalda alta apoyada en banco, barra en cadera. Empuja la cadera hacia arriba apretando glúteos y baja.", indicador_correcto: "Cadera sube hasta quedar en línea con torso. Sin arquear lumbar." },
  { nombre: "Sentadilla búlgara", grupo_muscular: "Piernas", descripcion_tecnica: "Pie trasero elevado en banco, baja la pierna delantera controlado y sube.", indicador_correcto: "Rodilla delantera estable, torso ligeramente inclinado." },
  // HOMBROS
  { nombre: "Press militar de pie", grupo_muscular: "Hombros", descripcion_tecnica: "Barra a la altura de la clavícula, empuja por encima de la cabeza y baja controlado.", indicador_correcto: "Core firme, sin arquear lumbar. La barra sube en línea recta." },
  { nombre: "Elevaciones laterales", grupo_muscular: "Hombros", descripcion_tecnica: "Mancuernas a los costados, sube hasta la altura de los hombros con codos ligeramente flexionados.", indicador_correcto: "Trabajas el deltoides medio, sin encoger el trapecio." },
  { nombre: "Elevaciones frontales", grupo_muscular: "Hombros", descripcion_tecnica: "Mancuerna al frente, sube hasta la altura de los ojos y baja controlado.", indicador_correcto: "Sin balanceo del torso. Sube con el hombro, no con la cadera." },
  { nombre: "Pájaros (elevaciones posteriores)", grupo_muscular: "Hombros", descripcion_tecnica: "Torso inclinado al frente, abre los brazos hacia los lados con codos casi rectos.", indicador_correcto: "Trabajo en la parte trasera del hombro. Sin encoger trapecios." },
  { nombre: "Face pull", grupo_muscular: "Hombros", descripcion_tecnica: "Polea a la altura de la cara, tira la cuerda hacia la frente separando las manos al final.", indicador_correcto: "Codos altos, escápulas juntas al final del recorrido." },
  // BICEPS
  { nombre: "Curl con barra", grupo_muscular: "Bíceps", descripcion_tecnica: "De pie, agarre supino al ancho de hombros. Sube la barra sin mover codos y baja controlado.", indicador_correcto: "Codos pegados al torso, sin balanceo." },
  { nombre: "Curl alterno con mancuernas", grupo_muscular: "Bíceps", descripcion_tecnica: "Sube una mancuerna por vez girando la muñeca hacia arriba y baja controlado.", indicador_correcto: "Sin impulso de cadera. Recorrido completo." },
  { nombre: "Curl martillo", grupo_muscular: "Bíceps", descripcion_tecnica: "Agarre neutro, sube las mancuernas manteniendo las palmas hacia dentro.", indicador_correcto: "Trabajas braquial y bíceps. Sin balanceo." },
  { nombre: "Curl en banco predicador", grupo_muscular: "Bíceps", descripcion_tecnica: "Brazos apoyados en el banco inclinado, sube la barra Z controlado y baja casi hasta extender.", indicador_correcto: "Tríceps apoyados todo el recorrido. Sin rebotar abajo." },
  // TRICEPS
  { nombre: "Press francés", grupo_muscular: "Tríceps", descripcion_tecnica: "Acostado, barra Z sobre la frente. Baja flexionando codos y sube extendiendo sin mover los brazos.", indicador_correcto: "Codos apuntando al techo, sin abrirse." },
  { nombre: "Extensión en polea alta", grupo_muscular: "Tríceps", descripcion_tecnica: "De pie frente a la polea, codos pegados al torso. Extiende los brazos y baja controlado.", indicador_correcto: "Codos fijos, solo se mueve el antebrazo." },
  { nombre: "Fondos en banco", grupo_muscular: "Tríceps", descripcion_tecnica: "Manos en el borde de un banco, piernas extendidas. Baja flexionando codos y empuja.", indicador_correcto: "Codos hacia atrás, no hacia los lados." },
  { nombre: "Patada de tríceps", grupo_muscular: "Tríceps", descripcion_tecnica: "Torso inclinado, codo pegado al costado. Extiende el brazo hacia atrás y vuelve.", indicador_correcto: "Codo fijo, recorrido completo." },
  // CORE
  { nombre: "Plancha", grupo_muscular: "Core", descripcion_tecnica: "Apoya antebrazos y punta de pies, cuerpo recto. Mantén la posición.", indicador_correcto: "Cadera no se hunde ni se eleva. Respiración constante." },
  { nombre: "Plancha lateral", grupo_muscular: "Core", descripcion_tecnica: "Apoya un antebrazo y el canto del pie, cuerpo recto de lado. Mantén.", indicador_correcto: "Cadera alta, sin rotar el torso." },
  { nombre: "Crunch abdominal", grupo_muscular: "Core", descripcion_tecnica: "Boca arriba, rodillas flexionadas. Sube la parte alta del torso contrayendo abdomen y baja.", indicador_correcto: "Sin tirar del cuello. Solo se despega la parte alta de la espalda." },
  { nombre: "Elevación de piernas colgado", grupo_muscular: "Core", descripcion_tecnica: "Colgado en barra, sube las piernas rectas o semirrectas hasta la altura de la cadera.", indicador_correcto: "Sin balanceo. Baja controlado." },
  { nombre: "Rueda abdominal", grupo_muscular: "Core", descripcion_tecnica: "De rodillas, rueda hacia adelante manteniendo el core firme y vuelve.", indicador_correcto: "Lumbar no se hunde. Recorrido controlado." },
  { nombre: "Russian twist", grupo_muscular: "Core", descripcion_tecnica: "Sentado con torso inclinado atrás, gira el tronco llevando un objeto de un lado a otro.", indicador_correcto: "Giro viene del torso, no solo de los brazos." },
  // CARDIO
  { nombre: "Trote continuo", grupo_muscular: "Cardio", descripcion_tecnica: "Ritmo constante, zancada media, apoyo con mediopié.", indicador_correcto: "Puedes mantener una conversación. Pulsaciones estables." },
  { nombre: "Bicicleta estática", grupo_muscular: "Cardio", descripcion_tecnica: "Ajusta sillín a la altura de la cadera. Pedalea con cadencia constante.", indicador_correcto: "Rodilla casi extendida abajo. Espalda sin encorvar." },
  { nombre: "Remo ergómetro", grupo_muscular: "Cardio", descripcion_tecnica: "Empuja con piernas, luego tira con espalda y brazos. Vuelve en orden inverso.", indicador_correcto: "Secuencia piernas-tronco-brazos. Espalda recta." },
  { nombre: "Burpees", grupo_muscular: "Cardio", descripcion_tecnica: "De pie, baja a plancha, haz una flexión, recoge piernas y salta.", indicador_correcto: "Core firme en plancha, aterrizaje suave." },
  // FULL BODY
  { nombre: "Kettlebell swing", grupo_muscular: "Full body", descripcion_tecnica: "Bisagra de cadera, balancea la pesa hacia atrás entre las piernas y empuja con cadera hasta la altura del pecho.", indicador_correcto: "El impulso viene de cadera y glúteos, no de los brazos." },
  { nombre: "Thruster", grupo_muscular: "Full body", descripcion_tecnica: "Sentadilla frontal con mancuernas y al subir empuja por encima de la cabeza de un solo movimiento.", indicador_correcto: "Transición fluida entre sentadilla y press." },
  { nombre: "Clean colgado", grupo_muscular: "Full body", descripcion_tecnica: "Desde posición colgada, extiende cadera y jala la barra hasta los hombros con codos altos.", indicador_correcto: "Recepción sólida en hombros, sin golpear clavículas." },
  { nombre: "Peso muerto sumo", grupo_muscular: "Full body", descripcion_tecnica: "Pies muy abiertos, punta hacia afuera. Barra pegada a las piernas, empuja con piernas y extiende cadera.", indicador_correcto: "Rodillas hacia fuera, espalda recta." },
];
