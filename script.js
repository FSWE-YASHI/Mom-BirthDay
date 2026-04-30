// ================= MUSIC =================
const music = document.getElementById('birthdayMusic');

// AUTO PLAY ON LOAD
window.addEventListener('load', () => {
  startMusic();
  createFloatingMagic();
});

function startMusic() {
  music.volume = 0.55;

  music.play().catch(() => {
    // Autoplay may be blocked
  });
}

// Play music on first user interaction (fix autoplay issue)
document.addEventListener('click', () => {
  if (music.paused) {
    music.play().catch(() => {});
  }
}, { once: true });



// TOGGLE BUTTON (Play / Stop)
function toggleMusic(btn) {
  if (music.paused) {
    music.play().catch(() => {});
    btn.innerText = "⏹ Stop Music";
    btn.classList.remove("bg-green-500");
    btn.classList.add("bg-red-500");
  } else {
    music.pause();
    btn.innerText = "▶ Play Music";
    btn.classList.remove("bg-red-500");
    btn.classList.add("bg-green-500");
  }
}


// ================= FLOATING MAGIC =================
function createFloatingMagic() {
  setInterval(() => {
    const item = document.createElement('div');

    const symbols = ['💖', '💕', '✨', '🌸', '⭐', '🎀'];
    item.innerText = symbols[Math.floor(Math.random() * symbols.length)];

    item.style.position = "fixed";
    item.style.top = "-20px";
    item.style.left = Math.random() * 100 + "vw";
    item.style.fontSize = Math.random() * 20 + 18 + "px";
    item.style.pointerEvents = "none";
    item.style.zIndex = "1";

    item.style.animation = `fall ${Math.random() * 4 + 4}s linear`;

    document.body.appendChild(item);

    setTimeout(() => item.remove(), 8000);
  }, 400);
}


// ================= MESSAGE =================
function showMessage() {
  const messageSection = document.getElementById('message');
  const messageCard = document.getElementById('messageCard');

  messageSection.classList.remove('message-hidden');
  messageSection.classList.add('message-show');

  if (messageCard) {
    messageCard.classList.add('message-card-reveal');
  }

  createMessageSparkles();

  setTimeout(() => {
    messageSection.scrollIntoView({
      behavior: 'smooth',
      block: 'center'
    });
  }, 200);
}


// ================= MESSAGE EFFECT =================
function createMessageSparkles() {
  createScreenFlash();

  // Fireworks
  for (let i = 0; i < 6; i++) {
    setTimeout(() => {
      createFirework(
        window.innerWidth * (0.2 + Math.random() * 0.6),
        window.innerHeight * (0.2 + Math.random() * 0.4)
      );
    }, i * 200);
  }

  // Confetti
  for (let i = 0; i < 60; i++) {
    setTimeout(createConfetti, i * 20);
  }
}


// ================= MAGIC BUTTON =================
function createMagicBurst() {
  createScreenFlash();

  // Fireworks burst
  for (let i = 0; i < 10; i++) {
    setTimeout(() => {
      createFirework(
        Math.random() * window.innerWidth,
        Math.random() * window.innerHeight * 0.6 + 50
      );
    }, i * 250);
  }

  // Confetti rain
  for (let i = 0; i < 120; i++) {
    setTimeout(createConfetti, i * 15);
  }
}


// ================= FIREWORK =================
function createFirework(x, y) {
  const colors = ['#ffffff', '#ff4fa3', '#ffd166', '#7df9ff', '#c77dff', '#ff8fab'];
  const particles = 40;

  for (let i = 0; i < particles; i++) {
    const particle = document.createElement('div');
    particle.className = 'firework-particle';

    const angle = (Math.PI * 2 * i) / particles;
    const distance = Math.random() * 120 + 60;

    const moveX = Math.cos(angle) * distance;
    const moveY = Math.sin(angle) * distance;

    const color = colors[Math.floor(Math.random() * colors.length)];

    particle.style.position = "fixed";
    particle.style.width = "8px";
    particle.style.height = "8px";
    particle.style.borderRadius = "50%";
    particle.style.background = color;
    particle.style.left = x + "px";
    particle.style.top = y + "px";
    particle.style.pointerEvents = "none";
    particle.style.zIndex = "100";

    particle.style.transition = "1.2s ease-out";

    document.body.appendChild(particle);

    setTimeout(() => {
      particle.style.transform = `translate(${moveX}px, ${moveY}px)`;
      particle.style.opacity = "0";
    }, 10);

    setTimeout(() => particle.remove(), 1300);
  }
}


// ================= CONFETTI =================
function createConfetti() {
  const colors = ['#ffffff', '#ff4fa3', '#ffd166', '#7df9ff', '#c77dff', '#ff8fab'];

  const confetti = document.createElement('div');
  confetti.style.position = "fixed";
  confetti.style.width = "8px";
  confetti.style.height = "16px";
  confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
  confetti.style.left = Math.random() * 100 + "vw";
  confetti.style.top = "-20px";
  confetti.style.opacity = "0.9";
  confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
  confetti.style.zIndex = "50";

  document.body.appendChild(confetti);

  const fallDuration = Math.random() * 2 + 3;

  confetti.animate([
    { transform: 'translateY(0px) rotate(0deg)' },
    { transform: `translateY(100vh) rotate(${Math.random() * 720}deg)` }
  ], {
    duration: fallDuration * 1000,
    easing: 'ease-in'
  });

  setTimeout(() => confetti.remove(), fallDuration * 1000);
}


// ================= SCREEN FLASH =================
function createScreenFlash() {
  const flash = document.createElement('div');

  flash.style.position = "fixed";
  flash.style.top = 0;
  flash.style.left = 0;
  flash.style.width = "100%";
  flash.style.height = "100%";
  flash.style.background = "rgba(255,255,255,0.4)";
  flash.style.zIndex = "90";
  flash.style.pointerEvents = "none";

  document.body.appendChild(flash);

  setTimeout(() => {
    flash.style.transition = "0.6s";
    flash.style.opacity = "0";
  }, 50);

  setTimeout(() => flash.remove(), 700);
}