const test = require('node:test');
const assert = require('node:assert/strict');
const { wav } = require('./docs/signal.js');

const bytes = wav();
const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
const rate = 48000;
const frames = 576000;
const sample = (frame, channel) => view.getInt16(44 + frame * 4 + channel * 2, true);
const label = (start, end) => String.fromCharCode(...bytes.slice(start, end));

test('PCM WAV header and exact duration', () => {
  assert.equal(label(0, 4), 'RIFF');
  assert.equal(view.getUint32(4, true), bytes.length - 8);
  assert.equal(label(8, 12), 'WAVE');
  assert.equal(label(12, 16), 'fmt ');
  assert.equal(view.getUint32(16, true), 16);
  assert.equal(view.getUint16(20, true), 1);
  assert.equal(view.getUint16(22, true), 2);
  assert.equal(view.getUint32(24, true), rate);
  assert.equal(view.getUint32(28, true), rate * 4);
  assert.equal(view.getUint16(32, true), 4);
  assert.equal(view.getUint16(34, true), 16);
  assert.equal(label(36, 40), 'data');
  assert.equal(view.getUint32(40, true), frames * 4);
  assert.equal(bytes.length, 44 + frames * 4);
  assert.equal(frames / rate, 12);
});

test('cue timing, channel isolation, identical center, and exact silence', () => {
  const starts = [0.25, 1.25, 3.25, 4, 4.75, 6.25, 7, 7.75];
  let peak = 0;
  const energy = starts.map(() => [0, 0]);
  for (let i = 0; i < frames; i++) {
    const t = i / rate;
    const left = sample(i, 0);
    const right = sample(i, 1);
    peak = Math.max(peak, Math.abs(left), Math.abs(right));
    const n = starts.findIndex(start => t >= start && t < start + 0.6);
    if (n < 0) {
      assert.ok(left === 0 && right === 0, 'silence outside notes');
      continue;
    }
    if (n < 2) assert.equal(right, 0);
    else if (n < 5) assert.equal(left, 0);
    else assert.equal(left, right);
    energy[n][0] += left * left;
    energy[n][1] += right * right;
  }
  assert.ok(peak > 3000 && peak <= Math.ceil(32767 * 0.15));
  for (let n = 0; n < energy.length; n++) {
    if (n < 2 || n >= 5) assert.ok(energy[n][0] > 0);
    if (n >= 2) assert.ok(energy[n][1] > 0);
  }
});

test('each note fades at both ends and is deterministic', () => {
  for (const start of [0.25, 1.25, 3.25, 4, 4.75, 6.25, 7, 7.75]) {
    const first = Math.round(start * rate);
    const last = first + Math.round(0.6 * rate) - 1;
    for (const channel of [0, 1]) {
      assert.equal(sample(first, channel), 0);
      assert.equal(sample(last, channel), 0);
    }
  }
  assert.deepEqual(wav(), bytes);
});
