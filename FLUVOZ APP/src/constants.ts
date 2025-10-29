import { Level, BenchmarkData } from './types';

const textosPrimaria1 = [
  { id: '1p-1', title: 'EL SOL Y LA LUNA', content: 'EL SOL SALE DE DÍA. LA LUNA SALE DE NOCHE. EL SOL NOS DA LUZ Y CALOR. LA LUNA ILUMINA LA NOCHE OSCURA. SON AMIGOS EN EL CIELO.', wordCount: 29 },
  { id: '1p-2', title: 'MI PERRO LEO', content: 'TENGO UN PERRO. SE LLAMA LEO. LEO ES GRANDE Y MARRÓN. LE GUSTA CORRER EN EL PARQUE. LEO ES MI MEJOR AMIGO.', wordCount: 26 },
];

const textosPrimaria2 = [
  { id: '2p-1', title: 'LA PEQUEÑA SEMILLA', content: 'UNA PEQUEÑA SEMILLA CAYÓ EN EL JARDÍN. CON EL SOL Y LA LLUVIA, EMPEZÓ A CRECER. PRONTO, SALIÓ UN TALLO VERDE Y LUEGO UNA FLOR DE COLORES VIVOS. LAS ABEJAS VINIERON A VISITARLA.', wordCount: 31 },
  { id: '2p-2', title: 'EL BARCO DE PAPEL', content: 'MATEO HIZO UN BARCO DE PAPEL EN SU CASA. LO PUSO EN EL ARROYO PARA VERLO NAVEGAR. EL BARCO VIAJÓ RÁPIDO, LLEVADO POR LA CORRIENTE, IMAGINANDO GRANDES AVENTURAS EN EL MAR.', wordCount: 32 },
];

const textosPrimaria3 = [
  { id: '3p-1', title: 'EL BOSQUE MÁGICO', content: 'EN EL CORAZÓN DEL BOSQUE VIVÍA UN DUENDE LLAMADO PIPO. PIPO CUIDABA DE LAS FLORES Y LOS ANIMALES. UN DÍA, ENCONTRÓ UNA SEMILLA DORADA. LA PLANTÓ Y CRECIÓ UN ÁRBOL DE FRUTAS BRILLANTES. TODOS EN EL BOSQUE CELEBRARON CON UNA GRAN FIESTA.', wordCount: 52 },
  { id: '3p-2', title: 'EL VIAJE EN GLOBO', content: 'ANA Y LUIS CONSTRUYERON UN GLOBO AEROSTÁTICO CON TELA DE COLORES. SUBIERON A LA CESTA Y EL VIENTO LOS LLEVÓ MUY ALTO. VIERON SU PUEBLO PEQUEÑO DESDE LAS NUBES. FUE UNA AVENTURA INCREÍBLE QUE NUNCA OLVIDARÍAN.', wordCount: 48 },
];

const textosPrimaria45 = [
  { id: '45p-1', title: 'El explorador de estrellas', content: 'Leo soñaba con viajar por el espacio. Cada noche, observaba las estrellas con su telescopio desde la ventana de su habitación. Imaginaba que descubría nuevos planetas llenos de criaturas extrañas y paisajes coloridos. Sabía que para ser un gran explorador, debía estudiar mucho y nunca dejar de ser curioso.', wordCount: 57 },
  { id: '45p-2', title: 'El secreto del viejo roble', content: 'En el centro del parque se alzaba un roble muy antiguo. Los niños del barrio decían que guardaba un secreto. Un día, Clara y Javier decidieron investigar. En un hueco del tronco, encontraron una pequeña caja de madera con un mapa que señalaba un tesoro escondido justo debajo de sus raíces.', wordCount: 60 },
];

const textosPrimaria6 = [
  { id: '6p-1', title: 'El misterio del faro abandonado', content: 'Desde que el viejo farero desapareció, nadie se atrevía a acercarse al faro de la costa. Decían que por las noches se veía una luz extraña parpadeando en la torre. Un grupo de amigos, decididos a resolver el enigma, prepararon una expedición. Al llegar, encontraron un diario antiguo que revelaba un pasadizo secreto. La luz era solo el reflejo de la luna en un cristal bien pulido.', wordCount: 76 },
  { id: '6p-2', title: 'La expedición a Marte', content: 'La nave espacial "Odisea" despegó con destino a Marte. A bordo, la comandante Sofía y su tripulación tenían la misión de establecer la primera colonia humana. El viaje duró seis meses, durante los cuales realizaron experimentos científicos y se prepararon para las duras condiciones del planeta rojo. Aterrizar en Marte fue el momento más emocionante; un pequeño paso para la tripulación, pero un salto gigante para la humanidad.', wordCount: 82 },
];

