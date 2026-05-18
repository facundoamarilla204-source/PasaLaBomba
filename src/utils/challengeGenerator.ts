const CATEGORY_PROMPTS: Record<string, { title: string; prompts: string[] }> = {
  movies: {
    title: 'Cine & Animación',
    prompts: [
      'Una película de terror',
      'Una película que tenga secuela',
      'Un personaje de dibujos animados',
      'Una película animada',
      'Una película de ciencia ficción o acción'
    ]
  },
  animals: {
    title: 'Fauna',
    prompts: [
      'Un animal que viva en el agua',
      'Un animal rápido',
      'Un animal peligroso',
      'Un insecto o bicho molesto',
      'Un mamífero terrestre grande'
    ]
  },
  food: {
    title: 'Gastronomía',
    prompts: [
      'Una comida que se coma fría',
      'Algo típico de un asado argentino',
      'Una comida italiana',
      'Una bebida caliente',
      'Una comida picante',
      'Una bebida alcohólica',
      'Una fruta tropical',
      'Algo que encontrarías en una parrilla o asador'
    ]
  },
  countries: {
    title: 'Geografía',
    prompts: [
      'Un país europeo',
      'Un país que tenga montaña',
      'Una ciudad argentina',
      'Un país latinoamericano',
      'Una provincia o estado conocido'
    ]
  },
  sports: {
    title: 'Deportes',
    prompts: [
      'Un deporte que tenga pelota',
      'Un club de fútbol argentino',
      'Algo que encontrarías en un gimnasio',
      'Un deportista olímpico famoso'
    ]
  },
  music: {
    title: 'Música',
    prompts: [
      'Una banda de rock',
      'Un cantante internacional',
      'Una palabra relacionada con música',
      'Un instrumento musical'
    ]
  },
  series: {
    title: 'Series & TV',
    prompts: [
      'Una serie famosa',
      'Un personaje de comedia o sitcom',
      'Un canal o plataforma de streaming'
    ]
  },
  games: {
    title: 'Videojuegos',
    prompts: [
      'Un videojuego famoso',
      'Un personaje de videojuego',
      'Una consola o marca de juegos'
    ]
  }
};

const GENERAL_PROMPTS = [
  'Un famoso argentino',
  'Algo que usarías en la playa',
  'Algo que encontrarías en un hospital',
  'Una marca de autos',
  'Algo que llevarías a un camping',
  'Algo que usarías bajo la lluvia',
  'Algo que haría mucho ruido',
  'Algo que encontrarías en una escuela',
  'Algo que se rompe fácilmente',
  'Algo que usarías en invierno',
  'Un objeto electrónico',
  'Algo que usarías para cocinar',
  'Un superhéroe',
  'Algo que encontrarías en un kiosco',
  'Algo que usarías para viajar',
  'Algo que dé miedo de noche',
  'Una marca de ropa',
  'Algo que usarías en una fiesta',
  'Algo relacionado con el espacio',
  'Una app conocida',
  'Algo que usaría un millonario',
  'Una profesión',
  'Algo que encontrarías en una oficina',
  'Algo que harías en vacaciones',
  'Un objeto que tenga pantalla',
  'Algo que usarías todos los días',
  'Algo que podrías perder fácilmente',
  'Algo que encontrarías en el baño',
  'Algo que haría alguien apurado',
  'Una red social',
  'Algo que usarías para dormir',
  'Un famoso de internet',
  'Algo que encontrarías en un aeropuerto',
  'Una cosa que explote'
];

const COMMON_LETTERS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'I', 'L', 'M', 'N', 'O', 'P', 'R', 'S', 'T', 'V'];
const RARE_LETTERS = ['H', 'J', 'Q', 'U', 'X', 'Z'];
const SYLLABLES = ['TR', 'PL', 'BL', 'CL', 'FL', 'GL', 'BR', 'CR', 'DR', 'FR', 'GR', 'PR'];
const PROHIBITED_LETTERS = ['A', 'E', 'O', 'I'];

