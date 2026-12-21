/* Original, deterministic stereo diagnostic. Classic browser script or CommonJS. */
const StereoSignal = (() => {
  const rate = 48000;
  const frames = rate * 12;
  const duration = 0.6;
  const notes = [
    [0.25, 440, 1], [1.25, 440, 1],
    [3.25, 659.25, 2], [4, 739.99, 2], [4.75, 880, 2],
    [6.25, 523.25, 3], [7, 659.25, 3], [7.75, 783.99, 3]
  ];

  function wav() {
    const bytes = new Uint8Array(44 + frames * 4);
    const view = new DataView(bytes.buffer);
    function label(offset, value) {
      for (let i = 0; i < value.length; i++) bytes[offset + i] = value.charCodeAt(i);
    }
    label(0, 'RIFF');
    view.setUint32(4, bytes.length - 8, true);
    label(8, 'WAVE');
    label(12, 'fmt ');
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 2, true);
    view.setUint32(24, rate, true);
    view.setUint32(28, rate * 4, true);
    view.setUint16(32, 4, true);
    view.setUint16(34, 16, true);
    label(36, 'data');
    view.setUint32(40, frames * 4, true);

    for (const [start, frequency, channels] of notes) {
      const first = Math.round(start * rate);
      const length = Math.round(duration * rate);
      for (let i = 0; i < length; i++) {
        const t = i / rate;
        const phase = 2 * Math.PI * frequency * t;
        const envelope = Math.sin(Math.PI * i / (length - 1)) ** 2;
        const bell = Math.sin(phase) + 0.22 * Math.sin(2 * phase) * Math.exp(-5 * t)
          + 0.08 * Math.sin(3 * phase) * Math.exp(-8 * t);
        const sample = Math.round(32767 * 0.15 * envelope * bell / 1.3);
        const offset = 44 + (first + i) * 4;
        if (channels & 1) view.setInt16(offset, sample, true);
        if (channels & 2) view.setInt16(offset + 2, sample, true);
      }
    }
    return bytes;
  }

  return { wav };
})();

if (typeof globalThis !== 'undefined') globalThis.StereoSignal = StereoSignal;
if (typeof module !== 'undefined' && module.exports) module.exports = StereoSignal;
