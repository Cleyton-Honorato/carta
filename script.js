const heartsBg = document.getElementById('heartsBg');
const btnAbrir = document.getElementById('btnAbrir');
const btnSurpresa = document.getElementById('btnSurpresa');
const hero = document.getElementById('hero');
const carta = document.getElementById('carta');
const surpresa = document.getElementById('surpresa');

const emojis = ['💕', '❤️', '💖', '💗', '💝', '🌹'];

function criarCoracao() {
  const heart = document.createElement('span');
  heart.className = 'heart-float';
  heart.textContent = emojis[Math.floor(Math.random() * emojis.length)];
  heart.style.left = Math.random() * 100 + '%';
  heart.style.fontSize = (Math.random() * 1.5 + 0.8) + 'rem';
  heart.style.animationDuration = (Math.random() * 4 + 6) + 's';
  heartsBg.appendChild(heart);

  setTimeout(() => heart.remove(), 10000);
}

setInterval(criarCoracao, 800);
for (let i = 0; i < 8; i++) {
  setTimeout(criarCoracao, i * 200);
}

btnAbrir.addEventListener('click', () => {
  hero.classList.add('hidden');
  carta.classList.remove('hidden');
  for (let i = 0; i < 15; i++) {
    setTimeout(criarCoracao, i * 100);
  }
});

btnSurpresa.addEventListener('click', () => {
  surpresa.classList.remove('hidden');
  btnSurpresa.classList.add('hidden');

  const explosao = ['🎉', '✨', '💕', '🌟', '❤️'];
  for (let i = 0; i < 20; i++) {
    setTimeout(criarCoracao, i * 80);
  }
});
