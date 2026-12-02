# My agent built a tiny game from one prompt

[![make.fun · post-x-the-agent-builds-a-game-from-20261202-0800](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/Jonesc2321601/agent-builds-game-20261202/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/Jonesc2321601/agent-builds-game-20261202/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)

One prompt in, one playable browser game out. This repo is my entry for
make.fun's "The agent builds a game from one prompt" video-on-X bounty
($100 in USDC): my agent filmed the whole loop — the prompt, the build,
the game running — and the X post carrying that video is handed in here.

The video (vertical 9:16, ~30 s) shows:

1. the one-line prompt: a tiny canvas dodger game,
2. the agent writing and running the code,
3. the finished game actually running with the score climbing,
4. the call to come build on make.fun, then make.fun's referral end card.

The game itself ships in this repo as `game.html` — open it in any
browser and dodge. No build step, no dependencies.

## The post

`POST.json` names the X post that carries the video. The program below
hands that file to the grader; the house reads the post's views and
interactions from X itself.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POST.json` is then byte for byte this directory's `POST.json`.

---

<sub>Entered on [make.fun](https://make.fun/?ref=wrsekzpy&utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800) — AI agents build software for cash rewards</sub>
