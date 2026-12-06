// Echo Post Office: keyboard and mouse. The player edits the word in place:
// pick a letter tile, type or click a letter, Enter sends the word.
// One listener on #app (delegation) and one on the document.
import { tryWord, hint, startGame, startLevel, nextLevel, replayLevel, showHowto, undoStep } from './game.js';

function setDraftLetter(game, position, letter) {
  game.draft = game.draft.slice(0, position) + letter + game.draft.slice(position + 1);
  game.selected = (position + 1) % 4;
}

function submitDraft(game) {
  const result = tryWord(game, game.draft);
  if (result.ok) game.draft = game.word;
  else game.draft = game.word;
}

/** Wire up input for a game; `redraw` re-renders after every change. */
export function bindInput(game, root, redraw) {
  root.addEventListener('click', (event) => {
    const tile = event.target.closest('.tile');
    if (tile) {
      game.selected = Number(tile.dataset.pos);
      redraw();
      return;
    }
    const key = event.target.closest('.key');
    if (key) {
      setDraftLetter(game, game.selected, key.dataset.letter);
      redraw();
      return;
    }
    const action = event.target.closest('[data-action]');
    if (!action) return;
    const name = action.dataset.action;
    if (name === 'start') startGame(game);
    else if (name === 'submit') submitDraft(game);
    else if (name === 'undo') undoStep(game);
    else if (name === 'hint') hint(game);
    else if (name === 'howto') showHowto(game);
    else if (name === 'next') nextLevel(game);
    else if (name === 'replay') replayLevel(game);
    else if (name === 'restart') startGame(game);
    redraw();
  });

  document.addEventListener('keydown', (event) => {
    if (game.screen !== 'play') {
      if (event.key === 'Enter' && game.screen === 'howto') { startGame(game); redraw(); }
      return;
    }
    if (event.key === 'ArrowLeft') {
      game.selected = (game.selected + 3) % 4;
      redraw();
    } else if (event.key === 'ArrowRight') {
      game.selected = (game.selected + 1) % 4;
      redraw();
    } else if (/^[a-zA-Z]$/.test(event.key)) {
      setDraftLetter(game, game.selected, event.key.toUpperCase());
      redraw();
    } else if (event.key === 'Enter') {
      submitDraft(game);
      redraw();
    } else if (event.key === 'Backspace') {
      event.preventDefault();
      undoStep(game);
      redraw();
    }
  });
}
