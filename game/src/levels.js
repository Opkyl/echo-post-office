// The five letters of Echo Post Office: each level is one word ladder.
// Start word, target word and the step limit come from the design; the
// scene is what the word change does to the world.
export const LEVELS = [
  {
    id: 1,
    start: 'COLD',
    target: 'CORD',
    limit: 3,
    title: 'The Rope Bridge',
    flavor: 'The post office is cold. Change one letter — a rope bridge appears.',
    sceneBefore: 'A cold blue ravine. No way across.',
    sceneAfter: 'A rope bridge, woven from the word itself, spans the ravine.',
  },
  {
    id: 2,
    start: 'RAIN',
    target: 'PAIN',
    limit: 4,
    title: 'The Rain Stops',
    flavor: 'Rain hammers the roof. Change one letter — the rain stops and the lamps light.',
    sceneBefore: 'Rain over the rooftops. The lamps are dark.',
    sceneAfter: 'The rain has stopped. Every lamp in the street is lit.',
  },
  {
    id: 3,
    start: 'WIND',
    target: 'WINE',
    limit: 4,
    title: 'The Dinner Party',
    flavor: 'Wind rattles the shutters. Change one letter — the wind becomes a dinner party.',
    sceneBefore: 'Wind rattles the shutters. The table is bare.',
    sceneAfter: 'Candles, glasses, a table set for friends: the wind became a dinner party.',
  },
  {
    id: 4,
    start: 'DARK',
    target: 'PARK',
    limit: 4,
    title: 'The Garden Wakes',
    flavor: 'The garden is dark. Change one letter — the garden wakes up.',
    sceneBefore: 'A dark garden. Nothing stirs.',
    sceneAfter: 'Flowers open and fireflies rise: the garden has woken up.',
  },
  {
    id: 5,
    start: 'HOME',
    target: 'HOPE',
    limit: 3,
    title: 'Hope in the Letter',
    flavor: 'A letter waits on the desk. Change one letter — hope is inside the letter.',
    sceneBefore: 'A sealed letter on the desk. The room is quiet.',
    sceneAfter: 'The letter glows. Hope is inside it, addressed to you.',
  },
];

