const codeForm = document.getElementById('codeForm');
const codeInput = document.getElementById('codeInput');
const codeMessage = document.getElementById('codeMessage');
const gateContent = document.getElementById('gateContent');
const enterButton = codeForm.querySelector('button[type="submit"]');

function launchConfetti(onComplete) {
  const colors = ['#e83b62', '#ffd166', '#83d9bc', '#b69ae8', '#ff9d86', '#fffaf3'];
  const burst = document.createElement('div');
  burst.className = 'celebration-burst';
  burst.setAttribute('aria-hidden', 'true');

  const particles = Array.from({ length: 64 }, () => {
    const particle = document.createElement('i');
    particle.className = 'burst-piece';
    particle.style.setProperty('--angle', `${Math.random() * 360}deg`);
    particle.style.setProperty('--distance', `${140 + Math.random() * 260}px`);
    particle.style.setProperty('--spin', `${360 + Math.random() * 720}deg`);
    particle.style.setProperty('--delay', `${Math.random() * 120}ms`);
    particle.style.setProperty('--piece-width', `${5 + Math.random() * 5}px`);
    particle.style.setProperty('--piece-height', `${8 + Math.random() * 10}px`);
    particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    burst.appendChild(particle);
    return particle;
  });

  let remaining = particles.length;
  particles.forEach((particle) => {
    particle.addEventListener('animationend', () => {
      remaining -= 1;
      if (remaining === 0) {
        burst.remove();
        onComplete();
      }
    }, { once: true });
  });

  document.body.appendChild(burst);
}

codeForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const code = codeInput.value.trim().toUpperCase();

  if (!window.birthdayContents[code]) {
    codeMessage.textContent = 'Code not recognized. Please try again.';
    codeInput.setAttribute('aria-invalid', 'true');
    return;
  }

  sessionStorage.setItem('birthdayCode', code);
  codeInput.disabled = true;
  enterButton.disabled = true;
  let exitComplete = false;
  let celebrationComplete = !code.includes('BDAY');
  const navigateWhenReady = () => {
    if (exitComplete && celebrationComplete) {
      window.location.href = 'birthday.html';
    }
  };

  if (!celebrationComplete) {
    gateContent.classList.add('is-celebrating');
  }

  gateContent.addEventListener('animationend', (animationEvent) => {
    if (animationEvent.animationName === 'gateExit') {
      exitComplete = true;
      navigateWhenReady();
    }
  });
  gateContent.classList.add('is-leaving');

  if (!celebrationComplete) {
    launchConfetti(() => {
      celebrationComplete = true;
      navigateWhenReady();
    });
  }
});

codeInput.addEventListener('input', () => {
  codeMessage.textContent = '';
  codeInput.removeAttribute('aria-invalid');
});
