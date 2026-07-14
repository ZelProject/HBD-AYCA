/* ================= FLOATING HEARTS BACKGROUND ================= */
const heartsCanvas = document.getElementById('heartsCanvas');
const hctx = heartsCanvas.getContext('2d');
let hearts = [];

const confettiCanvas = document.getElementById('confettiCanvas');
const cctx = confettiCanvas.getContext('2d');

function resizeCanvases(){
  heartsCanvas.width = window.innerWidth;
  heartsCanvas.height = window.innerHeight;
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvases);

function makeHeart(){
  return {
    x: Math.random() * heartsCanvas.width,
    y: heartsCanvas.height + 20,
    size: 10 + Math.random() * 16,
    speed: 0.4 + Math.random() * 1.2,
    drift: (Math.random() - 0.5) * 0.6,
    opacity: 0.25 + Math.random() * 0.4,
    wobble: Math.random() * Math.PI * 2
  };
}
for(let i=0;i<26;i++){
  const h = makeHeart();
  h.y = Math.random() * heartsCanvas.height;
  hearts.push(h);
}

function drawHeart(x, y, size, opacity){
  hctx.save();
  hctx.globalAlpha = opacity;
  hctx.fillStyle = '#ff6fa5';
  hctx.translate(x, y);
  hctx.beginPath();
  const s = size / 16;
  hctx.moveTo(0, 4*s);
  hctx.bezierCurveTo(0, 0, -8*s, -6*s, -8*s, 0);
  hctx.bezierCurveTo(-8*s, 6*s, 0, 8*s, 0, 14*s);
  hctx.bezierCurveTo(0, 8*s, 8*s, 6*s, 8*s, 0);
  hctx.bezierCurveTo(8*s, -6*s, 0, 0, 0, 4*s);
  hctx.fill();
  hctx.restore();
}

function animateHearts(){
  hctx.clearRect(0,0,heartsCanvas.width, heartsCanvas.height);
  hearts.forEach(h => {
    h.y -= h.speed;
    h.wobble += 0.02;
    h.x += Math.sin(h.wobble) * 0.5 + h.drift;
    if(h.y < -20){
      Object.assign(h, makeHeart());
    }
    drawHeart(h.x, h.y, h.size, h.opacity);
  });
  requestAnimationFrame(animateHearts);
}
resizeCanvases();
animateHearts();

/* ================= CONFETTI ================= */
let confettiPieces = [];
const confettiColors = ['#ff6fa5', '#ffd166', '#c9184a', '#ffffff', '#ffb8d9'];

function burstConfetti(originX, originY, count = 120){
  for(let i=0;i<count;i++){
    confettiPieces.push({
      x: originX,
      y: originY,
      vx: (Math.random()-0.5) * 10,
      vy: Math.random() * -10 - 3,
      size: 4 + Math.random()*5,
      color: confettiColors[Math.floor(Math.random()*confettiColors.length)],
      rotation: Math.random()*360,
      rotSpeed: (Math.random()-0.5) * 12,
      gravity: 0.28 + Math.random()*0.1,
      life: 0
    });
  }
}

function animateConfetti(){
  cctx.clearRect(0,0,confettiCanvas.width, confettiCanvas.height);
  confettiPieces.forEach(p => {
    p.vy += p.gravity;
    p.x += p.vx;
    p.y += p.vy;
    p.rotation += p.rotSpeed;
    p.life++;
    cctx.save();
    cctx.translate(p.x, p.y);
    cctx.rotate(p.rotation * Math.PI/180);
    cctx.fillStyle = p.color;
    cctx.globalAlpha = Math.max(0, 1 - p.life/220);
    cctx.fillRect(-p.size/2, -p.size/2, p.size, p.size*0.6);
    cctx.restore();
  });
  confettiPieces = confettiPieces.filter(p => p.life < 220 && p.y < confettiCanvas.height + 50);
  requestAnimationFrame(animateConfetti);
}
animateConfetti();

/* ================= ENVELOPE -> LETTER ================= */
const envelopeBtn = document.getElementById('envelopeBtn');
const letterSection = document.getElementById('letter');
const typewriterEl = document.getElementById('typewriter');
const nextBtn = document.getElementById('nextBtn');

const letterMessage = "Happy birthday ya ibuz, semoga selalu bahagia dan semua impian yang kamu mau terkabul.\n\nMakasih ya, selama ini udah dukung dan selalu ada di dekat aku.\n\nAku cinta, sayang, obsess banget sama kamu, Ayca.\n\nLove you. 💗";

let typed = false;
envelopeBtn.addEventListener('click', () => {
  envelopeBtn.classList.add('open');
  setTimeout(() => {
    letterSection.classList.add('show');
    letterSection.scrollIntoView({ behavior: 'smooth' });
    if(!typed){
      typed = true;
      typeWriterEffect(letterMessage, typewriterEl, () => {
        nextBtn.classList.add('visible');
      });
    }
  }, 500);
}, { once: true });

function typeWriterEffect(text, el, onDone){
  el.innerHTML = '';
  const cursor = document.createElement('span');
  cursor.className = 'cursor';
  cursor.textContent = '\u00A0';
  let i = 0;
  const textNode = document.createTextNode('');
  el.appendChild(textNode);
  el.appendChild(cursor);

  function step(){
    if(i < text.length){
      textNode.textContent += text[i];
      i++;
      setTimeout(step, 28);
    } else {
      cursor.remove();
      if(onDone) onDone();
    }
  }
  step();
}

nextBtn.addEventListener('click', () => {
  document.getElementById('cake').scrollIntoView({ behavior: 'smooth' });
});

/* ================= CAKE / CANDLES ================= */
const candles = document.querySelectorAll('.candle');
const cakeMessage = document.getElementById('cakeMessage');
const galleryBtn = document.getElementById('galleryBtn');
let blownCount = 0;

candles.forEach(c => {
  c.addEventListener('click', () => {
    if(c.classList.contains('blown')) return;
    c.classList.add('blown');
    blownCount++;
    const rect = c.getBoundingClientRect();
    burstConfetti(rect.left + rect.width/2, rect.top, 18);

    if(blownCount === candles.length){
      setTimeout(() => {
        cakeMessage.classList.add('show');
        galleryBtn.classList.add('visible');
        const cakeRect = document.querySelector('.cake-body').getBoundingClientRect();
        burstConfetti(window.innerWidth/2, cakeRect.top, 220);
      }, 300);
    }
  });
});

galleryBtn.addEventListener('click', () => {
  document.getElementById('gallery').scrollIntoView({ behavior: 'smooth' });
});

/* ================= MUSIK LATAR (AUTOPLAY) ================= */
const bgMusic = document.getElementById('bgMusic');

function tryPlayMusic(){
  if(!bgMusic) return;
  bgMusic.volume = 0.6;
  const playPromise = bgMusic.play();
  if(playPromise !== undefined){
    playPromise.catch(() => {
      // Kebanyakan browser memblokir autoplay bersuara sebelum ada interaksi
      // dari pengguna. Kalau ini terjadi, musik akan otomatis dicoba lagi
      // begitu pengguna klik apa pun di halaman (misalnya amplopnya).
    });
  }
}

// coba langsung saat halaman dimuat
window.addEventListener('load', tryPlayMusic);

// jika diblokir browser, coba lagi begitu ada interaksi pertama dari user
['click', 'touchstart', 'keydown'].forEach(evt => {
  window.addEventListener(evt, function once(){
    if(bgMusic && bgMusic.paused){
      tryPlayMusic();
    }
    window.removeEventListener(evt, once);
  }, { once: true });
});