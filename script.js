// ==================== DATA ====================

// Messages Array
const messages = [
  "ahh.. yeah i didnt say it yet 😅",
  "私はいつも… ✨",
  "正直に言うと… 💕",
  "本当に… 😊",
  "完全に… 🌸",
  "もっとあなたに近づきたい。",
  "誕生日おめでとうございます 🎂🎉"
];

// Photos Array
const photos = [
  "img1.jpg",
  "img2.jpg",
  "img3.jpg",
  "img4.jpg",
  "img1.jpg",
  "img2.jpg",
  "img3.jpg"
];

let currentIndex = 0;
let isTyping = false;

// ==================== TYPING EFFECT ====================
function typeText(text, element, speed = 55) {
  isTyping = true;
  element.innerHTML = "";
  let i = 0;

  const typing = setInterval(() => {
    if (i < text.length) {
      element.innerHTML += text.charAt(i);
      i++;
    } else {
      clearInterval(typing);
      isTyping = false;
    }
  }, speed);
}

// ==================== SLIDE CONTROL ====================
function showSlide(slideNumber) {
  document.querySelectorAll('.slide').forEach(slide => {
    slide.classList.add('hidden');
  });

  const slide = document.getElementById(`slide-${slideNumber}`);
  if (slide) slide.classList.remove('hidden');
}

// ==================== IMAGE LOADER ====================
function loadPhoto(src) {
  const photo = document.getElementById("photo");
  if (!photo) return;

  photo.style.opacity = 0;

  const img = new Image();
  img.onload = () => {
    photo.src = src;
    requestAnimationFrame(() => {
      photo.style.opacity = 1;
    });
  };
  img.src = src;
}

// ==================== NAVIGATION ====================
function next() {
  if (isTyping) return;

  const text = document.getElementById("text");

  if (currentIndex === 0) {
    showSlide(1);
  }

  if (currentIndex < messages.length) {
    loadPhoto(photos[currentIndex]);
    typeText(messages[currentIndex], text);
    currentIndex++;
  } else {
    showSlide('final');
    launchConfetti();
  }
}

function restart() {
  currentIndex = 0;
  isTyping = false;
  showSlide(0);
}

// ==================== STARS ====================
function createStars() {
  const stars = document.getElementById('stars');
  if (!stars) return;

  stars.innerHTML = "";
  const count = window.innerWidth > 768 ? 80 : 40;

  for (let i = 0; i < count; i++) {
    const star = document.createElement('div');
    star.className = 'star';
    star.style.left = Math.random() * 100 + '%';
    star.style.top = Math.random() * 100 + '%';
    star.style.animationDelay = Math.random() * 3 + 's';
    stars.appendChild(star);
  }
}

// ==================== FLOATING CATS ====================
function createCats() {
  const cats = document.getElementById('cats');
  if (!cats) return;

  cats.innerHTML = "";
  const count = window.innerWidth > 768 ? 6 : 3;

  for (let i = 0; i < count; i++) {
    const cat = document.createElement('div');
    cat.className = 'cat';
    cat.style.left = Math.random() * 90 + '%';
    cat.style.top = Math.random() * 90 + '%';
    cat.style.animationDelay = Math.random() * 8 + 's';
    cats.appendChild(cat);
  }
}

// ==================== CONFETTI ====================
const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
  canvas.width = innerWidth;
  canvas.height = innerHeight;
}
resizeCanvas();

let particles = [];

function createConfetti() {
  const colors = ['#ff6f91','#ffc0cb','#ff9f8f','#a8d8ff','#b3ffb3','#fff4ba'];

  for (let i = 0; i < 180; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: -20,
      r: Math.random() * 4 + 2,
      dx: (Math.random() - 0.5) * 4,
      dy: Math.random() * 3 + 3,
      color: colors[Math.floor(Math.random() * colors.length)],
      life: 1
    });
  }
}

function animateConfetti() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particles.forEach((p, i) => {
    ctx.globalAlpha = p.life;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();

    p.x += p.dx;
    p.y += p.dy;
    p.life -= 0.01;

    if (p.life <= 0) particles.splice(i, 1);
  });

  if (particles.length > 0) requestAnimationFrame(animateConfetti);
}

function launchConfetti() {
  particles = [];
  createConfetti();
  animateConfetti();
}

// ==================== INIT ====================
window.addEventListener("load", () => {
  createStars();
  createCats();
  showSlide(0);
});

window.addEventListener("resize", () => {
  resizeCanvas();
  createStars();
  createCats();
});

// ==================== MUSIC FIX ====================
const bgMusic = document.getElementById("bgMusic");

document.addEventListener("click", () => {
  if (!bgMusic) return;

  bgMusic.volume = 0;
  bgMusic.play();

  let v = 0;
  const fade = setInterval(() => {
    if (v < 0.5) {
      v += 0.01;
      bgMusic.volume = v;
    } else {
      clearInterval(fade);
    }
  }, 80);
}, { once: true });

