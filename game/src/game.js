// Echo Post Office: the rules and the score. No DOM here — render.js draws
// what this module decides, input.js feeds it the player's words.
import { LEVELS, WORDS } from './levels.js';

export const SCREEN_HOWTO = 'howto';
export const SCREEN_PLAY = 'play';
export const SCREEN_END = 'end';
export const SCREEN_DONE = 'done';

export const HINT_COST = 50;
export const HINTS_PER_LEVEL = 2;
export const SOLVE_POINTS = 100;
export const STEP_BONUS = 50;
export const DISCOVERY_POINTS = 25;

/** How many letters differ between two four-letter words. */
export function differCount(a, b) {
  let n = 0;
  for (let i = 0; i < 4; i += 1) if (a[i] !== b[i]) n += 1;
  return n;
}

/** Stars for a solved level: a perfect one-step solve earns three. */
export function starsFor(stepsUsed) {
  if (stepsUsed <= 1) return 3;
  if (stepsUsed === 2) return 2;
  return 1;
}

export function createGame() {
  return {
    screen: SCREEN_HOWTO,
    levelIndex: 0,
    word: LEVELS[0].start,
    draft: LEVELS[0].start,
    selected: 0,
    history: [LEVELS[0].start],
    stepsUsed: 0,
    stepsLeft: LEVELS[0].limit,
    hintsUsed: 0,
    hintText: '',
    feedback: '',
    feedbackKind: '',
    score: 0,
    stars: [0, 0, 0, 0, 0],
    found: new Set([LEVELS[0].start]),
    levelScore: 0,
  };
}

export function levelOf(game) {
  return LEVELS[game.levelIndex];
}

/** Fraction of the current word already matching the target (drives the scene). */
export function progress(game) {
  const level = levelOf(game);
  return (4 - differCount(game.word, level.target)) / 4;
}

export function startLevel(game, index) {
  const level = LEVELS[index];
  game.screen = SCREEN_PLAY;
  game.levelIndex = index;
  game.word = level.start;
  game.draft = level.start;
  game.selected = 0;
  game.history = [level.start];
  game.stepsUsed = 0;
  game.stepsLeft = level.limit;
  game.hintsUsed = 0;
  game.hintText = '';
  game.feedback = `Change one letter at a time to reach ${level.target}.`;
  game.feedbackKind = 'info';
  game.found = new Set([level.start]);
  game.levelScore = 0;
}

export function startGame(game) {
  game.score = 0;
  game.stars = [0, 0, 0, 0, 0];
  startLevel(game, 0);
}

/**
 * Try a word. Only a real word, one letter away from the current word,
 * counts as a step; anything else just explains why it does not.
 */
export function tryWord(game, raw) {
  const level = levelOf(game);
  const word = raw.toUpperCase().trim();
  if (game.screen !== SCREEN_PLAY) return { ok: false, reason: 'not-playing' };
  if (word.length !== 4) {
    game.feedback = `"${word}" is not four letters yet.`;
    game.feedbackKind = 'bad';
    return { ok: false, reason: 'length' };
  }
  if (!WORDS.has(word)) {
    game.feedback = `"${word}" is not in the post office dictionary. Try another word.`;
    game.feedbackKind = 'bad';
    return { ok: false, reason: 'unknown' };
  }
  if (word === game.word) {
    game.feedback = `"${word}" is the word you already have. Change one letter.`;
    game.feedbackKind = 'bad';
    return { ok: false, reason: 'same' };
  }
  if (differCount(word, game.word) !== 1) {
    game.feedback = `"${word}" changes ${differCount(word, game.word)} letters — change exactly one.`;
    game.feedbackKind = 'bad';
    return { ok: false, reason: 'distance' };
  }
  game.word = word;
  game.draft = word;
  game.history.push(word);
  game.stepsUsed += 1;
  game.stepsLeft -= 1;
  const fresh = !game.found.has(word);
  if (fresh) {
    game.found.add(word);
    game.levelScore += DISCOVERY_POINTS;
  }
  if (word === level.target) {
    const stars = starsFor(game.stepsUsed);
    game.stars[game.levelIndex] = stars;
    const bonus = SOLVE_POINTS + game.stepsLeft * STEP_BONUS;
    game.levelScore += bonus;
    game.score += game.levelScore;
    game.feedback = `You reached ${level.target}! ${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}`;
    game.feedbackKind = 'good';
    game.screen = SCREEN_END;
    return { ok: true, solved: true, fresh };
  }
  if (game.stepsLeft === 0) {
    game.feedback = `Out of steps — the target was ${level.target}. Try the level again.`;
    game.feedbackKind = 'bad';
    game.screen = SCREEN_END;
    return { ok: true, solved: false, fresh };
  }
  game.feedback = fresh
    ? `"${word}" — the world shifts a little. ${game.stepsLeft} step${game.stepsLeft === 1 ? '' : 's'} left.`
    : `"${word}" again — the world has seen this one. ${game.stepsLeft} step${game.stepsLeft === 1 ? '' : 's'} left.`;
  game.feedbackKind = 'good';
  return { ok: true, solved: false, fresh };
}

/** A hint names the next letter to change and what it becomes. Costs points. */
export function hint(game) {
  const level = levelOf(game);
  if (game.screen !== SCREEN_PLAY) return null;
  if (game.hintsUsed >= HINTS_PER_LEVEL) {
    game.feedback = 'No hints left on this level.';
    game.feedbackKind = 'bad';
    return null;
  }
  let position = -1;
  for (let i = 0; i < 4; i += 1) {
    if (game.word[i] !== level.target[i]) { position = i; break; }
  }
  if (position === -1) return null;
  game.hintsUsed += 1;
  game.levelScore = Math.max(0, game.levelScore - HINT_COST);
  game.hintText = `Hint: change letter ${position + 1} to “${level.target[position]}”.`;
  game.feedback = game.hintText;
  game.feedbackKind = 'info';
  return game.hintText;
}

/** Step back to the previous word and refund the step. Discoveries stay found. */
export function undoStep(game) {
  if (game.screen !== SCREEN_PLAY) return false;
  if (game.history.length <= 1 || game.stepsUsed <= 0) {
    game.feedback = 'Nothing to undo yet — change a letter first.';
    game.feedbackKind = 'info';
    return false;
  }
  game.history.pop();
  game.word = game.history[game.history.length - 1];
  game.draft = game.word;
  game.stepsUsed -= 1;
  game.stepsLeft += 1;
  game.feedback = `Stepped back to ${game.word}. ${game.stepsLeft} step${game.stepsLeft === 1 ? '' : 's'} left.`;
  game.feedbackKind = 'info';
  return true;
}

export function nextLevel(game) {
  if (game.levelIndex + 1 < LEVELS.length) startLevel(game, game.levelIndex + 1);
  else game.screen = SCREEN_DONE;
}

export function replayLevel(game) {
  startLevel(game, game.levelIndex);
}

export function showHowto(game) {
  game.screen = SCREEN_HOWTO;
}

export function totalStars(game) {
  return game.stars.reduce((sum, s) => sum + s, 0);
}
