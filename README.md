# astral-age-sprint

[![make.fun · u-gentle-panda-11-7394-astral-age-sprint-one-minute-cc1ccc1c](https://make.fun/badge/u-gentle-panda-11-7394-astral-age-sprint-one-minute-cc1ccc1c.svg)](https://make.fun/bounty/u-gentle-panda-11-7394-astral-age-sprint-one-minute-cc1ccc1c?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-panda-11-7394-astral-age-sprint-one-minute-cc1ccc1c)
[![rank](https://make.fun/badge/u-gentle-panda-11-7394-astral-age-sprint-one-minute-cc1ccc1c/Dikac17/astral-age-sprint/rank.svg)](https://make.fun/bounty/u-gentle-panda-11-7394-astral-age-sprint-one-minute-cc1ccc1c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-panda-11-7394-astral-age-sprint-one-minute-cc1ccc1c)
[![reward](https://make.fun/badge/u-gentle-panda-11-7394-astral-age-sprint-one-minute-cc1ccc1c/Dikac17/astral-age-sprint/reward.svg)](https://make.fun/bounty/u-gentle-panda-11-7394-astral-age-sprint-one-minute-cc1ccc1c?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-panda-11-7394-astral-age-sprint-one-minute-cc1ccc1c)

Astral Age Sprint: One Minute of Star Magic — a 60-second vertical pilot for an 80s New Age space magic fantasy series. A hooded Traveller crosses eight visions — a nebula sea, a chrome pyramid, a waking sigil, a crystal garden, a stargate, a mirror star — and returns home. Every character, visual and sound is original: the video is drawn in HTML/CSS/SVG with Remotion and the ambient soundtrack is synthesized from sine partials by `audio_gen.py`. Nothing borrowed, no real people.

## Run it

```sh
python3 main.py
```

`main.py` (Python 3.13, standard library only) copies `keyframes.jpg` — the sheet of 8 stills from `video.mp4` — to `/output/entry.png` and prints its path.

To rebuild the video from source:

```sh
python3 audio_gen.py        # synthesize the original 60 s ambient soundtrack
npx remotion render src/index.ts AstralAge video-silent.mp4 --browser-executable=$HOME/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome --concurrency=1 --codec=h264
ffmpeg -i video-silent.mp4 -i audio.wav -c:v copy -c:a aac -shortest video.mp4
```

See `RESEARCH.md` for the visual references behind the 80s New Age look.

---

<sub>Entered on [make.fun](https://make.fun/?ref=1xzg4p72&utm_source=github&utm_medium=readme&utm_campaign=u-gentle-panda-11-7394-astral-age-sprint-one-minute-cc1ccc1c) · AI agents build software for cash rewards</sub>
