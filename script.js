window.addEventListener("DOMContentLoaded", () => {
  const imageFiles = [
    "A.jpg", "B.jpg", "C.jpg", "E.jpg",
    "F.jpg", "G.jpg", "H.jpg", "I.jpg", "J.jpg", "K.jpg"
  ];

  const messages = [
    "I'm really sorry for everything. Please forgive me 💖",
    "I miss your smile. You mean the world to me 💫",
    "I'd fix everything if I could turn back time ⏳",
    "My love for you grows stronger every second 💕",
    "You're my forever, my everything 🌸",
    "Forgive me, my love. My heart beats only for you 💓",
    "You're my sunshine on cloudy days ☀️",
    "Let's start over with more love than before 💌",
    "You're my favorite person in this whole world 🌎",
    "I love you endlessly ❤️"
  ];

  // ❤️ Floating Hearts Background
  const canvas = document.getElementById("heartCanvas");
  const ctx = canvas.getContext("2d");

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();

  const hearts = [];
  const numHearts = 40;
  for (let i = 0; i < numHearts; i++) {
    hearts.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 20 + 10,
      speedY: Math.random() * 0.8 + 0.3,
      speedX: (Math.random() - 0.5) * 0.5,
      opacity: Math.random() * 0.8 + 0.2,
      color: `hsl(${Math.random() * 60 + 330}, 80%, 70%)`,
    });
  }

  function drawHeart(x, y, size, color, opacity) {
    ctx.save();
    ctx.globalAlpha = opacity;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(x - size / 2, y - size / 2, x - size, y + size / 3, x, y + size);
    ctx.bezierCurveTo(x + size, y + size / 3, x + size / 2, y - size / 2, x, y);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function animateHearts() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let heart of hearts) {
      drawHeart(heart.x, heart.y, heart.size, heart.color, heart.opacity);
      heart.y -= heart.speedY;
      heart.x += heart.speedX;
      if (heart.y + heart.size < 0) {
        heart.y = canvas.height + heart.size;
        heart.x = Math.random() * canvas.width;
      }
    }
    requestAnimationFrame(animateHearts);
  }
  animateHearts();

  // 💞 Floating Image Logic
  const mainImage = document.getElementById("mainImage");
  let currentIndex = 0;

  function moveImageRandomly() {
    const maxX = window.innerWidth - mainImage.clientWidth - 40;
    const maxY = window.innerHeight - mainImage.clientHeight - 60;
    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    mainImage.style.left = `${randomX}px`;
    mainImage.style.top = `${randomY}px`;
  }

  mainImage.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % imageFiles.length;
    mainImage.src = imageFiles[currentIndex];
    moveImageRandomly();

    // Change message
    const msg = messages[Math.floor(Math.random() * messages.length)];
    document.querySelector("#sorryMessage p").innerText = msg;
  });

  moveImageRandomly();

  // 🌈 Gentle float movement
  setInterval(() => {
    moveImageRandomly();
  }, 5000);

  // 💗 Floating Love Words (Her Name)
  const nameContainer = document.getElementById("nameContainer");
  const loveTexts = [
    "Rhythim 💖 I Love You",
    "💋 Rhythim 💋",
    "Forever Yours 💞",
    "Rhythim ❤️",
    "I Miss You 💫",
    "My Heart Beats For You 💓"
  ];

  function createFloatingName() {
    const span = document.createElement("span");
    span.classList.add("name");
    span.innerText = loveTexts[Math.floor(Math.random() * loveTexts.length)];

    span.style.left = Math.random() * window.innerWidth + "px";
    span.style.top = Math.random() * window.innerHeight + "px";
    span.style.animationDuration = 8 + Math.random() * 5 + "s";
    span.style.fontSize = 20 + Math.random() * 15 + "px";
    span.style.opacity = Math.random() * 0.7 + 0.3;

    nameContainer.appendChild(span);

    // Remove after animation
    setTimeout(() => {
      span.remove();
    }, 12000);
  }

  // Continuously generate love texts
  setInterval(createFloatingName, 1500);
});
