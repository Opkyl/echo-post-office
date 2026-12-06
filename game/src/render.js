// Echo Post Office: everything the player sees. One render per state;
// the scene is drawn from the current word, so every word change moves it.
import {
  SCREEN_HOWTO, SCREEN_PLAY, SCREEN_END, SCREEN_DONE,
  levelOf, progress, totalStars,
} from './game.js';
import { LEVELS } from './levels.js';

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

function letterTiles(game) {
  return game.draft.split('').map((letter, i) => (
    `<button class="tile${i === game.selected ? ' selected' : ''}" data-pos="${i}" ` +
    `aria-label="letter ${i + 1}, ${letter}">${letter}</button>`
  )).join('');
}

function keyboard() {
  return `<div class="keyboard">` + ALPHABET.split('').map((letter) => (
    `<button class="key" data-letter="${letter}">${letter}</button>`
  )).join('') + `</div>`;
}

function historyChips(game) {
  return game.history.map((word, i) => (
    `<span class="chip${i === game.history.length - 1 ? ' current' : ''}">${word}</span>`
  )).join('<span class="arrow">→</span>');
}

/** The scene for a level: "before" elements fade as "after" elements arrive,
    driven by how much of the word already matches the target. */
function sceneHTML(game) {
  const level = levelOf(game);
  const p = progress(game);
  const done = game.word === level.target;
  const caption = done ? level.sceneAfter
    : p > 0 ? 'The world is changing — keep going.'
    : level.sceneBefore;
  return `<div class="scene scene-${level.id}" style="--p:${p}">
    <div class="scene-before">${sceneBeforeArt(level.id)}</div>
    <div class="scene-after">${sceneAfterArt(level.id)}</div>
    <div class="scene-caption">${caption}</div>
  </div>`;
}

// Small CSS-art pieces per level. The "before" art is the world as the level
// opens; the "after" art is what the target word brings.
function sceneBeforeArt(id) {
  if (id === 1) return `<div class="cliffs">▲ &nbsp; ▲</div><div class="gap">❄ ❄ ❄</div>`;
  if (id === 2) return `<div class="rain"><i></i><i></i><i></i><i></i><i></i><i></i></div><div class="roofs">▂▄▆▂▄</div>`;
  if (id === 3) return `<div class="wind">〰 〰 〰</div><div class="table-bare">▭</div>`;
  if (id === 4) return `<div class="dark-garden">✦ &nbsp; ✦ &nbsp; ✦</div>`;
  return `<div class="desk">✉</div><div class="room-quiet">· · ·</div>`;
}

function sceneAfterArt(id) {
  if (id === 1) return `<div class="bridge">║═════════║</div>`;
  if (id === 2) return `<div class="lamps">🏮 🏮 🏮</div><div class="clear-sky">☾</div>`;
  if (id === 3) return `<div class="dinner">🕯 🍷 🍷 🕯</div><div class="candles">✦ ✦</div>`;
  if (id === 4) return `<div class="flowers">🌷 🌼 🌸 🌷</div><div class="fireflies">✦ ✦ ✦</div>`;
  return `<div class="glow">☀</div><div class="letter-open">✉ → 💌</div>`;
}

function renderHowto(game) {
  return `<div class="screen howto">
    <div class="masthead">✉ ECHO POST OFFICE ✉</div>
    <h1>Every letter you change<br>changes the world.</h1>
    <p class="tagline">A word-ladder game in five small letters. Start with one word,
    change one letter at a time, and arrive at another — and watch the
    room, the street and the garden change with the word.</p>
    <div class="rules">
      <h2>How to play</h2>
      <ol>
        <li><b>Change one letter</b> of the word to make a new real word.</li>
        <li>Reach the <b>target word</b> before your steps run out.</li>
        <li>Every new word <b>changes the scene</b> — the word <i>is</i> the world.</li>
        <li>Exploring new words earns points; a hint costs ${50}.</li>
      </ol>
      <h2>Controls</h2>
      <p><b>Mouse:</b> click a letter tile, then click a letter on the keyboard below — or click a tile and type. <b>Keyboard:</b> ← → move between letters, type a letter to change it, Enter to send the word, Backspace to undo a step.</p>
      <h2>The twist</h2>
      <p>The word is not just the puzzle — it is the place. COLD becomes CORD and a rope bridge appears. RAIN becomes PAIN and the rain stops. The letter you write rewrites the evening.</p>
    </div>
    <div class="levels">
      ${LEVELS.map((level) => `<div class="level-row"><span class="level-num">${level.id}</span><span class="level-words">${level.start} → ${level.target}</span><span class="level-title">${level.title}</span><span class="level-limit">${level.limit} steps</span></div>`).join('')}
    </div>
    <button class="big-btn" data-action="start">Deliver the first letter →</button>
    <p class="foot">Five levels · about three minutes · no sound, no network, just words.</p>
  </div>`;
}

