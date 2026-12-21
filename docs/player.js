(() => {
  const audio = document.querySelector('#audio');
  const deck = document.querySelector('#deck');
  const toggle = document.querySelector('#toggle');
  const label = toggle.querySelector('span');
  const reset = document.querySelector('#reset');
  const save = document.querySelector('#save');
  const stage = document.querySelector('#stage');
  const time = document.querySelector('#time');
  const error = document.querySelector('#error');
  const tracks = document.querySelectorAll('progress');
  const cues = ['Left', 'Right', 'Center', 'Silence'];

  function update() {
    const elapsed = audio.ended ? 12 : audio.currentTime;
    const playing = !audio.paused && !audio.ended;
    const cue = cues[Math.min(3, Math.floor(elapsed / 3))];
    const status = audio.ended ? 'Finished' : playing ? cue : elapsed ? 'Paused' : 'Ready';
    if (stage.textContent !== status) stage.textContent = status;
    deck.dataset.cue = playing ? cue : '';
    label.textContent = audio.ended ? 'Replay' : playing ? 'Pause' : elapsed ? 'Resume' : 'Play test';
    reset.disabled = !playing && elapsed === 0;
    time.textContent = '0:' + String(Math.floor(elapsed)).padStart(2, '0');
    tracks.forEach((track, index) => {
      track.value = Math.min(3, Math.max(0, elapsed - index * 3));
    });
  }

  function showError(message) {
    error.textContent = message;
    error.hidden = false;
  }

  try {
    const file = new Blob([StereoSignal.wav()], { type: 'audio/wav' });
    save.href = audio.src = URL.createObjectURL(file);
    save.hidden = false;
    toggle.disabled = false;
  } catch {
    showError('The test file could not be created. Try reloading in a different browser.');
    return;
  }

  for (const event of ['play', 'pause', 'timeupdate', 'ended', 'seeked']) {
    audio.addEventListener(event, update);
  }
  audio.addEventListener('error', () => showError('Playback failed. Download the WAV to try it in another player.'));
  toggle.addEventListener('click', async () => {
    error.hidden = true;
    if (!audio.paused && !audio.ended) {
      audio.pause();
      return;
    }
    if (audio.ended) audio.currentTime = 0;
    try {
      await audio.play();
    } catch (problem) {
      if (problem.name !== 'AbortError') showError('Try playing again or download the WAV.');
      update();
    }
  });
  reset.addEventListener('click', () => {
    audio.pause();
    audio.currentTime = 0;
    update();
  });
})();
