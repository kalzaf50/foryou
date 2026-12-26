const code = sessionStorage.getItem('birthdayCode');
const activeContent = window.birthdayContents[code];

if (!activeContent) {
  window.location.replace('flower.html');
} else {
  document.getElementById('letterText').textContent = activeContent.letter;

  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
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
  }
}
