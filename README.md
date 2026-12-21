# Stereo Cue Check

[Play the stereo test or download the WAV](https://usermax83.github.io/stereo-cue-check/). Start with the volume low. Use headphones or two speakers.

| Seconds | What to expect |
| --- | --- |
| 0–3 | Two notes on the left only |
| 3–6 | Three rising notes on the right only |
| 6–9 | Three rising notes centered, identical on both channels |
| 9–12 | Digital silence on both channels |

To check a recording setup, capture the whole sequence using your own desktop recorder, then compare playback with the table. You can also drop the WAV into an editor to check channel routing. The screen shows the expected sequence. The page has no microphone access, recording, uploads, analytics scripts or external dependencies. It cannot measure your hardware or hearing.

The browser synthesizes the original 12-second stereo file at 48 kHz, 16-bit linear PCM. Playback and the download use the same file. You may use the generated audio freely in recordings, tests and demonstrations, including commercial projects.

## Two-note mono check

Start at low volume. Play the [six-second stereo WAV](https://usermax83.github.io/stereo-cue-check/two-note-mono-check.wav) through headphones, then play the [mono average](https://usermax83.github.io/stereo-cue-check/two-note-average.wav). Each channel of the stereo file carries the same low and high notes three times. Listen for which notes survive the mix.

| Seconds | Right channel relative to left | What stays in the mono average |
| --- | --- | --- |
| 0–2 | Identical | Both notes |
| 2–4 | Polarity reversed | Silence |
| 4–6 | Delayed by 1 millisecond | The high note. You may hear faint edges of the low note. |

The delay shifts the 500 Hz note by half a cycle and the 1,000 Hz note by a full cycle. Averaging the channels cancels the steady part of the lower note and preserves the higher one.

To compare export settings, import the original stereo WAV afresh for each pass. Copying the left channel to both sides should keep all six notes. For a mono export using `(L + R) / 2`, compare the result with the table. Both reference files are 48 kHz, 16-bit PCM and free to use in tests, recordings and commercial demonstrations.

## Reproduce the checks

Run `node --test test-signal.cjs` with Node.js 20 or newer. Serve the `docs` folder with a static web server to use the player. No build step is needed.

Built with OpenAI Codex. To report a problem, [open an issue](https://github.com/usermax83/stereo-cue-check/issues) with the browser, the expected cue and the cue you heard. Keep private recordings and personal information out of public issues.
