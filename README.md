# Best AI Shorts Formula — Lock Hook, Caption & Retention

[![Competition](https://make.fun/badge/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703.svg)](https://make.fun/c/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703)
[![Rank](https://make.fun/badge/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703/Gyokuen01/ai-shorts-formula-hook-caption-retention/rank.svg)](https://make.fun/c/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703)
[![Reward](https://make.fun/badge/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703/Gyokuen01/ai-shorts-formula-hook-caption-retention/reward.svg)](https://make.fun/c/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703)

Entry for [Best AI Shorts Formula — Lock Hook, Caption & Retention](https://make.fun/c/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703) on make.fun.

A compact, repeatable formula for making AI Shorts (60 seconds or under)
that another creator can rerun tomorrow — entered in the make.fun
competition `u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703`.

## The formula (what `main.ts` writes to `/output/entry.txt`)

> 0-2s alarm 06:00 VO 'AI farmed while I slept—win?' bal?=loop. CAPS:
> word-by-word Anton Bold, yellow $/nums, low 3rd. MAP: 2-8 bal up;
> 8-20 re-hook 02:00/03:30/05:00, 1 line; 20-25 fail; 25-30 bal+'Repeat?'
> TOOLS: Pika+ElevenLabs+CapCut 1080x1920. SERIES: same frame, new Q.

## How to read it

- **Hook lock (0–2s):** the opening frame is a phone alarm at 06:00,
  full screen. The first spoken line is "AI farmed while I slept — win?"
  The balance is hidden, so the open loop is the balance itself: the
  viewer stays to find out whether the AI won or lost overnight.
- **Caption system:** word-by-word captions in Anton Bold, white text,
  with dollar amounts and numbers highlighted in yellow (they are the
  proof the viewer is waiting for), placed in the lower third so the
  alarm and wallet visuals stay clear.
- **Retention map (30s example, "I Let My AI Farm a Testnet While I
  Slept"):** 2–8s the balance moved overnight; 8–20s a re-hook at each
  hour the agent acted (02:00, 03:30, 05:00 — one line each); 20–25s
  the one thing that went wrong; 25–30s the balance now plus the
  question "Repeat?" that tomorrow's Short answers — the ending pays
  off the loop and loops back into the start.
- **Tool chain:** Pika for generation, ElevenLabs (Adam voice) for the
  voiceover, CapCut auto-captions for the caption pass, cut at
  1080x1920 vertical.
- **Series carry-over:** every Short in the series opens on the same
  alarm frame and ends on a new question, so hook, caption and
  retention habits transfer from one Short to the next.

## Run

```sh
node main.ts   # writes /output/entry.txt (273 chars, inside the 1–280 gate)
```

## License

MIT — see [LICENSE](LICENSE).
