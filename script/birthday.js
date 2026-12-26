const code = sessionStorage.getItem('birthdayCode');
const activeContent = window.birthdayContents[code];

if (!activeContent) {
  window.location.replace('flower.html');
} else {
  const screenContent = document.getElementById('screenContent');
  const giftScreen = document.querySelector('.gift-screen');
  let wordCycle;
  let wordSwap;
  let notificationTimer;
  let birthdayConfetti;

  function playNotificationSound() {
    if (!window.AudioContext) return;

    const audioContext = new window.AudioContext();
    const now = audioContext.currentTime;
    const notes = [880, 1174];

    notes.forEach((frequency, index) => {
      const startTime = now + index * 0.14;
      const oscillator = audioContext.createOscillator();
      const volume = audioContext.createGain();
      oscillator.type = 'sine';
      oscillator.frequency.value = frequency;
      volume.gain.setValueAtTime(0.001, startTime);
      volume.gain.exponentialRampToValueAtTime(0.16, startTime + 0.02);
      volume.gain.exponentialRampToValueAtTime(0.001, startTime + 0.42);
      oscillator.connect(volume);
      volume.connect(audioContext.destination);
      oscillator.start(startTime);
      oscillator.stop(startTime + 0.43);

      if (index === notes.length - 1) {
        oscillator.addEventListener('ended', () => audioContext.close(), { once: true });
      }
    });

    audioContext.resume().catch((error) => {
      console.warn('The notification sound could not be played.', error);
      audioContext.close();
    });
  }

  function scheduleNotification() {
    notificationTimer = window.setTimeout(() => {
      const notification = document.getElementById('unreadMessage');
      if (!notification) return;

      playNotificationSound();
      notification.hidden = false;
      window.requestAnimationFrame(() => notification.classList.add('is-visible'));
    }, 3000);
  }

  function showBirthdayConfetti() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const colors = ['#e98ba3', '#f3c76e', '#81cdb3', '#b69ae0', '#ef987d'];
    birthdayConfetti = document.createElement('div');
    birthdayConfetti.className = 'birthday-confetti';
    birthdayConfetti.setAttribute('aria-hidden', 'true');

    for (let index = 0; index < 24; index += 1) {
      const piece = document.createElement('i');
      piece.style.left = `${Math.random() * 100}%`;
      piece.style.backgroundColor = colors[index % colors.length];
      piece.style.setProperty('--fall-time', `${9 + Math.random() * 7}s`);
      piece.style.setProperty('--fall-delay', `${-Math.random() * 12}s`);
      piece.style.setProperty('--sway', `${Math.random() * 90 - 45}px`);
      piece.style.setProperty('--spin', `${Math.random() * 700 - 350}deg`);
      birthdayConfetti.appendChild(piece);
    }

    document.body.appendChild(birthdayConfetti);
  }

  function renderStep(step) {
    window.clearInterval(wordCycle);
    window.clearTimeout(wordSwap);
    window.clearTimeout(notificationTimer);
    if (birthdayConfetti) {
      birthdayConfetti.remove();
      birthdayConfetti = undefined;
    }
    screenContent.replaceChildren();
    giftScreen.classList.toggle('welcome-screen', step === 'welcome');

    if (step === 'welcome') {
      showBirthdayConfetti();
      screenContent.innerHTML = `
      <div class="birthday-hero">
        <p class="eyebrow">A gift for you</p>
        <h2>Happy birthday!</h2>
        <p class="rotating-line">For being so<span class="rotating-word" id="rotatingWord" aria-live="off">${activeContent.descriptors[0]}</span></p>
        <div class="cake-reveal">
          <button class="cake-box" type="button" aria-label="Open the cake box to reveal your birthday cake">
            <svg class="cake-box-art" viewBox="0 0 280 220" aria-hidden="true" focusable="false">
              <defs>
                <filter id="boxShadow" x="18" y="180" width="244" height="34" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse">
                  <feGaussianBlur stdDeviation="5"/>
                </filter>
                <clipPath id="boxLidTop">
                  <path d="m29 79 111-55 111 55-111 57L29 79Z"/>
                </clipPath>
              </defs>
              <ellipse cx="140" cy="193" fill="#574b42" opacity=".15" rx="104" ry="11" filter="url(#boxShadow)"/>
              <path d="m29 96 111 56v50L29 146V96Z" fill="#f5f3ed" stroke="#d8d5cd" stroke-linejoin="round"/>
              <path d="m140 152 111-56v50l-111 56v-50Z" fill="#e8e5de" stroke="#d0cdc5" stroke-linejoin="round"/>
              <path d="m77 119 13 7v47l-13-7v-47Z" fill="#a83228"/>
              <path d="m191 126 13-7v47l-13 7v-47Z" fill="#962c23"/>
              <g class="cake-box-lid">
                <path d="m29 79 111-55 111 55-111 57L29 79Z" fill="#f5f2e8" stroke="#d8d4ca" stroke-linejoin="round"/>
                <path d="m29 79 111 57v17L29 96V79Z" fill="#eeece5" stroke="#d5d1c8" stroke-linejoin="round"/>
                <path d="m140 136 111-57v17l-111 57v-17Z" fill="#e4e1d9" stroke="#cecac1" stroke-linejoin="round"/>
                <g clip-path="url(#boxLidTop)" fill="none" stroke="#a83228" stroke-width="11">
                  <path d="m83 52 114 56"/>
                  <path d="m197 52-114 56"/>
                </g>
                <path d="m77 104 13 7v17l-13-7v-17Z" fill="#a83228"/>
                <path d="m191 110 13-7v17l-13 7v-17Z" fill="#962c23"/>
                <g transform="translate(18 -12) scale(1.15)">
                  <path d="m101 81-9 23 9 6 8-26m2-3 17 20 9-5-20-18Z" fill="#962c23"/>
                  <path d="M104 79C94 68 79 63 73 68c-7 7 8 14 28 15-14 3-20 9-15 14 5 5 13-2 22-11Z" fill="#a83228" stroke="#84251e" stroke-width="1"/>
                  <path d="M107 79c10-11 25-16 31-11 7 7-8 14-28 15 14 3 20 9 15 14-5 5-13-2-22-11Z" fill="#b63b2f" stroke="#84251e" stroke-width="1"/>
                  <path d="M77 69c5-2 13 2 20 8m14 2c7-6 15-10 20-8" fill="none" stroke="#df7668" stroke-linecap="round" stroke-width="1.5"/>
                  <rect x="100" y="76" width="13" height="10" rx="4" fill="#8f2921" stroke="#76231d"/>
                </g>
              </g>
            </svg>
            <span class="cake-box-hint">Tap to open</span>
          </button>
          <img class="birthday-cake" src="img/birthday-cake.svg" alt="Birthday cake" hidden>
        </div>
        <div class="message-notification" id="unreadMessage" role="status" aria-live="polite" hidden>
          <button type="button" data-open-letter>
            <span class="notification-icon" aria-hidden="true">✉</span>
            <span class="notification-text">You have 1 unread message</span>
            <span class="notification-badge" aria-hidden="true">1</span>
          </button>
        </div>
      </div>`;

      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const rotatingWord = document.getElementById('rotatingWord');
        let descriptorIndex = 0;
        wordCycle = window.setInterval(() => {
          rotatingWord.classList.add('is-switching');
          wordSwap = window.setTimeout(() => {
            descriptorIndex = (descriptorIndex + 1) % activeContent.descriptors.length;
            rotatingWord.textContent = activeContent.descriptors[descriptorIndex];
            rotatingWord.classList.remove('is-switching');
          }, 220);
        }, 2200);
      }
    } else if (step === 'letter') {
      roseBackground = showRosePetals();
      screenContent.innerHTML = `
      <h2 class="letter-title" aria-label="A letter for you">
        <span class="letter-title-rest">A letter for you</span>
        <svg class="letter-title-flourish" viewBox="0 0 380 40" aria-hidden="true" focusable="false">
          <g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
            <path d="M14 23 C77 12 112 29 171 21 C227 13 273 14 322 21 C341 24 353 24 366 17"/>
            <path d="M25 27 C86 19 119 33 174 25 C229 17 270 19 313 25"/>
            <path d="M187 22 C186 13 192 8 199 10 C197 16 193 20 187 22 Z"/>
            <path d="M190 23 C196 15 203 15 207 20 C201 24 196 25 190 23 Z"/>
            <path d="M365 17 C370 11 376 13 374 18 C372 21 368 20 369 17"/>
          </g>
        </svg>
      </h2>
      <p class="letter">${activeContent.letter}</p>
      <div class="screen-actions">
        <button class="button button-secondary" type="button" data-step="welcome">Back</button>
        <button class="button button-primary" type="button" data-step="final">A song for you</button>
      </div>
      <p class="progress">A little birthday journey · 2 of 3</p>`;
    } else if (step === 'final') {
      screenContent.innerHTML = `
      <div class="music-player" id="musicPlayer">
        <p class="step-label">A song for you</p>
        <h2 class="music-title">love.</h2>
        <p class="music-artist">wave to earth</p>
        <div class="turntable-scene" aria-hidden="true">
          <svg class="turntable-art" viewBox="0 0 640 360" focusable="false">
            <defs>
              <linearGradient id="turntableWood" x1="130" y1="165" x2="520" y2="292" gradientUnits="userSpaceOnUse">
                <stop stop-color="#bd784b"/>
                <stop offset=".52" stop-color="#92512f"/>
                <stop offset="1" stop-color="#63351f"/>
              </linearGradient>
              <linearGradient id="turntableTop" x1="170" y1="130" x2="460" y2="250" gradientUnits="userSpaceOnUse">
                <stop stop-color="#d29460"/>
                <stop offset="1" stop-color="#9d5b35"/>
              </linearGradient>
              <linearGradient id="recordSurface" x1="200" y1="150" x2="450" y2="236" gradientUnits="userSpaceOnUse">
                <stop stop-color="#343437"/>
                <stop offset=".5" stop-color="#111113"/>
                <stop offset="1" stop-color="#29292c"/>
              </linearGradient>
              <filter id="turntableShadow" x="70" y="70" width="520" height="280" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse">
                <feGaussianBlur stdDeviation="12"/>
              </filter>
            </defs>
            <ellipse cx="330" cy="300" rx="230" ry="23" fill="#40291e" opacity=".2" filter="url(#turntableShadow)"/>
            <path d="m156 156 333-34 66 94-349 54-65-114Z" fill="#e9c779" fill-opacity=".16" stroke="#a87836" stroke-opacity=".65" stroke-width="5" stroke-linejoin="round"/>
            <path d="m156 156 333-34-11 12-302 32-20 92-9-3 9-99Z" fill="#f7dda0" fill-opacity=".14" stroke="#d8b66c" stroke-opacity=".35" stroke-width="2" stroke-linejoin="round"/>
            <path d="m105 194 344-39 94 93-356 57-82-111Z" fill="url(#turntableWood)" stroke="#704126" stroke-width="5" stroke-linejoin="round"/>
            <path d="m105 194 344-39v25l-333 39-11-25Z" fill="url(#turntableTop)" opacity=".78"/>
            <path d="m187 263 356-57v43l-356 62v-48Z" fill="#5b3020" stroke="#49271b" stroke-width="3" stroke-linejoin="round"/>
            <path d="m205 272 318-52v28l-318 55v-31Z" fill="#171719"/>
            <path d="m127 190 319-36 64 64-330 53-53-81Z" fill="#b9784b" opacity=".42"/>
            <ellipse cx="303" cy="207" rx="145" ry="67" transform="rotate(-7 303 207)" fill="#111113" stroke="#3e3d3c" stroke-width="4"/>
            <ellipse cx="303" cy="207" rx="132" ry="60" transform="rotate(-7 303 207)" fill="url(#recordSurface)" stroke="#4c4b4b" stroke-width="2"/>
            <ellipse cx="303" cy="207" rx="112" ry="51" transform="rotate(-7 303 207)" fill="none" stroke="#5d5c5c" stroke-opacity=".5"/>
            <ellipse cx="303" cy="207" rx="94" ry="43" transform="rotate(-7 303 207)" fill="none" stroke="#666565" stroke-opacity=".38"/>
            <ellipse cx="303" cy="207" rx="75" ry="34" transform="rotate(-7 303 207)" fill="none" stroke="#666565" stroke-opacity=".32"/>
            <ellipse cx="303" cy="207" rx="42" ry="20" transform="rotate(-7 303 207)" fill="#c64b42"/>
            <ellipse cx="303" cy="207" rx="4" ry="2.5" transform="rotate(-7 303 207)" fill="#f1d7b1"/>
            <path d="m461 163 31 4-48 55-12-5 42-45-22-2 9-7Z" fill="#252528" stroke="#111113" stroke-width="3" stroke-linejoin="round"/>
            <circle cx="465" cy="163" r="13" fill="#29292b" stroke="#71665a" stroke-width="4"/>
            <circle cx="466" cy="163" r="4" fill="#c09a5b"/>
            <path d="m430 217-8 11" stroke="#d8d4cc" stroke-linecap="round" stroke-width="3"/>
            <circle cx="518" cy="194" r="8" fill="#282528" stroke="#c18f56" stroke-width="3"/>
            <path d="m163 281 22 3" stroke="#d49861" stroke-linecap="round" stroke-width="2" opacity=".75"/>
          </svg>
        </div>
        <div class="music-waveform" aria-hidden="true">
          <i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i>
          <i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i>
          <i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i>
        </div>
        <div class="player-timeline">
          <input class="player-progress" type="range" min="0" max="1000" value="0" aria-label="Track progress" disabled>
          <div class="player-times">
            <span id="currentTime">0:00</span>
            <span id="trackDuration">0:00</span>
          </div>
        </div>
        <audio class="music-audio" preload="metadata" playsinline>
          <source src="audio/song.mp3" type="audio/mpeg">
        </audio>
        <div class="music-controls">
          <button class="player-icon" type="button" data-audio-control="shuffle" aria-label="Shuffle is unavailable for a single track" title="Only one track is loaded" disabled>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/></svg>
          </button>
          <button class="player-icon" type="button" aria-label="Previous track is unavailable" title="Only one track is loaded" disabled>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5v14M19 6 8 12l11 6V6Z"/></svg>
          </button>
          <button class="player-play" type="button" data-audio-control="play" aria-label="Play">
            <svg class="play-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m8 5 12 7-12 7V5Z"/></svg>
          </button>
          <button class="player-play" type="button" data-audio-control="pause" aria-label="Pause" hidden>
            <svg class="pause-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM15 5h4v14h-4z"/></svg>
          </button>
          <button class="player-icon" type="button" aria-label="Next track is unavailable" title="Only one track is loaded" disabled>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 5v14M5 6l11 6-11 6V6Z"/></svg>
          </button>
          <button class="player-icon" type="button" data-audio-control="repeat" aria-label="Repeat off" aria-pressed="false" title="Repeat track">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m17 2 4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4m14-1v2a3 3 0 0 1-3 3H3"/></svg>
          </button>
        </div>
        <p class="music-status" id="musicStatus" role="status" aria-live="polite">Press play to listen</p>
        <button class="button button-secondary replay-button" type="button" data-step="welcome">Replay from the beginning</button>
        <p class="progress">Made with love, for ${activeContent.name} · ${activeContent.year}</p>
      </div>
      `;

      const musicPlayer = document.getElementById('musicPlayer');
      const playButton = musicPlayer.querySelector('[data-audio-control="play"]');
      const pauseButton = musicPlayer.querySelector('[data-audio-control="pause"]');
      const repeatButton = musicPlayer.querySelector('[data-audio-control="repeat"]');
      const musicStatus = document.getElementById('musicStatus');
      const progressSlider = musicPlayer.querySelector('.player-progress');
      const currentTimeLabel = document.getElementById('currentTime');
      const durationLabel = document.getElementById('trackDuration');
      const waveformBars = [...musicPlayer.querySelectorAll('.music-waveform i')];
      const audioElement = musicPlayer.querySelector('.music-audio');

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

      audioElement.addEventListener('loadedmetadata', updatePlaybackProgress);
      audioElement.addEventListener('durationchange', updatePlaybackProgress);
      audioElement.addEventListener('timeupdate', updatePlaybackProgress);
      audioElement.addEventListener('play', () => {
        musicPlayer.classList.add('is-playing');
        playButton.hidden = true;
        pauseButton.hidden = false;
        musicStatus.textContent = 'Now playing';
      });
      audioElement.addEventListener('pause', () => {
        musicPlayer.classList.remove('is-playing');
        playButton.hidden = false;
        pauseButton.hidden = true;
        if (!audioElement.ended) musicStatus.textContent = 'Paused';
      });
      audioElement.addEventListener('ended', () => {
        musicStatus.textContent = 'Track finished';
      });
      audioElement.addEventListener('error', () => {
        musicStatus.textContent = 'Audio could not be loaded. Check audio/song.mp3.';
        console.error('Could not load audio/song.mp3.', audioElement.error);
      });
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

    const heading = screenContent.querySelector('h2');
    if (heading) {
      heading.tabIndex = -1;
      heading.focus();
    }
  }

  screenContent.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button) return;

    if (button.hasAttribute('data-open-letter')) {
      window.location.href = 'letter.html';
      return;
    }

    if (button.classList.contains('cake-box')) {
      const cakeReveal = button.closest('.cake-reveal');
      const cake = cakeReveal.querySelector('.birthday-cake');
      button.disabled = true;
      button.classList.add('is-opening');

      const revealDelay = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 800;
      window.setTimeout(() => {
        button.hidden = true;
        cake.hidden = false;
        cake.classList.add('is-revealed');
        cakeReveal.classList.add('is-open');
        scheduleNotification();
      }, revealDelay);
      return;
    }

    if (button.dataset.audioControl === 'play') {
      const musicPlayer = button.closest('.music-player');
      const audio = musicPlayer.querySelector('.music-audio');
      audio.play().catch((error) => {
        musicPlayer.querySelector('.music-status').textContent = 'Could not start playback. Please try again.';
        console.error('Could not play audio/song.mp3.', error);
      });
      return;
    }

    if (button.dataset.audioControl === 'pause') {
      button.closest('.music-player').querySelector('.music-audio').pause();
      return;
    }

    if (button.hasAttribute('data-step')) {
      const nextStep = button.dataset.step;
      if (nextStep === 'letter') {
        window.location.href = 'letter.html';
        return;
      }
      if (nextStep === 'final') {
        window.location.href = 'song.html';
        return;
      }
      renderStep(nextStep);
    }
  });

  renderStep('welcome');
}
