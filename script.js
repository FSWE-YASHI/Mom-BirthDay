 const music = document.getElementById('birthdayMusic');

    window.addEventListener('load', () => {
      startMusic();
      createFloatingMagic();
    });

    function startMusic() {
      music.volume = 0.55;
      music.play().catch(() => {
        // Browser may block autoplay until the user clicks anywhere on the page.
      });
    }

    document.addEventListener('click', () => {
      if (music.paused) {
        music.play().catch(() => {});
      }
    }, { once: true });

    function createFloatingMagic() {
      setInterval(() => {
        const item = document.createElement('div');
        const symbols = ['💖', '💕', '✨', '🌸', '⭐', '🎀'];
        item.className = Math.random() > 0.5 ? 'heart' : 'star';
        item.innerText = symbols[Math.floor(Math.random() * symbols.length)];
        item.style.left = Math.random() * 100 + 'vw';
        item.style.fontSize = Math.random() * 22 + 18 + 'px';
        item.style.animationDuration = Math.random() * 4 + 4 + 's';
        document.body.appendChild(item);

        setTimeout(() => item.remove(), 8500);
      }, 450);
    }

    function showMessage() {
      const messageSection = document.getElementById('message');
      const messageCard = document.getElementById('messageCard');

      messageSection.classList.remove('message-hidden');
      messageSection.classList.add('message-show');
      messageCard.classList.add('message-card-reveal');

      createMessageSparkles();

      setTimeout(() => {
        messageSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 180);
    }

    function createMessageSparkles() {
      createScreenFlash();

      for (let i = 0; i < 6; i++) {
        setTimeout(() => {
          createFirework(
            window.innerWidth * (0.18 + Math.random() * 0.64),
            window.innerHeight * (0.22 + Math.random() * 0.38)
          );
        }, i * 180);
      }

      for (let i = 0; i < 60; i++) {
        setTimeout(createConfetti, i * 20);
      }
    }

    function createMagicBurst() {
      createScreenFlash();

      for (let i = 0; i < 10; i++) {
        setTimeout(() => {
          createFirework(
            Math.random() * window.innerWidth,
            Math.random() * window.innerHeight * 0.65 + 60
          );
        }, i * 260);
      }

      for (let i = 0; i < 120; i++) {
        setTimeout(createConfetti, i * 18);
      }
    }

    function createFirework(x, y) {
      const colors = ['#ffffff', '#ff4fa3', '#ffd166', '#7df9ff', '#c77dff', '#ff8fab'];
      const particles = 44;

      for (let i = 0; i < particles; i++) {
        const particle = document.createElement('div');
        particle.className = 'firework-particle';

        const angle = (Math.PI * 2 * i) / particles;
        const distance = Math.random() * 130 + 70;
        const moveX = Math.cos(angle) * distance;
        const moveY = Math.sin(angle) * distance;

        const color = colors[Math.floor(Math.random() * colors.length)];
        particle.style.color = color;
        particle.style.background = color;
        particle.style.left = x + 'px';
        particle.style.top = y + 'px';
        particle.style.setProperty('--x', moveX + 'px');
        particle.style.setProperty('--y', moveY + 'px');

        document.body.appendChild(particle);
        setTimeout(() => particle.remove(), 1500);
      }
    }

    function createConfetti() {
      const colors = ['#ffffff', '#ff4fa3', '#ffd166', '#7df9ff', '#c77dff', '#ff8fab'];
      const confetti = document.createElement('div');
      confetti.className = 'confetti-piece';
      confetti.style.left = Math.random() * 100 + 'vw';
      confetti.style.top = '-25px';
      confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
      confetti.style.animationDuration = Math.random() * 2 + 2.8 + 's';
      confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
      document.body.appendChild(confetti);
      setTimeout(() => confetti.remove(), 5000);
    }

    function createScreenFlash() {
      const flash = document.createElement('div');
      flash.className = 'screen-flash';
      document.body.appendChild(flash);
      setTimeout(() => flash.remove(), 900);
    }

    function stopMusic() {
  const music = document.getElementById('birthdayMusic');
  music.pause();
  music.currentTime = 0;
}

function toggleMusic(btn) {
  const music = document.getElementById('birthdayMusic');

  if (music.paused) {
    music.play();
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