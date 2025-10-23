
import type { Profanity } from '../types';

export const SPANISH_PROFANITIES: Profanity[] = [
  // Nivel 3 - Fuerte
  { word: 'puta', level: 3, contextual: false, hint: 'Prostituta', positiveReplacement: 'persona', emojis: '💃💔' },
  { word: 'puto', level: 3, contextual: false, hint: 'Forma despectiva', positiveReplacement: 'individuo', emojis: '😠👎' },
  { word: 'coño', level: 3, contextual: false, hint: 'Órgano sexual femenino', positiveReplacement: 'cielos', emojis: '🍑💥' },
  { word: 'gilipollas', level: 3, contextual: false, hint: 'Tonto, estúpido', positiveReplacement: 'distraído', emojis: '🤡🤦' },
  { word: 'cabrón', level: 3, contextual: false, hint: 'Insulto fuerte', positiveReplacement: 'amigo', emojis: '🐐😠' },
  { word: 'joder', level: 3, contextual: false, hint: 'Exclamación de enfado', positiveReplacement: 'caramba', emojis: '💥😤' },
  { word: 'maricón', level: 3, contextual: false, hint: 'Insulto homófobo', positiveReplacement: 'persona', emojis: '👨‍❤️‍👨😠' },
  { word: 'mamón', level: 3, contextual: false, hint: 'Insulto', positiveReplacement: 'chistoso', emojis: '🍼👶' },
  { word: 'pendejo', level: 3, contextual: false, hint: 'Tonto, estúpido', positiveReplacement: 'ingenuo', emojis: '🤪🤷' },
  { word: 'chingar', level: 3, contextual: false, hint: 'Verbo vulgar', positiveReplacement: 'molestar', emojis: '🛠️💥' },

  // Nivel 2 - Moderado
  { word: 'mierda', level: 2, contextual: false, hint: 'Excremento', positiveReplacement: 'estiércol', emojis: '💩🤢' },
  { word: 'hostia', level: 2, contextual: false, hint: 'Golpe o exclamación', positiveReplacement: 'caray', emojis: '💥😲' },
  { word: 'polla', level: 2, contextual: false, hint: 'Órgano sexual masculino', positiveReplacement: 'nariz', emojis: '🍆🐔' },
  { word: 'culo', level: 2, contextual: false, hint: 'Parte trasera del cuerpo', positiveReplacement: 'trasero', emojis: '🍑' },
  { word: 'cojones', level: 2, contextual: false, hint: 'Testículos', positiveReplacement: 'agallas', emojis: '🥚🥚' },
  { word: 'capullo', level: 2, contextual: false, hint: 'Insulto', positiveReplacement: 'inocente', emojis: '🐛' },
  { word: 'zorra', level: 2, contextual: false, hint: 'Insulto', positiveReplacement: 'astuta', emojis: '🦊' },
  { word: 'tonto', level: 2, contextual: false, hint: 'De poca inteligencia', positiveReplacement: 'despistado', emojis: '🤪' },
  { word: 'imbécil', level: 2, contextual: false, hint: 'Estúpido', positiveReplacement: 'descuidado', emojis: '🤦‍♂️' },
  { word: 'sexo', level: 2, contextual: false, hint: 'Acto íntimo', positiveReplacement: 'amor', emojis: '❤️‍🔥' },

  // Nivel 1 - Leve / Contextual
  { word: 'coger', level: 1, contextual: true, hint: 'Acto íntimo o tomar algo', positiveReplacement: 'tomar', emojis: '🤝❤️‍🔥', exceptions: /\bcoger\s+(el|un|la|una)\s+(taxi|bus|tren|avión|vuelo|libro|lápiz|teléfono)\b/i },
  { word: 'pico', level: 1, contextual: true, hint: 'Boca de un ave o herramienta', positiveReplacement: 'beso', emojis: '🐦⛏️', exceptions: /\b(pico de gallo|pájaro tiene un pico|herramienta de pico)\b/i },
  { word: 'gato', level: 1, contextual: true, hint: 'Felino o herramienta', positiveReplacement: 'felino', emojis: '🐈🔧', exceptions: /\b(el gato maulla|gato hidráulico)\b/i },
  { word: 'leche', level: 1, contextual: true, hint: 'Lácteo o exclamación', positiveReplacement: 'lácteo', emojis: '🥛💥', exceptions: /\b(vaso de leche|café con leche)\b/i },
  { word: 'negro', level: 1, contextual: true, hint: 'Color oscuro', positiveReplacement: 'oscuro', emojis: '🖤', exceptions: /\b(color negro|agujero negro|viernes negro)\b/i },
  { word: 'gay', level: 1, contextual: true, hint: 'Homosexual', positiveReplacement: 'alegre', emojis: '🏳️‍🌈', exceptions: /\b(orgullo gay|es un hombre gay)\b/i },
  { word: 'jodido', level: 1, contextual: false, hint: 'Roto o en mala situación', positiveReplacement: 'complicado', emojis: '😫' },
  { word: 'maldita', level: 1, contextual: false, hint: 'Mala, perversa', positiveReplacement: 'desafortunada', emojis: '😠' },
  { word: 'carajo', level: 1, contextual: false, hint: 'Exclamación', positiveReplacement: 'cáspita', emojis: '⚓' },
];

// Add over 200 variations and words here. This is a sample.
const additionalWords: string[] = [
    'pija', 'cipote', 'nabo', 'verga', 'pito', 'chocho', 'concha', 'teta', 'teto',
    'boludo', 'pelotudo', 'forro', 'orto', 'tarado', 'retrasado', 'subnormal', 'mongol',
    'chupapollas', ' lameculos', 'follar', 'cagar', 'mear', 'putear', 'hijueputa', 'malparido'
];

additionalWords.forEach(word => {
    SPANISH_PROFANITIES.push({
        word,
        level: Math.random() > 0.5 ? 2 : 3,
        contextual: false,
        hint: 'Palabra vulgar',
        positiveReplacement: 'cosa',
        emojis: '🤬'
    });
});
