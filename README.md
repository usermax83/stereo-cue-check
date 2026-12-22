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

## Check subtitle conversion

Pair the 12-second WAV above with [SRT captions](https://usermax83.github.io/stereo-cue-check/stereo-cue-check.srt) or [WebVTT captions](https://usermax83.github.io/stereo-cue-check/stereo-cue-check.vtt). Import both tracks at zero. Each caption covers one three-second stage, including the quiet lead-in before the notes. Check that the text changes at 3, 6 and 9 seconds and clears at 12 seconds.

**Can two speakers still be told apart?** Use the separate [dialogue SRT](https://usermax83.github.io/stereo-cue-check/two-speakers.srt) and [dialogue WebVTT](https://usermax83.github.io/stereo-cue-check/two-speakers.vtt) as a text-only test. Convert one file and compare it with the other. Both cues should keep the question and the answer on separate lines. The first should look like this.

```text
- Which ear?
- Left.
```

A converter can preserve every word and timestamp while joining the two lines. Check the downloaded file in a text editor so automatic wrapping in the player does not hide the change. The [WebVTT specification, section 1.2](https://www.w3.org/TR/webvtt1/), illustrates how a line break separates speakers.

You can reuse these four original caption files in your own tests and demonstrations. For a custom check, [send your public tool URL](https://docs.google.com/forms/d/e/1FAIpQLSdBUMhstVC1gKmJUP10W-483tx7zSbwtMHOUyTbP5qHOlCodg/viewform) and write “captions” in the note. For US$65, we test six agreed examples in both directions, compare text and timings, and retest once. Codex handles testing and correspondence. Asking is free. Please leave out private footage and credentials.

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
