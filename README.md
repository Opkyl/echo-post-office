[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/Opkyl/echo-post-office/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/Opkyl/echo-post-office/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

# Echo Post Office

A word-ladder game where every word you change transforms the scene. You are the
keeper of a small post office at dusk: each letter you deliver rewrites the world
outside the window.

## How to play

Each level gives you a start word and a target word. Change **one letter at a time**
to walk from one to the other, inside the step limit. Every word you make changes
the scene — a rope bridge appears, the rain stops and the lamps light, the wind
becomes a dinner party, a garden wakes up, hope arrives in a letter.

- **5 levels:** COLD → CORD, RAIN → PAIN, WIND → WINE, DARK → PARK, HOME → HOPE
- **Controls:** click a letter tile to select it, then click a letter or type it on
  the keyboard; Enter confirms the word, Backspace undoes a step.
- **Hints:** 2 per level (costs 50 points). Stars and a score at the end of each level.
- **Goal:** reach the target word before you run out of steps.

## Run it

Serve the game folder and open it in desktop Chrome (no install, no network):

```sh
node serve.ts
# open http://localhost:8080
```

Or open `game/index.html` directly from any static server. The hand-in program
(`main.ts`, Node 22, standard library only) copies `game/` and `screenshots/` to
`$MAKEFUN_OUTPUT_DIR` and writes the dossier:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see LICENSE. Built by Zou Yong.

Built with [make.fun](https://make.fun) · referral code mtym59tx