const textosSecundaria12 = [
  { id: 's12-1', title: 'El código indescifrable', content: 'Durante la mudanza al desván de su abuelo, Elena encontró un baúl polvoriento que contenía un cuaderno con extraños símbolos. Intrigada, dedicó semanas a investigar en la biblioteca y en internet. Descubrió que se trataba de un código antiguo utilizado por inventores para proteger sus ideas. Con paciencia y lógica, logró descifrar el primer mensaje: "La clave está en la música de las esferas".', wordCount: 88 },
  { id: 's12-2', title: 'La ciudad sumergida', content: 'Los arqueólogos marinos anunciaron un descubrimiento extraordinario: los restos de una ciudad antigua sumergida cerca de la costa. Mediante drones submarinos, exploraron las ruinas, encontrando calles, edificios e incluso estatuas que se habían conservado milagrosamente bajo el agua. Este hallazgo podría reescribir la historia de las primeras civilizaciones de la región, demostrando un avanzado conocimiento de la ingeniería y la vida costera mucho antes de lo que se pensaba.', wordCount: 91 },
];

const textosAdultos = [
  { id: 'ad-1', title: 'La era de la información', content: 'Vivimos en una época caracterizada por la sobreabundancia de información. La digitalización ha democratizado el acceso al conocimiento, pero también ha presentado desafíos significativos, como la desinformación y la necesidad de desarrollar un pensamiento crítico agudo. Discernir entre fuentes fiables y contenido engañoso se ha convertido en una habilidad fundamental para la ciudadanía activa y responsable. La alfabetización mediática ya no es una opción, sino una necesidad imperante en la sociedad contemporánea.', wordCount: 81 },
  { id: 'ad-2', title: 'El concepto de resiliencia', content: 'La resiliencia es la capacidad de los individuos para sobreponerse a períodos de dolor emocional y situaciones adversas. Más que una simple resistencia, implica una transformación positiva a través de la experiencia traumática. Este proceso no es innato, sino que se cultiva a través de la construcción de relaciones sólidas, el establecimiento de una autoimagen positiva y la capacidad para gestionar emociones intensas. Fomentar la resiliencia es clave para el bienestar psicológico y el desarrollo personal a lo largo de la vida.', wordCount: 89 },
];

const textosBachillerato = [
    { id: 'bac-1', title: 'El dilema de la inteligencia artificial', content: 'El desarrollo exponencial de la inteligencia artificial plantea profundos dilemas éticos y sociales. Por un lado, promete solucionar problemas complejos en medicina, ciencia y logística, optimizando recursos y mejorando la calidad de vida. Por otro, surgen preocupaciones sobre la automatización del empleo, la privacidad de los datos y el riesgo de crear sistemas autónomos cuyo comportamiento no podamos predecir o controlar. El debate se centra en encontrar un equilibrio regulatorio que fomente la innovación sin comprometer nuestros valores fundamentales.', wordCount: 96 },
    { id: 'bac-2', title: 'La paradoja de la elección', content: 'En la sociedad de consumo moderna, nos enfrentamos a una aparente paradoja: aunque tener más opciones parece sinónimo de mayor libertad y bienestar, una sobrecarga de alternativas puede generar ansiedad y parálisis en la toma de decisiones. Este fenómeno, estudiado por la psicología, sugiere que la satisfacción disminuye a partir de cierto umbral de opciones. Aprender a limitar conscientemente nuestras elecciones, centrándonos en lo que realmente valoramos, se convierte en una estrategia esencial para navegar la complejidad del mundo contemporáneo y alcanzar una mayor serenidad.', wordCount: 101 },
];

