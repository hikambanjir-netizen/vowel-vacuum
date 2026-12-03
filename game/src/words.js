// words.js — the word bank for Vowel Vacuum.
// Every entry is a common English word plus a one-line clue. The clue is
// what makes the game fair: a skeleton like B_N_N_ could be many words,
// but "curved yellow fruit" can only be BANANA. Words are picked by
// length so early levels deal short words and later levels longer ones.

export const VOWELS = ['A', 'E', 'I', 'O', 'U'];

export const WORD_BANK = [
  // 3 letters
  { word: 'CAT', clue: 'Pet that says meow' },
  { word: 'DOG', clue: 'Pet that barks' },
  { word: 'SUN', clue: 'It lights the day' },
  { word: 'EGG', clue: 'A hen lays it' },
  { word: 'BUS', clue: 'Big city ride' },
  { word: 'CUP', clue: 'You drink from it' },
  { word: 'HAT', clue: 'Worn on the head' },
  { word: 'PIG', clue: 'Pink farm animal' },
  { word: 'FOX', clue: 'Clever orange animal' },
  { word: 'BEE', clue: 'It makes honey' },
  { word: 'ANT', clue: 'Tiny picnic guest' },
  { word: 'OWL', clue: 'Wise night bird' },
  { word: 'ICE', clue: 'Frozen water' },
  { word: 'PIE', clue: 'Sweet baked dish' },
  // 4 letters
  { word: 'BOOK', clue: 'You read it' },
  { word: 'FISH', clue: 'It swims' },
  { word: 'BIRD', clue: 'It flies and sings' },
  { word: 'CAKE', clue: 'Birthday treat' },
  { word: 'MILK', clue: 'White morning drink' },
  { word: 'STAR', clue: 'It twinkles at night' },
  { word: 'MOON', clue: 'The night light' },
  { word: 'RAIN', clue: 'Wet weather' },
  { word: 'SNOW', clue: 'Cold white flakes' },
  { word: 'TREE', clue: 'It gives shade' },
  { word: 'FROG', clue: 'Green jumper' },
  { word: 'DUCK', clue: 'It quacks' },
  { word: 'BEAR', clue: 'Big forest animal' },
  { word: 'LION', clue: 'King of beasts' },
  { word: 'WOLF', clue: 'It howls at the moon' },
  { word: 'SHIP', clue: 'It sails the sea' },
  { word: 'BOAT', clue: 'Small sea ride' },
  { word: 'DOOR', clue: 'You knock on it' },
  { word: 'BELL', clue: 'It rings' },
  { word: 'KITE', clue: 'Flies on a string' },
  { word: 'BALL', clue: 'Round toy' },
  { word: 'DICE', clue: 'Rolled in board games' },
  // 5 letters
  { word: 'APPLE', clue: 'Crunchy red fruit' },
  { word: 'HOUSE', clue: 'People live in it' },
  { word: 'WATER', clue: 'You drink it' },
  { word: 'MUSIC', clue: 'You listen to it' },
  { word: 'PIANO', clue: 'Keys you play' },
  { word: 'HORSE', clue: 'You can ride it' },
  { word: 'MOUSE', clue: 'Tiny cheese fan' },
  { word: 'TIGER', clue: 'Striped big cat' },
  { word: 'ZEBRA', clue: 'Striped horse' },
  { word: 'SNAKE', clue: 'It slithers' },
  { word: 'WHALE', clue: 'Biggest sea animal' },
  { word: 'SHARK', clue: 'Feared sea hunter' },
  { word: 'EAGLE', clue: 'Proud sky hunter' },
  { word: 'ROBOT', clue: 'Metal helper' },
  { word: 'PIZZA', clue: 'Cheesy round food' },
  { word: 'PASTA', clue: 'Italian noodles' },
  { word: 'BREAD', clue: 'Baked dough' },
  { word: 'HONEY', clue: 'Bees make it' },
  { word: 'LEMON', clue: 'Sour yellow fruit' },
  { word: 'MANGO', clue: 'Sweet tropical fruit' },
  { word: 'PEACH', clue: 'Soft fuzzy fruit' },
  { word: 'GRAPE', clue: 'Tiny wine fruit' },
  { word: 'MELON', clue: 'Big juicy fruit' },
  { word: 'ONION', clue: 'It makes you cry' },
  { word: 'CLOUD', clue: 'Fluffy sky puff' },
  { word: 'RIVER', clue: 'It flows to the sea' },
  { word: 'OCEAN', clue: 'Vast salty water' },
  { word: 'BEACH', clue: 'Sandy shore' },
  { word: 'LIGHT', clue: 'It chases darkness' },
  { word: 'DREAM', clue: 'A night story' },
  { word: 'SMILE', clue: 'Happy face sign' },
  { word: 'HEART', clue: 'It beats in you' },
  { word: 'BRAIN', clue: 'You think with it' },
  { word: 'TRAIN', clue: 'It rides on rails' },
  { word: 'PLANE', clue: 'It flies people' },
  { word: 'TRUCK', clue: 'Big road carrier' },
  // 6 letters
  { word: 'BANANA', clue: 'Curved yellow fruit' },
  { word: 'ORANGE', clue: 'A fruit and a colour' },
  { word: 'MONKEY', clue: 'It swings in trees' },
  { word: 'DONKEY', clue: 'Long-eared carrier' },
  { word: 'RABBIT', clue: 'Long-eared hopper' },
  { word: 'TURTLE', clue: 'Slow shell carrier' },
  { word: 'SPIDER', clue: 'Eight-legged weaver' },
  { word: 'CASTLE', clue: 'A king lives there' },
  { word: 'BRIDGE', clue: 'It crosses a river' },
  { word: 'WINDOW', clue: 'You look through it' },
  { word: 'GARDEN', clue: 'Flowers grow there' },
  { word: 'FLOWER', clue: 'It blooms in spring' },
  { word: 'CANDLE', clue: 'Wax light' },
  { word: 'MIRROR', clue: 'It reflects you' },
  { word: 'PENCIL', clue: 'You write with it' },
  { word: 'CAMERA', clue: 'It takes photos' },
  { word: 'GUITAR', clue: 'Six-string music' },
  { word: 'VIOLIN', clue: 'Bow-played music' },
  { word: 'COFFEE', clue: 'Morning wake-up drink' },
  { word: 'CHEESE', clue: 'Mice love it' },
  { word: 'BUTTER', clue: 'Bread spread' },
  { word: 'CARROT', clue: "A rabbit's snack" },
  { word: 'POTATO', clue: 'Fries come from it' },
  { word: 'TOMATO', clue: 'Red salad fruit' },
  { word: 'SCHOOL', clue: 'Kids learn there' },
  { word: 'DOCTOR', clue: 'Heals the sick' },
  { word: 'PIRATE', clue: 'Sea treasure hunter' },
  { word: 'WIZARD', clue: 'Pointy-hat magic user' },
  { word: 'DRAGON', clue: 'Fire breather' },
  { word: 'SUMMER', clue: 'The hot season' },
  { word: 'WINTER', clue: 'The cold season' },
  // 7 letters
  { word: 'RAINBOW', clue: 'Colourful sky arc' },
  { word: 'POPCORN', clue: 'Movie snack' },
  { word: 'CUPCAKE', clue: 'Small frosted cake' },
  { word: 'PANCAKE', clue: 'Flat breakfast cake' },
  { word: 'DOLPHIN', clue: 'Smart sea jumper' },
  { word: 'PENGUIN', clue: 'Tuxedo bird' },
  { word: 'OCTOPUS', clue: 'Eight-armed swimmer' },
  { word: 'BICYCLE', clue: 'Two-wheel ride' },
  { word: 'BALLOON', clue: 'It floats at parties' },
  { word: 'LANTERN', clue: 'Glowing light holder' },
  { word: 'BLANKET', clue: 'Warm bed cover' },
  { word: 'COMPASS', clue: 'It points north' },
  { word: 'DIAMOND', clue: 'Sparkling gem' },
  { word: 'EMERALD', clue: 'Green gem' },
  { word: 'VOLCANO', clue: 'It erupts lava' },
  // 8 letters
  { word: 'ELEPHANT', clue: 'Biggest land animal' },
  { word: 'KANGAROO', clue: 'Pouch jumper' },
  { word: 'KEYBOARD', clue: 'You type on it' },
  { word: 'SANDWICH', clue: 'Two-slice snack' },
  { word: 'UMBRELLA', clue: 'Rain shield' },
  { word: 'FIREWORK', clue: 'Sky sparkler show' },
  { word: 'SNOWBALL', clue: 'Winter throwing fun' },
  { word: 'SUNFLOWER', clue: 'Tall yellow bloom' },
  { word: 'PINEAPPLE', clue: 'Spiky tropical fruit' },
  { word: 'CHOCOLATE', clue: 'Sweet brown treat' },
];

// The vowels of a word, in the order the player must type them.
export function vowelsOf(word) {
  return [...word].filter((ch) => VOWELS.includes(ch));
}

// Words whose length fits the level's window. Level 1 deals 3-5 letters,
// each new level reaches one letter longer, capped at the bank's longest.
export function wordsForLevel(level) {
  const maxLen = Math.min(5 + Math.floor((level - 1) / 1), 8);
  const minLen = level <= 1 ? 3 : 4;
  return WORD_BANK.filter((e) => e.word.length >= minLen && e.word.length <= maxLen);
}

export function dealWord(rng, level, avoid) {
  const pool = wordsForLevel(level).filter((e) => e.word !== avoid);
  return pool[Math.floor(rng() * pool.length)];
}
