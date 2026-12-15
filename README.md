# spot-difference-game

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/ridgax/spot-difference-game/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/ridgax/spot-difference-game/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

**Twinlight Atelier** — a spot-the-difference hunt through six hand-painted scenes that play offline in a desktop browser. A conservatory garden, a harbor at dusk, a bakery window, a snowy mountain observatory, a rainy bookshop lane and a clockwork fair each come with a twin picture: 7 to 10 differences hide in plain sight — a rose bed repainted gold, a lighthouse beam switched on, cherries turned blue, a planet that lost its ring, an umbrella changed in the rain, a ferris cabin swapped. Click either picture to ring a find in both; the counter pips and the "3 remain" readout always say how many are left. Wrong clicks dim the fading-light timer by 6 seconds, combos climb the score, three hints per painting ring the neighbourhood of a hiding difference, and a 2× magnifier lens follows your cursor for the stubborn ones. Finish a painting for up to three stars, unlock the next, and clear all six for the campaign score. Every scene is procedural canvas art with a deterministic seed, so both panels share identical texture and only the deliberate differences change. Synthesized WebAudio chimes, no assets, no network requests.

Controls: **click** either picture to mark a difference, **H** hint, **Z** magnifier lens, **Tab** switch picture, **arrows/WASD** move the crosshair, **Enter** mark, **R** restart, **Esc** paintings, **M** mute.

## Run it

Serve `game/` with any static HTTP server and open it in desktop Chrome, for example:

```sh
python3 -m http.server --directory game 8080   # then open http://localhost:8080
```

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>
