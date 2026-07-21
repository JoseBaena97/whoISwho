// Catálogo de personajes del tablero. Cada atributo booleano alimenta una
// pregunta rápida del panel de preguntas en el cliente (ver QUICK_QUESTIONS
// en client/src/components/QuestionPanel.jsx) y se evalúa aquí en el
// servidor cuando un jugador pulsa una de esas preguntas.
const characters = [
  { id: 1, name: 'Carlos', avatar: 'https://randomuser.me/api/portraits/men/32.jpg', isMale: true, hasGlasses: true, hasBeard: true, hasHat: false, hasShortHair: true },
  { id: 2, name: 'Ana', avatar: 'https://randomuser.me/api/portraits/women/44.jpg', isMale: false, hasGlasses: false, hasBeard: false, hasHat: false, hasShortHair: false },
  { id: 3, name: 'Luis', avatar: 'https://randomuser.me/api/portraits/men/12.jpg', isMale: true, hasGlasses: false, hasBeard: false, hasHat: true, hasShortHair: true },
  { id: 4, name: 'Marta', avatar: 'https://randomuser.me/api/portraits/women/68.jpg', isMale: false, hasGlasses: true, hasBeard: false, hasHat: false, hasShortHair: true },
  { id: 5, name: 'Diego', avatar: 'https://randomuser.me/api/portraits/men/76.jpg', isMale: true, hasGlasses: false, hasBeard: true, hasHat: false, hasShortHair: false },
  { id: 6, name: 'Elena', avatar: 'https://randomuser.me/api/portraits/women/21.jpg', isMale: false, hasGlasses: true, hasBeard: false, hasHat: true, hasShortHair: false },
  { id: 7, name: 'Pablo', avatar: 'https://randomuser.me/api/portraits/men/5.jpg', isMale: true, hasGlasses: false, hasBeard: false, hasHat: false, hasShortHair: true },
  { id: 8, name: 'Sofía', avatar: 'https://randomuser.me/api/portraits/women/9.jpg', isMale: false, hasGlasses: false, hasBeard: false, hasHat: false, hasShortHair: true },
  { id: 9, name: 'Javier', avatar: 'https://randomuser.me/api/portraits/men/41.jpg', isMale: true, hasGlasses: true, hasBeard: true, hasHat: true, hasShortHair: false },
  { id: 10, name: 'Lucía', avatar: 'https://randomuser.me/api/portraits/women/55.jpg', isMale: false, hasGlasses: false, hasBeard: false, hasHat: false, hasShortHair: false },
  { id: 11, name: 'Iván', avatar: 'https://randomuser.me/api/portraits/men/62.jpg', isMale: true, hasGlasses: false, hasBeard: false, hasHat: false, hasShortHair: true },
  { id: 12, name: 'Nuria', avatar: 'https://randomuser.me/api/portraits/women/17.jpg', isMale: false, hasGlasses: true, hasBeard: false, hasHat: false, hasShortHair: false },
  { id: 13, name: 'Álvaro', avatar: 'https://randomuser.me/api/portraits/men/23.jpg', isMale: true, hasGlasses: true, hasBeard: false, hasHat: false, hasShortHair: true },
  { id: 14, name: 'Marina', avatar: 'https://randomuser.me/api/portraits/women/30.jpg', isMale: false, hasGlasses: false, hasBeard: false, hasHat: true, hasShortHair: false },
  { id: 15, name: 'Hugo', avatar: 'https://randomuser.me/api/portraits/men/54.jpg', isMale: true, hasGlasses: false, hasBeard: true, hasHat: false, hasShortHair: true },
  { id: 16, name: 'Clara', avatar: 'https://randomuser.me/api/portraits/women/63.jpg', isMale: false, hasGlasses: false, hasBeard: false, hasHat: false, hasShortHair: true },
  { id: 17, name: 'Mateo', avatar: 'https://randomuser.me/api/portraits/men/8.jpg', isMale: true, hasGlasses: true, hasBeard: false, hasHat: true, hasShortHair: false },
  { id: 18, name: 'Vera', avatar: 'https://randomuser.me/api/portraits/women/72.jpg', isMale: false, hasGlasses: true, hasBeard: false, hasHat: false, hasShortHair: false },
  { id: 19, name: 'Bruno', avatar: 'https://randomuser.me/api/portraits/men/71.jpg', isMale: true, hasGlasses: false, hasBeard: true, hasHat: true, hasShortHair: true },
  { id: 20, name: 'Alba', avatar: 'https://randomuser.me/api/portraits/women/12.jpg', isMale: false, hasGlasses: false, hasBeard: false, hasHat: false, hasShortHair: false },
  { id: 21, name: 'Rubén', avatar: 'https://randomuser.me/api/portraits/men/15.jpg', isMale: true, hasGlasses: true, hasBeard: true, hasHat: false, hasShortHair: false },
  { id: 22, name: 'Irene', avatar: 'https://randomuser.me/api/portraits/women/38.jpg', isMale: false, hasGlasses: false, hasBeard: false, hasHat: true, hasShortHair: true },
  { id: 23, name: 'Óscar', avatar: 'https://randomuser.me/api/portraits/men/47.jpg', isMale: true, hasGlasses: false, hasBeard: false, hasHat: false, hasShortHair: true },
  { id: 24, name: 'Nora', avatar: 'https://randomuser.me/api/portraits/women/49.jpg', isMale: false, hasGlasses: true, hasBeard: false, hasHat: false, hasShortHair: true },
];

export default characters;