function renderPlay(game) {
  const level = levelOf(game);
  return `<div class="screen play">
    <div class="topbar">
      <span class="level-label">Level ${level.id} of ${LEVELS.length} — ${level.title}</span>
      <span class="score">Score ${game.score}</span>
    </div>
    ${sceneHTML(game)}
    <p class="flavor">${level.flavor}</p>
    <div class="word-row">
      <div class="tiles">${letterTiles(game)}</div>
      <div class="target">→ <span class="target-word">${level.target}</span></div>
    </div>
    <p class="feedback ${game.feedbackKind}">${game.feedback}</p>
    <p class="hint-line">${game.hintText}</p>
    ${keyboard()}
    <div class="actions">
      <button class="btn" data-action="submit">Send the word ⏎</button>
      <button class="btn" data-action="undo">Undo a step ⌫</button>
      <button class="btn" data-action="hint">Hint (−${50}) · ${2 - game.hintsUsed} left</button>
      <button class="btn" data-action="howto">How to play</button>
    </div>
    <div class="status">
      <span>Steps left: <b>${game.stepsLeft}</b> of ${level.limit}</span>
      <span>Level score: <b>${game.levelScore}</b></span>
      <span>Words found: <b>${game.found.size - 1}</b></span>
    </div>
    <div class="history">${historyChips(game)}</div>
  </div>`;
}

function renderEnd(game) {
  const level = levelOf(game);
  const solved = game.word === level.target;
  return `<div class="screen end">
    <div class="topbar"><span class="level-label">Level ${level.id} — ${level.title}</span><span class="score">Score ${game.score}</span></div>
    ${sceneHTML(game)}
    <h1>${solved ? `You delivered ${level.target}!` : 'Out of steps'}</h1>
    <p class="end-stars">${solved ? '★'.repeat(game.stars[game.levelIndex]) + '☆'.repeat(3 - game.stars[game.levelIndex]) : '☆☆☆'}</p>
    <p class="tagline">${solved ? level.sceneAfter : `The target was ${level.target}. The post office keeps the letter — try again.`}</p>
    <p class="end-score">Level score: <b>${game.levelScore}</b> · Total: <b>${game.score}</b></p>
    <div class="history">${historyChips(game)}</div>
    <div class="actions">
      ${solved && game.levelIndex + 1 < LEVELS.length
        ? `<button class="big-btn" data-action="next">Next letter →</button>`
        : solved
          ? `<button class="big-btn" data-action="next">See the whole delivery →</button>`
          : ''}
      <button class="btn" data-action="replay">Replay this level</button>
      <button class="btn" data-action="howto">How to play</button>
    </div>
  </div>`;
}

function renderDone(game) {
  return `<div class="screen done">
    <div class="masthead">✉ ECHO POST OFFICE ✉</div>
    <h1>All five letters delivered.</h1>
    <p class="end-stars">${'★'.repeat(totalStars(game))}${'☆'.repeat(15 - totalStars(game))}</p>
    <p class="tagline">Cold became a bridge, rain became lamplight, wind became a dinner,
    darkness became a garden, and home became hope. The post office closes for the night.</p>
    <p class="end-score">Final score: <b>${game.score}</b> · Stars: <b>${totalStars(game)} / 15</b></p>
    <div class="levels">
      ${LEVELS.map((level, i) => `<div class="level-row"><span class="level-num">${level.id}</span><span class="level-words">${level.start} → ${level.target}</span><span class="level-title">${level.title}</span><span class="level-limit">${'★'.repeat(game.stars[i])}${'☆'.repeat(3 - game.stars[i])}</span></div>`).join('')}
    </div>
    <button class="big-btn" data-action="restart">Deliver them again ↺</button>
  </div>`;
}

/** Draw the game's current screen into #app. */
export function render(game, root) {
  if (game.screen === SCREEN_HOWTO) root.innerHTML = renderHowto(game);
  else if (game.screen === SCREEN_PLAY) root.innerHTML = renderPlay(game);
  else if (game.screen === SCREEN_END) root.innerHTML = renderEnd(game);
  else root.innerHTML = renderDone(game);
}
