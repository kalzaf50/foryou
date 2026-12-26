const code = sessionStorage.getItem('birthdayCode');
const activeContent = window.birthdayContents[code];

if (!activeContent || !activeContent.song) {
  window.location.replace('flower.html');
} else {
  const musicPlayer = document.getElementById('musicPlayer');
  const audioElement = musicPlayer.querySelector('.music-audio');
  const sourceElement = document.getElementById('trackSource');
  const playButton = musicPlayer.querySelector('[data-audio-control="play"]');
  const pauseButton = musicPlayer.querySelector('[data-audio-control="pause"]');
  const repeatButton = musicPlayer.querySelector('[data-audio-control="repeat"]');
  const musicStatus = document.getElementById('musicStatus');
  const progressSlider = musicPlayer.querySelector('.player-progress');
  const currentTimeLabel = document.getElementById('currentTime');
  const durationLabel = document.getElementById('trackDuration');
  const waveformBars = [...musicPlayer.querySelectorAll('.music-waveform i')];
  let sakuraPetals;
  let sakuraGenerator;

  document.getElementById('trackTitle').textContent = activeContent.song.title;
  document.getElementById('trackArtist').textContent = activeContent.song.artist;
  document.getElementById('musicSignature').textContent = `Made with love, for ${activeContent.name} · ${activeContent.year}`;
  sourceElement.src = activeContent.song.source;
  audioElement.load();

  const formatPlaybackTime = (seconds) => {
    if (!Number.isFinite(seconds)) return '0:00';
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    return `${minutes}:${String(remainingSeconds).padStart(2, '0')}`;
  };

  const updatePlaybackProgress = () => {
    const duration = audioElement.duration;
    const progress = Number.isFinite(duration) && duration > 0 ? audioElement.currentTime / duration : 0;
    currentTimeLabel.textContent = formatPlaybackTime(audioElement.currentTime);
    durationLabel.textContent = formatPlaybackTime(duration);
    if (Number.isFinite(duration) && duration > 0) {
      progressSlider.disabled = false;
      progressSlider.value = String(Math.round(progress * Number(progressSlider.max)));
      progressSlider.style.setProperty('--progress', `${progress * 100}%`);
    }
    const playedBars = Math.round(progress * waveformBars.length);
    waveformBars.forEach((bar, index) => bar.classList.toggle('is-played', index < playedBars));
  };

  const startSakuraPetals = () => {
    if (sakuraGenerator !== undefined || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    if (!sakuraPetals) {
      sakuraPetals = document.createElement('div');
      sakuraPetals.className = 'sakura-petals';
      sakuraPetals.setAttribute('aria-hidden', 'true');
      document.body.appendChild(sakuraPetals);
    }

    const generatePetal = () => {
      const petal = document.createElement('span');
      const duration = 28 + Math.random() * 16;
      const currentLayer = sakuraPetals;
      petal.className = 'sakura-petal';
      petal.style.top = `${window.scrollY + Math.random() * window.innerHeight}px`;
      petal.style.left = '-8%';
      petal.style.setProperty('--sakura-drift-x', '115vw');
      petal.style.setProperty('--sakura-drift-y', `${Math.random() * 24 - 12}vh`);
      petal.style.setProperty('--sakura-size', `${14 + Math.random() * 13}px`);
      petal.style.setProperty('--sakura-duration', `${duration}s`);
      petal.style.setProperty('--sakura-start-rotation', `${Math.random() * 90 - 45}deg`);
      petal.style.setProperty('--sakura-end-rotation', `${Math.random() * 540 - 270}deg`);
      petal.addEventListener('animationend', () => {
        petal.remove();
        if (sakuraGenerator === undefined && currentLayer.childElementCount === 0) {
          currentLayer.remove();
          if (sakuraPetals === currentLayer) sakuraPetals = undefined;
        }
      }, { once: true });
      currentLayer.appendChild(petal);
    };

    generatePetal();
    sakuraGenerator = window.setInterval(generatePetal, 1600);
  };

  const stopSakuraPetals = () => {
    if (sakuraGenerator !== undefined) {
      window.clearInterval(sakuraGenerator);
      sakuraGenerator = undefined;
    }
    if (sakuraPetals && sakuraPetals.childElementCount === 0) {
      sakuraPetals.remove();
      sakuraPetals = undefined;
    }
  };

  audioElement.addEventListener('loadedmetadata', updatePlaybackProgress);
  audioElement.addEventListener('durationchange', updatePlaybackProgress);
  audioElement.addEventListener('timeupdate', updatePlaybackProgress);
  audioElement.addEventListener('play', () => {
    musicPlayer.classList.add('is-playing');
    playButton.hidden = true;
    pauseButton.hidden = false;
    musicStatus.textContent = 'Now playing';
    startSakuraPetals();
  });
  audioElement.addEventListener('pause', () => {
    musicPlayer.classList.remove('is-playing');
    playButton.hidden = false;
    pauseButton.hidden = true;
    stopSakuraPetals();
    if (!audioElement.ended) musicStatus.textContent = 'Paused';
  });
  audioElement.addEventListener('ended', () => {
    stopSakuraPetals();
    musicStatus.textContent = 'Track finished';
  });
  audioElement.addEventListener('error', () => {
    stopSakuraPetals();
    musicStatus.textContent = `Audio could not be loaded. Check ${activeContent.song.source}.`;
    console.error(`Could not load ${activeContent.song.source}.`, audioElement.error);
  });

  playButton.addEventListener('click', () => {
    audioElement.play().catch((error) => {
      musicStatus.textContent = 'Could not start playback. Please try again.';
      console.error(`Could not play ${activeContent.song.source}.`, error);
    });
  });
  pauseButton.addEventListener('click', () => audioElement.pause());
  progressSlider.addEventListener('input', () => {
    if (Number.isFinite(audioElement.duration) && audioElement.duration > 0) {
      audioElement.currentTime = audioElement.duration * Number(progressSlider.value) / Number(progressSlider.max);
    }
  });
  repeatButton.addEventListener('click', () => {
    audioElement.loop = !audioElement.loop;
    repeatButton.setAttribute('aria-pressed', String(audioElement.loop));
    repeatButton.setAttribute('aria-label', audioElement.loop ? 'Repeat on' : 'Repeat off');
    musicStatus.textContent = audioElement.loop ? 'Repeat on' : 'Repeat off';
  });

  updatePlaybackProgress();
}
