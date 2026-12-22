# Missed-calls video

50-second character animation, drawn entirely in code (SVG + JS). Open `index.html` for a live preview (`?f=wide` for 16:9).

- `index.html`: on-screen copy and timings (`data-in` = seconds)
- `characters.js`: character rig; `main.js`: scene choreography
- `narration.mp3`: Patrick - Irish Warm (ElevenLabs); `audio.py` cuts it to picture over synthesised music and effects (needs numpy and ffmpeg)
- `render.js`: `python3 audio.py && node render.js tall && node render.js wide` (needs Playwright and ffmpeg)

The €26,000 is an example: 5 missed calls x 52 weeks x 1 in 4 booking x €400 average job.
