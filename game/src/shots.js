// The screenshot scenes behind ?shot=howto|play|end. Each one plays the real
// rules forward from a fresh game with fixed words, so the frame is what a
// short game really looks like — and the same query always gives the same frame.
// No randomness anywhere: the seed query is accepted and ignored.
import { createGame, startLevel, tryWord, SCREEN_HOWTO, SCREEN_PLAY, SCREEN_END } from './game.js';

/** The word the play scene types: a real move, one letter from COLD, not the target. */
const PLAY_WORD = 'GOLD';

/**
 * Set `game` to the named scene (howto, play or end; any other name is howto)
 * and return the screen to draw.
 */
export function stageShot(name, game) {
  if (name === 'play') {
    startLevel(game, 0);
    tryWord(game, PLAY_WORD);
    return { screen: SCREEN_PLAY };
  }
  if (name === 'end') {
    startLevel(game, 0);
    tryWord(game, 'CORD');
    return { screen: SCREEN_END };
  }
  return { screen: SCREEN_HOWTO };
}

/** A fresh game staged for the named shot, for the page to render. */
export function gameForShot(name) {
  const game = createGame();
  stageShot(name, game);
  return game;
}