export function generateChallenge(
  selectedCategoryIds: string[],
  difficulty: string
): { text: string; categoryTitle: string } {
  // 1. Gather all potential prompts
  let availablePrompts: string[] = [];
  let categoryTitle = 'General';

  const validIds = selectedCategoryIds.filter(id => id in CATEGORY_PROMPTS);

  if (validIds.length > 0) {
    // Choose one random category from the selected ones to extract a prompt
    const randomId = validIds[Math.floor(Math.random() * validIds.length)];
    const catData = CATEGORY_PROMPTS[randomId];
    categoryTitle = catData.title;
    availablePrompts = [...catData.prompts];
    
    // Add 30% chance of mixing in a general prompt anyway for variety
    if (Math.random() < 0.3) {
      availablePrompts.push(...GENERAL_PROMPTS);
    }
  } else {
    availablePrompts = [...GENERAL_PROMPTS];
  }

  // Pick a base creative prompt
  const basePrompt = availablePrompts[Math.floor(Math.random() * availablePrompts.length)];

  // Helper to pick random elements
  const pick = <T>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

  let text = '';

  // 2. Generate custom rules based on difficulty
  if (difficulty === 'easy') {
    // Easy mode: 50% chance of letterless prompts, 50% with letter (mostly "que contenga la letra ...")
    const isLetterless = Math.random() < 0.5;
    if (isLetterless) {
      const prefixes = [
        `Mencioná ${basePrompt.toLowerCase()} libremente`,
        `¡Fácil! Nombrá ${basePrompt.toLowerCase()}`,
        `Pensá ${basePrompt.toLowerCase()}`,
        `${basePrompt} (sin restricciones)`
      ];
      text = pick(prefixes);
    } else {
      const letter = pick(COMMON_LETTERS);
      const isContaining = Math.random() < 0.7; // 70% chance of containing
      if (isContaining) {
        const prefixes = [
          `${basePrompt} que tenga la letra "${letter}"`,
          `${basePrompt} que contenga la letra "${letter}"`,
          `${basePrompt} (debe contener la letra "${letter}")`
        ];
        text = pick(prefixes);
      } else {
        const prefixes = [
          `${basePrompt} que empiece con la letra "${letter}"`,
          `${basePrompt} con la letra "${letter}"`,
          `${basePrompt} que comience con "${letter}"`
        ];
        text = pick(prefixes);
      }
    }
  } else if (difficulty === 'hardcore') {
    // Hardcore mode: mostly "que contenga la letra/sílaba" (70% chance)
    const isContaining = Math.random() < 0.7;
    if (isContaining) {
      // 50% chance of syllable, 50% chance of rare letter containing
      const useSyllable = Math.random() < 0.5;
      if (useSyllable) {
        const syl = pick(SYLLABLES);
        const prefixes = [
          `Desafío: ${basePrompt} que contenga la sílaba "${syl}"`,
          `Rápido: ${basePrompt} que tenga las letras "${syl}" juntas`,
          `${basePrompt} (debe contener la sílaba "${syl}")`
        ];
        text = pick(prefixes);
      } else {
        const letter = pick(RARE_LETTERS);
        const prefixes = [
          `${basePrompt} que contenga la letra "${letter}"`,
          `${basePrompt} (debe contener la letra "${letter}")`,
          `Tensión: ${basePrompt} con la letra "${letter}"`
        ];
        text = pick(prefixes);
      }
    } else {
      // 30% chance of other rules (rare starting or exact length)
      const roll = Math.random();
      if (roll < 0.5) {
        const letter = pick(RARE_LETTERS);
        const prefixes = [
          `Tensión: ${basePrompt} que empiece con "${letter}"`,
          `Rápido: ${basePrompt} que comience con la letra "${letter}"`,
          `¡Complicado! ${basePrompt} con la letra "${letter}"`
        ];
        text = pick(prefixes);
      } else {
        const len = pick([4, 5, 6]);
        const prefixes = [
          `Se busca: ${basePrompt} de exactamente ${len} letras`,
          `Mencioná ${basePrompt.toLowerCase()} que tenga exactamente ${len} letras`,
          `${basePrompt} (debe tener exactamente ${len} letras)`
        ];
        text = pick(prefixes);
      }
    }
  } else if (difficulty === 'chaos') {
    // Chaos mode: absurd constraints, forbidden letters, English translation, double letters, gritando
    const roll = Math.random();
    if (roll < 0.3) {
      // Forbidden letter! (Extremely fun!)
      const forbidden = pick(PROHIBITED_LETTERS);
      const prefixes = [
        `¡ALERTA! ${basePrompt} SIN usar la letra "${forbidden}"`,
        `¡CAOS! Nombrá ${basePrompt.toLowerCase()} que NO contenga la letra "${forbidden}"`,
        `${basePrompt} (¡Prohibido usar la letra "${forbidden}"!)`
      ];
      text = pick(prefixes);
    } else if (roll < 0.5) {
      // English translation
      const prefixes = [
        `¡EN INGLÉS! Decí ${basePrompt.toLowerCase()} traducido al inglés`,
        `¡TRANSLATE! ${basePrompt} en inglés`,
        `Decí ${basePrompt.toLowerCase()} pero dilo en inglés`
      ];
      text = pick(prefixes);
    } else if (roll < 0.7) {
      // Two-letter constraint (Starts with X, ends with Y)
      const start = pick(COMMON_LETTERS);
      let end = pick(COMMON_LETTERS);
      while (end === start) {
        end = pick(COMMON_LETTERS);
      }
      const prefixes = [
        `Doble reto: ${basePrompt} que empiece con "${start}" y termine con "${end}"`,
        `¡De locos! ${basePrompt} de la "${start}" a la "${end}"`
      ];
      text = pick(prefixes);
    } else if (roll < 0.85) {
      // Screaming mode
      const letter = pick(COMMON_LETTERS);
      const prefixes = [
        `¡MODO GRITO! Decí ${basePrompt.toLowerCase()} con la letra "${letter}" gritando`,
        `¡A los gritos! ${basePrompt} que comience con "${letter}"`
      ];
      text = pick(prefixes);
    } else {
      // Mimic mode
      const prefixes = [
        `¡MÍMICA! Mencioná ${basePrompt.toLowerCase()} pero haz su mímica primero`,
        `¡Acción! ${basePrompt} (debes actuarlo antes de pasar)`
      ];
      text = pick(prefixes);
    }
  } else {
    // Normal mode: Standard clean challenges (mostly "que contenga la letra")
    const isContaining = Math.random() < 0.7; // 70% chance of containing
    const letter = pick(COMMON_LETTERS);
    if (isContaining) {
      const prefixes = [
        `${basePrompt} que tenga la letra "${letter}"`,
        `${basePrompt} que contenga la letra "${letter}"`,
        `${basePrompt} (debe contener la letra "${letter}")`
      ];
      text = pick(prefixes);
    } else {
      const roll = Math.random();
      if (roll < 0.5) {
        const prefixes = [
          `${basePrompt} que empiece con la letra "${letter}"`,
          `${basePrompt} con la letra "${letter}"`,
          `${basePrompt} que comience con "${letter}"`
        ];
        text = pick(prefixes);
      } else {
        const prefixes = [
          `${basePrompt} que termine con la letra "${letter}"`,
          `${basePrompt} que finalice en la letra "${letter}"`,
          `${basePrompt} que termine con "${letter}"`
        ];
        text = pick(prefixes);
      }
    }
  }

  return { text, categoryTitle };
}
