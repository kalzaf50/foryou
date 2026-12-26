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
  let roseBackground;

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

  function showRosePetals() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return null;

    const layer = document.createElement('div');
    layer.className = 'rose-petals';
    layer.setAttribute('aria-hidden', 'true');

    for (let index = 0; index < 24; index += 1) {
      const petal = document.createElement('span');
      petal.className = 'falling-petal';
      petal.style.left = `${Math.random() * 100}%`;
      petal.style.setProperty('--petal-width', `${12 + Math.random() * 15}px`);
      petal.style.setProperty('--petal-height', `${18 + Math.random() * 18}px`);
      petal.style.setProperty('--fall-duration', `${16 + Math.random() * 8}s`);
      petal.style.setProperty('--fall-delay', `${-Math.random() * 24}s`);
      petal.style.setProperty('--sway', `${Math.random() * 120 - 60}px`);
      petal.style.setProperty('--spin-start', `${Math.random() * 70 - 35}deg`);
      petal.style.setProperty('--spin-end', `${Math.random() * 720 - 360}deg`);
      layer.appendChild(petal);
    }

    document.body.appendChild(layer);
    return layer;
  }

  function openLetterFromNotification(notificationButton) {
    notificationButton.disabled = true;
    window.clearInterval(wordCycle);
    window.clearTimeout(notificationTimer);
    if (birthdayConfetti) {
      birthdayConfetti.remove();
      birthdayConfetti = undefined;
    }

    renderStep('letter');
  }

  function renderStep(step, memoryIndex) {
    window.clearInterval(wordCycle);
    window.clearTimeout(wordSwap);
    window.clearTimeout(notificationTimer);
    if (roseBackground) {
      roseBackground.remove();
      roseBackground = undefined;
    }
    if (birthdayConfetti) {
      birthdayConfetti.remove();
      birthdayConfetti = undefined;
    }
    screenContent.replaceChildren();
    giftScreen.classList.toggle('welcome-screen', step === 'welcome');
    giftScreen.classList.toggle('letter-screen', step === 'letter');

    if (step === 'welcome') {
      showBirthdayConfetti();
      screenContent.innerHTML = `
      <div class="birthday-hero">
        <p class="eyebrow">A gift for you</p>
        <h2>Happy birthday!</h2>
        <p class="rotating-line">For being so<span class="rotating-word" id="rotatingWord" aria-live="off">${activeContent.descriptors[0]}</span></p>
        <p class="hero-caption">Someone threw a little party just for you.</p>
        <img class="birthday-cake" src="img/birthday-cake.svg" alt="">
        <div class="message-notification" id="unreadMessage" role="status" aria-live="polite" hidden>
          <button type="button" data-step="letter">
            <span class="notification-icon" aria-hidden="true">✉</span>
            <span class="notification-text">You have 1 unread message</span>
            <span class="notification-badge" aria-hidden="true">1</span>
          </button>
        </div>
      </div>`;

      notificationTimer = window.setTimeout(() => {
        const notification = document.getElementById('unreadMessage');
        if (!notification) return;

        notification.hidden = false;
        window.requestAnimationFrame(() => notification.classList.add('is-visible'));
      }, 3000);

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
        <svg class="letter-title-flourish" viewBox="0 0 380 78" aria-hidden="true" focusable="false">
          <g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 30 C35 15 57 16 73 32 C91 51 62 70 45 56 C34 46 46 34 56 40 C63 44 59 51 54 49"/>
            <path d="M71 34 C102 26 119 45 145 43 C176 40 187 26 207 31 C228 36 233 51 253 49 C276 47 279 28 301 29 C321 30 328 49 347 43 C358 40 359 31 353 26"/>
            <path d="M75 41 C108 34 120 52 146 50 C176 47 190 34 207 38 C229 43 234 58 253 56 C278 54 282 36 301 36 C319 36 326 55 347 50 C364 46 369 33 359 24"/>
            <path d="M354 24 C362 13 374 18 370 27 C367 34 360 31 362 27 C364 24 367 26 366 28 M351 50 C360 60 372 54 367 46 C363 40 357 44 360 48"/>
            <path d="M147 41 C147 25 158 18 166 28 C174 18 185 25 179 40 M154 27 l-5-8 m12 7 l-1-10 m9 10 l5-9"/>
            <path d="M370 32 l6-7 m-5 12 l9-1 m-12 5 l6 6 m-12-9 l-8 1"/>
          </g>
        </svg>
      </h2>
      <p class="letter">${activeContent.letter}</p>
      <div class="screen-actions">
        <button class="button button-secondary" type="button" data-step="welcome">Back</button>
        <button class="button button-primary" type="button" data-step="memories">See your little cards</button>
      </div>
      <p class="progress">A little birthday journey · 2 of 4</p>`;
    } else if (step === 'memories') {
      const cards = activeContent.memories.map((memory, index) => `
      <button class="memory-card" type="button" data-memory="${index}" aria-label="Reveal card ${index + 1}">
        <span class="memory-word">${memory.word}</span>
        <span class="memory-hint">Tap to reveal<br>then open your card</span>
      </button>`).join('');
      screenContent.innerHTML = `
      <p class="step-label">Three little reminders</p>
      <h2>Some things I hope you never forget.</h2>
      <p>Tap each card to uncover a word. Once it is revealed, tap it again to open the full note.</p>
      <div class="memory-grid">${cards}</div>
      <div class="screen-actions">
        <button class="button button-secondary" type="button" data-step="letter">Back to your letter</button>
        <button class="button button-primary" type="button" data-step="final">One last wish</button>
      </div>
      <p class="progress">A little birthday journey · 3 of 4</p>`;
    } else if (step === 'detail') {
      const memory = activeContent.memories[memoryIndex];
      screenContent.innerHTML = `
      <div class="detail-mark" aria-hidden="true">✿</div>
      <p class="step-label">A little reminder for you</p>
      <h2>${memory.title}</h2>
      <p class="hero-wish">${memory.description}</p>
      <div class="screen-actions">
        <button class="button button-secondary" type="button" data-step="memories">Back to all cards</button>
        <button class="button button-primary" type="button" data-step="detail-next" data-memory="${(memoryIndex + 1) % activeContent.memories.length}">Next card</button>
      </div>
      <p class="progress">A little birthday journey · 3 of 4</p>`;
    } else if (step === 'final') {
      screenContent.innerHTML = `
      <div class="flower-mark" aria-hidden="true">✿</div>
      <p class="step-label">And finally...</p>
      <h2>What I wish for you</h2>
      <p class="hero-wish">${activeContent.finalWish}</p>
      <div class="screen-actions">
        <button class="button button-primary" type="button" data-step="welcome">Replay from the beginning</button>
      </div>
      <p class="progress">Made with love, for ${activeContent.name} · ${activeContent.year}</p>`;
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

    if (button.hasAttribute('data-step')) {
      const nextStep = button.dataset.step;
      if (button.closest('.message-notification')) {
        openLetterFromNotification(button);
        return;
      }
      if (nextStep === 'detail-next') {
        renderStep('detail', Number(button.dataset.memory));
      } else {
        renderStep(nextStep);
      }
      return;
    }

    if (button.hasAttribute('data-memory')) {
      const index = Number(button.dataset.memory);
      if (!button.classList.contains('is-revealed')) {
        button.classList.add('is-revealed');
        button.setAttribute('aria-label', `Open card: ${activeContent.memories[index].word}`);
        button.querySelector('.memory-hint').textContent = 'Tap again to open this card';
        return;
      }
      renderStep('detail', index);
    }
  });

  renderStep('welcome');
}