const textosAdultosActualizados = [
    { id: 'ad-new-1', title: 'Neuroplasticidad y aprendizaje continuo', content: 'El concepto de neuroplasticidad ha revolucionado nuestra comprensión del cerebro humano, refutando la antigua creencia de que su estructura se vuelve inmutable tras la infancia. Esta capacidad intrínseca del cerebro para reorganizarse formando nuevas conexiones neuronales a lo largo de la vida es la base del aprendizaje y la memoria. Implica que, a través de la práctica deliberada y la exposición a nuevos estímulos, podemos adquirir habilidades y conocimientos a cualquier edad. Este principio subraya la importancia crítica de mantener una mentalidad de crecimiento y un compromiso con el aprendizaje continuo para el desarrollo personal y profesional.', wordCount: 104 },
    { id: 'ad-new-2', title: 'La economía circular como imperativo sostenible', content: 'Frente al modelo lineal de "tomar, usar y desechar" que ha dominado la producción industrial, emerge el paradigma de la economía circular como una respuesta sistémica a los desafíos ambientales. Este enfoque se basa en principios de diseño regenerativo: eliminar los residuos y la contaminación desde el inicio, mantener los productos y materiales en uso durante el mayor tiempo posible y regenerar los sistemas naturales. Su implementación no solo mitiga el impacto ecológico, sino que también impulsa la innovación, genera nuevas oportunidades económicas y fomenta una mayor resiliencia en las cadenas de suministro globales.', wordCount: 108 },
];


export const LEVELS: Level[] = [
  { id: '6-anos', label: '6 años (1º Primaria)', texts: textosPrimaria1 },
  { id: '7-anos', label: '7 años (2º Primaria)', texts: textosPrimaria2 },
  { id: '8-anos', label: '8 años (3º Primaria)', texts: textosPrimaria3 },
  { id: '9-anos', label: '9 años (4º Primaria)', texts: textosPrimaria45 },
  { id: '10-anos', label: '10 años (5º Primaria)', texts: textosPrimaria45 },
  { id: '11-anos', label: '11 años (6º Primaria)', texts: textosPrimaria6 },
  { id: '12-anos', label: '12 años (1º Secundaria)', texts: textosSecundaria12 },
  { id: '13-anos', label: '13 años (2º Secundaria)', texts: textosSecundaria12 },
  { id: '14-anos', label: '14 años (3º Secundaria)', texts: textosAdultos },
  { id: '15-anos', label: '15 años (4º Secundaria)', texts: textosBachillerato },
  { id: '16-anos', label: '16 años (1º Bachillerato)', texts: textosBachillerato },
  { id: 'adultos', label: 'Adultos (+18)', texts: textosAdultosActualizados },
];

export const BENCHMARKS: BenchmarkData = {
  enVozAlta: {
    '6-anos': { media: 48.7, rango: [25, 72] },
    '7-anos': { media: 73, rango: [45, 101] },
    '8-anos': { media: 84.6, rango: [58, 111] },
    '9-anos': { media: 104.5, rango: [75, 134] },
    '10-anos': { media: 113.8, rango: [83, 145] },
    '11-anos': { media: 124.4, rango: [95, 154] },
    '12-anos': { media: 134.3, rango: [100, 168] },
    '13-anos': { media: 135.9, rango: [101, 171] },
    '14-anos': { media: 143.2, rango: [112, 175] },
    '15-anos': { media: 164, rango: [137, 191] },
    '16-anos': { media: 161.4, rango: [137, 186] },
    'adultos': { media: 191, rango: null },
  },
  silenciosa: {
    '6-anos': { media: 30.5, rango: [8, 53] },
    '7-anos': { media: 79, rango: [41, 117] },
    '8-anos': { media: 95.2, rango: [58, 132] },
    '9-anos': { media: 124.8, rango: [84, 166] },
    '10-anos': { media: 137.2, rango: [94, 180] },
    '11-anos': { media: 155, rango: [105, 205] },
    '12-anos': { media: 180.3, rango: [131, 230] },
    '13-anos': { media: 176.2, rango: [125, 228] },
    '14-anos': { media: 182, rango: [134, 230] },
    '15-anos': { media: 199.8, rango: [148, 251] },
    '16-anos': { media: 186.3, rango: [139, 234] },
    'adultos': { media: 278, rango: null },
  }
};