// Every word the game accepts: four letters only. The starts, the targets,
// their one-letter neighbours, and a few more common words to explore with.
// A guess must be in this list and differ from the current word by exactly
// one letter.
export const WORDS = new Set([
  // Level 1: COLD -> CORD and neighbours
  'BOLD', 'COLD', 'CORD', 'FOLD', 'GOLD', 'HOLD', 'SOLD', 'TOLD', 'WOLD',
  'COLT', 'COED', 'COLE', 'COLS', 'FORD', 'LORD', 'CARD', 'CURD', 'WORD',
  // Level 2: RAIN -> PAIN and neighbours
  'GAIN', 'MAIN', 'PAIN', 'RAID', 'RAIL', 'RAIN', 'FAIN', 'RUIN', 'SAIN',
  // Level 3: WIND -> WINE and neighbours
  'BIND', 'FIND', 'HIND', 'KIND', 'MIND', 'WILD', 'WINE', 'WING', 'WINS',
  'WINK', 'WIND', 'WEND', 'WAND', 'WANT', 'WARM', 'WAVE', 'WELL', 'WENT',
  // Level 4: DARK -> PARK and neighbours
  'BARK', 'DARK', 'DARN', 'DART', 'LARK', 'MARK', 'PARK', 'DARE', 'DEAR',
  // Level 5: HOME -> HOPE and neighbours
  'COME', 'DOME', 'HOME', 'HONE', 'HOPE', 'HOSE', 'HOVE', 'ROME', 'TOME',
  // Room to explore: more common four-letter words
  'LOVE', 'TIME', 'PLAY', 'GAME', 'STAR', 'MOON', 'BOOK', 'DOOR', 'FISH',
  'BIRD', 'TREE', 'FIRE', 'CARE', 'FARE', 'HARE', 'MARE', 'PARE', 'LAMP',
  'LATE', 'LIFE', 'LINE', 'LION', 'LIST', 'LIVE', 'LOAD', 'LOCK', 'LONG',
  'LOOK', 'LOST', 'NOTE', 'OPEN', 'OVER', 'PAGE', 'PAIR', 'PALE', 'PANE',
  'PART', 'PASS', 'PAST', 'PATH', 'PEAR', 'PEEK', 'PEER', 'PICK', 'PILE',
  'PINE', 'PINK', 'PIPE', 'PITY', 'PLAN', 'POEM', 'POET', 'POLE', 'POND',
  'POOL', 'POOR', 'PORT', 'POSE', 'POST', 'POUR', 'RICE', 'RICH', 'RIDE',
  'RING', 'RISE', 'RISK', 'ROAD', 'ROAM', 'ROAR', 'ROCK', 'ROLE', 'ROLL',
  'ROOF', 'ROOM', 'ROOT', 'ROPE', 'ROSE', 'RUDE', 'RULE', 'RUSH', 'SAFE',
  'SAIL', 'SALE', 'SALT', 'SAME', 'SAND', 'SANG', 'SANK', 'SAVE', 'SEAL',
  'SEAT', 'SEED', 'SEEK', 'SEEM', 'SEEN', 'SELL', 'SEND', 'SENT', 'SHIP',
  'SHOE', 'SHOP', 'SHOT', 'SHOW', 'SHUT', 'SICK', 'SIDE', 'SIGH', 'SIGN',
  'SILK', 'SING', 'SINK', 'SITE', 'SIZE', 'SKIN', 'SKIP', 'SLIP', 'SLOW',
  'SNOW', 'SOAP', 'SOFT', 'SOIL', 'SOLE', 'SOLO', 'SONG', 'SOON', 'SORE',
  'SORT', 'SOUL', 'SOUP', 'SOUR', 'SPOT', 'STAY', 'STEM', 'STEP', 'STIR',
  'STOP', 'TALE', 'TALK', 'TALL', 'TAME', 'TANK', 'TAPE', 'TASK', 'TEAM',
  'TEAR', 'TELL', 'TENT', 'TERM', 'TEST', 'TEXT', 'THAN', 'THAT', 'THEM',
  'THEN', 'THEY', 'THIN', 'THIS', 'TIDE', 'TIED', 'TIER', 'TILE', 'TILL',
  'TILT', 'TINY', 'TIRE', 'TOAD', 'TOIL', 'TOLL', 'TOMB', 'TONE', 'TOOK',
  'TOOL', 'TOOT', 'TOPS', 'TORE', 'TORN', 'TORT', 'TOSS', 'TOUR', 'TOWN',
  'TOYS', 'TRAP', 'TRAY', 'TREE', 'TREK', 'TRIM', 'TRIO', 'TRIP', 'TROD',
  'TRUE', 'TUBE', 'TUCK', 'TUFT', 'TUNE', 'TURF', 'TURN', 'TUSK', 'TWIG',
  'TWIN', 'TYPE', 'UGLY', 'UNDO', 'UNIT', 'UNTO', 'UPON', 'USED', 'USER',
  'VAIN', 'VALE', 'VANE', 'VARY', 'VASE', 'VAST', 'VEIL', 'VEIN', 'VENT',
  'VERB', 'VERY', 'VEST', 'VETO', 'VIAL', 'VICE', 'VIEW', 'VINE', 'VISA',
  'VISE', 'VOID', 'VOLT', 'VOTE', 'WADE', 'WAGE', 'WAIL', 'WAIT', 'WAKE',
  'WALK', 'WALL', 'WAND', 'WANE', 'WANT', 'WARD', 'WARM', 'WARN', 'WART',
  'WASH', 'WASP', 'WAST', 'WATT', 'WAVE', 'WAXY', 'WEAK', 'WEAL', 'WEAN',
  'WEAR', 'WEED', 'WEEK', 'WEEP', 'WEIR', 'WELD', 'WELL', 'WELT', 'WENT',
  'WERE', 'WEST', 'WHAM', 'WHAT', 'WHEN', 'WHET', 'WHIM', 'WHIP', 'WHIR',
  'WHIT', 'WHIZ', 'WHOM', 'WICK', 'WIDE', 'WIFE', 'WILD', 'WILE', 'WILL',
  'WILT', 'WILY', 'WIND', 'WINE', 'WING', 'WINK', 'WINN', 'WINS', 'WINY',
  'WIPE', 'WIRE', 'WISE', 'WISH', 'WISP', 'WITH', 'WOLF', 'WOMB', 'WONK',
  'WONT', 'WOOD', 'WOOF', 'WOOL', 'WOOS', 'WORD', 'WORE', 'WORK', 'WORM',
  'WORN', 'WORT', 'WOVE', 'WRAP', 'WREN', 'WRIT', 'YARD', 'YARN', 'YAWN',
  'YEAH', 'YEAR', 'YELL', 'YELP', 'YETI', 'YOGA', 'YOKE', 'YOLK',
  'YORE', 'YOUR', 'YULE', 'ZERO', 'ZEST', 'ZINC', 'ZONE', 'ZOOM',
]);
