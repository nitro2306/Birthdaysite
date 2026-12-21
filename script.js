

// ===== QUIZ =====
// "answer" is the position of the right option, counting from 0
const questions = [
  {
    q: "Who do you care about the most?",
    options: [
      { text: "Me", comment: "good thats what i like to hear" },
      { text: "Fazil", comment: "you got that right" },
      { text: "Fahhh", comment: "you better" },
      { text: "Sylus", comment: "thats sooo lame ughh but you would say this ig -_-" },
    ],
    answer: 3
  },
  {
    q: "what are you?",
    options: [
      { text: "zoooooooooooooooooo", comment: "hehehe ofc you are a zoophile" },
      { text: "1 out of the 8 billion people on earth", comment: "good atleast you seem to know that you arent special(false, you are)" },
      { text: "alone", comment: "with the desperation you showing lately... i dont blame you for choosing this" },
      { text: "an absolute degenerate", comment: "the way you speak of fic men.. you deserved to be called that" },
    ],
    answer: 1
  },
  {
    q: "do you want me to get you chocolates as a gift?",
    options: [
      { text: "NO", comment: "This is what you call a illusion of choice" },
      { text: "God hell nawww", comment: "This is what you call a illusion of choice." },
      { text: "no please dont", comment: "This is what you call a illusion of choice" },
      { text: "YES YES YES", comment: "good good... not like you have a say in this matter" },
    ],
    answer: 3
  },
  {
    q: "Gojo and Sylus both show up at your door at 2am. Who do you let in?",
    options: [
      { text: "Gojo", comment: "Gojo first. Sylus is now standing outside in the rain looking at the sky all dramatic with a tear going down his cheek, and that's on you." },
      { text: "Sylus", comment: "Sylus first. Gojo is outside being dramatic about it." },
      { text: "Both, obviously", comment: "Correct. A woman of taste,zero self-control and absolute loneliness." },
      { text: "Neither, I'm asleep", comment: "Dont lie to me, yk your ahh was up at 2am." },
    ],
    answer: 2
  },
  {
    q: "What should be your reaction to this website?",
    options: [
      { text: "Cry a little", comment: "*in walter whites voice* you're god damn right!" },
      { text: "Say thank you to the person who made it", comment: "YOU BETTER. Atleast you have manners. Barely." },
      { text: "Close the tab and act like it doesnt exist.", comment: "Wrong. lets see how it feels when i block you -_-" },
      { text: "Demand a sequel", comment: "Wrong, Blud thinks i am gonna make her website for her next bday... and you are probaly right ._." },
    ],
    answer: 1
  },
  {
    q: "Someone gives you a gift. What's your first reaction?",
    options: [
      { text: "Thank you!", comment: "Correct. Growth. I'm so proud I could cry." },
      { text: "You shouldn't have...", comment: "Wrong. I absolutely should have, and I did." },
      { text: "I feel guiltyy", comment: "Wrong.Guilt declined. Just take the damn gift." },
      { text: "noooooo!", comment: "Wrong. it is not a gift-receiving word. have some manners" },
    ],
    answer: 0
  },
];

let current = 0;
let score = 0;
let finished = false;

const quizBox = document.getElementById('quiz-box');
const questionEl = document.getElementById('question');
const optionsEl = document.getElementById('options');
const feedbackEl = document.getElementById('feedback');
const nextBtn = document.getElementById('next-btn');
const progressBar = document.getElementById('progress-bar');

// Restarts a CSS animation: remove the class, force a reflow, add it back
function replay(el, className) {
  el.classList.remove(className);
  void el.offsetWidth;
  el.classList.add(className);
}

// Bursts emoji outward from a point inside the quiz box
function quizBurst(x, y, symbols, count) {
  for (let i = 0; i < count; i++) {
    const s = document.createElement('span');
    s.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    s.className = 'sparkle';
    s.style.left = x + 'px';
    s.style.top = y + 'px';
    s.style.setProperty('--dx', (Math.random() * 260 - 130) + 'px');
    s.style.setProperty('--dy', (Math.random() * 260 - 130) + 'px');
    quizBox.appendChild(s);
    setTimeout(function () { s.remove(); }, 1000);
  }
}

function showQuestion() {
  const item = questions[current];
  questionEl.textContent = item.q;
  replay(questionEl, 'enter');
  feedbackEl.textContent = '';
  feedbackEl.classList.remove('pop');
  optionsEl.innerHTML = '';
  nextBtn.classList.add('hidden');
  progressBar.style.width = (current / questions.length * 100) + '%';

  item.options.forEach(function (option, index) {
    const btn = document.createElement('button');
    btn.textContent = option.text;
    btn.classList.add('option');
    btn.style.animationDelay = (0.2 + index * 0.1) + 's';  // staggered entrance
    btn.addEventListener('click', function () {
      checkAnswer(index, btn);
    });
    optionsEl.appendChild(btn);
  });
}

function checkAnswer(index, clicked) {
  const item = questions[current];
  const buttons = document.querySelectorAll('.option');
  const right = index === item.answer;

  if (right) score++;
  feedbackEl.textContent = item.options[index].comment;
  replay(feedbackEl, 'pop');

  buttons[item.answer].classList.add('correct');
  if (!right) clicked.classList.add('wrong');

  buttons.forEach(function (b) {
    b.disabled = true;
    b.style.animationDelay = '0s';  // so the pulse and shake start right away
  });

  // Emoji burst from the button she clicked
  const x = clicked.offsetLeft + clicked.offsetWidth / 2;
  const y = clicked.offsetTop + clicked.offsetHeight / 2;
  if (right) {
    quizBurst(x, y, ['✨'], 16);
  } else {
    quizBurst(x, y, ['💔', '🔥'], 6);
  }

  progressBar.style.width = ((current + 1) / questions.length * 100) + '%';
  nextBtn.textContent = current === questions.length - 1 ? 'See result ✨' : 'Next';
  nextBtn.classList.remove('hidden');
}

nextBtn.addEventListener('click', function () {
  if (finished) {
    restartQuiz();
    return;
  }
  current++;
  if (current < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
});

function showResult() {
  finished = true;
  optionsEl.innerHTML = '';
  feedbackEl.textContent = '';
  progressBar.style.width = '100%';
  nextBtn.classList.add('hidden');
  questionEl.textContent = 'You got 0 out of ' + questions.length;
  replay(questionEl, 'enter');

  // Count the score up one point at a time
  let shown = 0;
  const counter = setInterval(function () {
    if (shown >= score) {
      clearInterval(counter);
      revealVerdict();
      return;
    }
    shown++;
    questionEl.textContent = 'You got ' + shown + ' out of ' + questions.length;
  }, 400);
}

function revealVerdict() {
  const perfect = score === questions.length;
  feedbackEl.textContent = perfect ? "Perfect score... didnt expect that from you good job ig" : "hahaha cant even ace this quiz you're so lameeee";
  replay(feedbackEl, 'pop');

  // Perfect score: three waves of fireworks
  if (perfect) {
    [0, 300, 600].forEach(function (delay) {
      setTimeout(function () {
        quizBurst(quizBox.offsetWidth / 2, 90, ['✨', '❤️', '💜', '💙', '🎉'], 24);
      }, delay);
    });
  }

  nextBtn.textContent = 'Play again 🔁';
  nextBtn.classList.remove('hidden');
}

function restartQuiz() {
  current = 0;
  score = 0;
  finished = false;
  showQuestion();
}

showQuestion();

// ===== SLIDESHOW =====
const slides = document.querySelectorAll('.slide');
const slideCount = document.getElementById('slide-count');
let slideIndex = 0;

// Bursts of emoji that float away from the slideshow
function sparkle() {
  const box = document.querySelector('.slideshow');
  const symbols = ['🦇', '🔴', '⚫'];

  for (let i = 0; i < 14; i++) {
    const s = document.createElement('span');
    s.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    s.className = 'sparkle';
    s.style.left = Math.random() * 100 + '%';
    s.style.top = Math.random() * 100 + '%';
    s.style.setProperty('--dx', (Math.random() * 160 - 80) + 'px');
    s.style.setProperty('--dy', (Math.random() * -160 - 20) + 'px');
    box.appendChild(s);

    setTimeout(function () { s.remove(); }, 1000);
  }
}

function showSlide(n, direction) {
  slides.forEach(function (s) {
    s.classList.remove('active', 'from-left', 'from-right');
  });
  slides[n].classList.add('active');
  if (direction) slides[n].classList.add(direction);
  if (direction) sparkle();
  slideCount.textContent = (n + 1) + ' / ' + slides.length;
  updateThumbs(n);   // new: highlights the matching thumbnail
}

document.getElementById('next-slide').addEventListener('click', function () {
  slideIndex = (slideIndex + 1) % slides.length;
  showSlide(slideIndex, 'from-right');
});

document.getElementById('prev-slide').addEventListener('click', function () {
  slideIndex = (slideIndex - 1 + slides.length) % slides.length;
  showSlide(slideIndex, 'from-left');
});

showSlide(0);

// ===== FLOATING SPARKS =====
const canvas = document.getElementById('sparks');
const ctx = canvas.getContext('2d');
const sparkColors = ['#e10600'];
const sparks = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

// Creates one spark. startAnywhere = true scatters them across the screen at first
function makeSpark(startAnywhere) {
  return {
    x: Math.random() * canvas.width,
    y: startAnywhere ? Math.random() * canvas.height : canvas.height + 10,
    size: Math.random() * 2 + 0.8,
    speedY: Math.random() * 0.8 + 0.3,    // how fast it floats up
    drift: Math.random() * 0.6 - 0.3,     // slow sideways push
    color: sparkColors[Math.floor(Math.random() * sparkColors.length)],
    phase: Math.random() * Math.PI * 2    // offsets each spark's twinkle
  };
}

// Fewer sparks on small phone screens so it stays smooth
const total = window.innerWidth < 600 ? 40 : 80;
for (let i = 0; i < total; i++) {
  sparks.push(makeSpark(true));
}

function animateSparks() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  sparks.forEach(function (s, i) {
    // Move upward with a little wobble
    s.y -= s.speedY;
    s.x += s.drift + Math.sin(s.y / 40 + s.phase) * 0.3;
    s.phase += 0.05;

    // Draw a glowing dot that twinkles
    ctx.globalAlpha = 0.5 + Math.sin(s.phase) * 0.4;
    ctx.fillStyle = s.color;
    ctx.shadowColor = s.color;
    ctx.shadowBlur = 12;
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
    ctx.fill();

    // When a spark leaves the screen, replace it with a new one at the bottom
    if (s.y < -10 || s.x < -10 || s.x > canvas.width + 10) {
      sparks[i] = makeSpark(false);
    }
  });

  requestAnimationFrame(animateSparks);
}

animateSparks();
// ===== PHOTON RAYS =====
const raysBox = document.querySelector('.rays');

for (let i = 0; i < 16; i++) {
  const ray = document.createElement('span');
  ray.className = 'ray';
  ray.style.setProperty('--a', (i * 360 / 16) + 'deg');          // evenly spaced angles
  ray.style.setProperty('--len', (40 + Math.random() * 60) + 'px'); // random lengths
  ray.style.animationDelay = (Math.random() * 0.25) + 's';         // slightly staggered
  raysBox.appendChild(ray);
}
// ===== SONG CARDS RISE IN WHEN SCROLLED TO =====
const songCards = document.querySelectorAll('.song');

const songObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.3 });

songCards.forEach(function (card) {
  songObserver.observe(card);
});
// ===== LYRIC SPEED =====
// Sets each ticker's duration from its text length,
// so long lyrics scroll at the same readable speed as short ones
function setTickerSpeeds() {
  document.querySelectorAll('.ticker p').forEach(function (p) {
    // pixels per second: the outlined reverse row is a bit slower
    const pxPerSecond = p.parentElement.classList.contains('reverse') ? 70 : 90;
    p.style.animationDuration = (p.offsetWidth / pxPerSecond) + 's';
  });
}

// Wait for the fonts to load first, because they change the text's width
document.fonts.ready.then(setTickerSpeeds);
window.addEventListener('resize', setTickerSpeeds);
// ===== GIFT BOX =====
const giftBox = document.getElementById('gift-box');
const giftCards = document.getElementById('gift-cards');
const giftHint = document.getElementById('gift-hint');
let giftOpen = false;
let giftBusy = false;

// Confetti pieces that fly up, then fall with a spin
function giftConfetti() {
  const stage = document.getElementById('gift-stage');
  const colors = ['#e10600', '#ff5a4d', '#9b4dff', '#4da6ff', '#ffd9a0', '#ffffff'];

  for (let i = 0; i < 60; i++) {
    const c = document.createElement('i');
    c.className = 'confetti';
    c.style.left = stage.offsetWidth / 2 + 'px';
    c.style.top = '60px';
    c.style.background = colors[Math.floor(Math.random() * colors.length)];
    c.style.setProperty('--dx', (Math.random() * 500 - 250) + 'px');
    c.style.setProperty('--up', (-(Math.random() * 220 + 120)) + 'px');
    c.style.setProperty('--down', (Math.random() * 200 + 60) + 'px');
    c.style.setProperty('--rot', (Math.random() * 1080 - 540) + 'deg');
    c.style.animationDuration = (1.6 + Math.random() * 0.8) + 's';
    stage.appendChild(c);
    setTimeout(function () { c.remove(); }, 2500);
  }
}

function toggleGift() {
  if (giftBusy) return;   // ignores taps mid-animation
  giftBusy = true;

  if (!giftOpen) {
    // Charge up for 0.7s, then everything fires at once
    giftBox.classList.add('charging');
    giftHint.textContent = '...';

    setTimeout(function () {
      giftBox.classList.remove('charging');
      giftBox.classList.add('open');
      giftOpen = true;
      giftCards.classList.remove('hidden');
      guiltZone.classList.remove('hidden');      // shows the guilt button
      giftHint.textContent = 'tap again to close';
      giftConfetti();
      giftBusy = false;
    }, 700);
  } else {
    giftOpen = false;
    giftBox.classList.remove('open');
    giftCards.classList.add('hidden');
    guiltZone.classList.add('hidden');           // hides the guilt button
    giftHint.textContent = 'tap the box';
    giftBusy = false;
  }
}

giftBox.addEventListener('click', toggleGift);

// Lets the keyboard (Enter or Space) open it too
giftBox.addEventListener('keydown', function (e) {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    toggleGift();
  }
});

// ===== ROAST GENERATOR =====
const roasts = [
  "Listens to a song about howling for love and wonders why the neighbors have questions.",
  "Sylus says: a crow would have replied to my message faster.(Gotta say for once him and i are on the same page)",
  "you talk about wanting to kiss girls and wonder why people think you are Bi -_-",
  "Her relationship with chocolate is more stable than her relationship with her sleep schedule.",
  "ZOO. Yes, we all know the joke. No, I won't explain it here. This website is public.",
  "Her relationship status: situationship with two fictional men who can't text back, so at least they're consistent.",
  "She's not lonely, she's 'selectively available', mostly to a screen... mostly to fictional men who dont know she exists",
  "you have the audacity to laugh at my love life while here you are still being an 'Anime lover' and having a 'God complex'"
];

const roastBtn = document.getElementById('roast-btn');
const roastText = document.getElementById('roast-text');
const roastCard = document.getElementById('roast-card');
const roastStage = document.getElementById('roast-stage');
const shockwave = document.querySelector('.shockwave');
// A shuffled "deck": every roast shows once before any repeat
let roastDeck = [];
let lastShown = '';

function nextRoast() {
  if (roastDeck.length === 0) {
    // Refill with every roast (skipping any blank entries), then shuffle
    roastDeck = roasts.filter(function (r) { return r; });
    for (let i = roastDeck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = roastDeck[i];
      roastDeck[i] = roastDeck[j];
      roastDeck[j] = tmp;
    }
    // Don't open the new round with the roast that just ended the last one
    if (roastDeck.length > 1 && roastDeck[roastDeck.length - 1] === lastShown) {
      roastDeck.unshift(roastDeck.pop());
    }
  }
  lastShown = roastDeck.pop();
  return lastShown;
}
let roastBusy = false;
let typer;

// Types the text out one letter at a time
function typeRoast(text) {
  clearInterval(typer);
  roastText.textContent = '';
  roastText.classList.add('typing');
  let i = 0;
  typer = setInterval(function () {
    i++;
    roastText.textContent = text.slice(0, i);
    if (i >= text.length) {
      clearInterval(typer);
      roastText.classList.remove('typing');
    }
  }, 35);
}

// Emoji embers that shoot up from the button
function roastEmbers() {
  const symbols = ['🔥', '💥', '✨'];
  for (let i = 0; i < 22; i++) {
    const s = document.createElement('span');
    s.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    s.className = 'sparkle';
    s.style.left = roastStage.offsetWidth / 2 + 'px';
    s.style.top = '30px';
    s.style.setProperty('--dx', (Math.random() * 500 - 250) + 'px');
    s.style.setProperty('--dy', (Math.random() * -220 - 20) + 'px');
    roastStage.appendChild(s);
    setTimeout(function () { s.remove(); }, 1000);
  }
}

function screenFlash() {
  const f = document.createElement('div');
  f.className = 'flash';
  document.body.appendChild(f);
  setTimeout(function () { f.remove(); }, 500);
}

roastBtn.addEventListener('click', function () {
  if (roastBusy) return;   // ignores clicks while it's mid-attack
  roastBusy = true;

  const line = nextRoast();   // a roast she hasn't seen yet this round

  roastBtn.classList.add('charging');

  // After the 0.6s charge-up, everything fires at once
  setTimeout(function () {
    roastBtn.classList.remove('charging');
    screenFlash();
    replay(shockwave, 'go');
    roastEmbers();

    roastCard.classList.remove('hidden');
    replay(roastCard, 'slam');
    replay(roastText, 'glitch');
    typeRoast(line);

    roastBusy = false;
  }, 600);
});
// ===== QUOTE CARDS: ENTRANCE + TILT =====
const quoteCards = document.querySelectorAll('.quote-card');

// Cards that enter together appear one after another, 150ms apart
const quoteObserver = new IntersectionObserver(function (entries) {
  let n = 0;
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      const card = entry.target;
      setTimeout(function () { card.classList.add('visible'); }, n * 150);
      quoteObserver.unobserve(card);   // only animate the entrance once
      n++;
    }
  });
}, { threshold: 0.2 });

quoteCards.forEach(function (card) {
  quoteObserver.observe(card);

  // Tilts toward the cursor, like a card you're holding
  card.addEventListener('mousemove', function (e) {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;    // -0.5 (left edge) to 0.5 (right edge)
    const y = (e.clientY - r.top) / r.height - 0.5;
    card.style.transform =
      'perspective(700px) rotateY(' + (x * 14) + 'deg) rotateX(' + (-y * 14) + 'deg) scale(1.03)';
  });

  card.addEventListener('mouseleave', function () {
    card.style.transform = '';
  });
});
// ===== THE TWO MENACES =====
const duoCards = document.querySelectorAll('.duo-card');

const duoObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.3 });

duoCards.forEach(function (card) {
  duoObserver.observe(card);

  // Clicking a card sends out a ripple and a burst in that character's theme
  card.addEventListener('click', function (e) {
    const r = card.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;

    const ring = document.createElement('div');
    ring.className = 'duo-ring';
    ring.style.left = x + 'px';
    ring.style.top = y + 'px';
    card.appendChild(ring);
    setTimeout(function () { ring.remove(); }, 800);

    const symbols = card.dataset.side === 'gojo'
      ? ['💙', '✨', '🔵', '♾️']
      : ['🐺', '🖤', '❤️', '🔴'];

    for (let i = 0; i < 16; i++) {
      const s = document.createElement('span');
      s.textContent = symbols[Math.floor(Math.random() * symbols.length)];
      s.className = 'sparkle';
      s.style.left = x + 'px';
      s.style.top = y + 'px';
      s.style.setProperty('--dx', (Math.random() * 260 - 130) + 'px');
      s.style.setProperty('--dy', (Math.random() * 260 - 130) + 'px');
      card.appendChild(s);
      setTimeout(function () { s.remove(); }, 1000);
    }
  });
});
// ===== CURSOR ORBS =====
// Only runs on devices with a real mouse, so phones skip it
if (window.matchMedia('(hover: hover)').matches) {
  const redOrb = document.createElement('div');
  const blueOrb = document.createElement('div');
  redOrb.className = 'cursor-orb red-cursor';
  blueOrb.className = 'cursor-orb blue-cursor';
  document.body.appendChild(redOrb);
  document.body.appendChild(blueOrb);

  let mouseX = 0, mouseY = 0;   // where the cursor really is
  let cx = 0, cy = 0;           // where the orbs are, chasing it
  let angle = 0;

  document.addEventListener('mousemove', function (e) {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  function moveOrbs() {
    // Each frame, close 15% of the distance to the cursor, giving a floaty lag
    cx += (mouseX - cx) * 0.15;
    cy += (mouseY - cy) * 0.15;
    angle += 0.06;
    const radius = 20;

    redOrb.style.transform =
      'translate(' + (cx + Math.cos(angle) * radius - 6) + 'px, ' + (cy + Math.sin(angle) * radius - 6) + 'px)';
    blueOrb.style.transform =
      'translate(' + (cx + Math.cos(angle + Math.PI) * radius - 6) + 'px, ' + (cy + Math.sin(angle + Math.PI) * radius - 6) + 'px)';

    requestAnimationFrame(moveOrbs);
  }
  moveOrbs();
}
// ===== EYES FOLLOW THE CURSOR =====
const eyes = document.querySelectorAll('.eye');

document.addEventListener('mousemove', function (e) {
  eyes.forEach(function (eye) {
    const pupil = eye.querySelector('.pupil');
    const r = eye.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    const dist = Math.hypot(dx, dy) || 1;
    const reach = Math.min(dist, 300) / 300;
    pupil.style.transform =
      'translate(' + (dx / dist * 10 * reach) + 'px, ' + (dy / dist * 10 * reach) + 'px)';
  });
});

// ===== PERSONNEL FILE =====
// Tapping a black bar reveals it (hover doesn't exist on phones)
document.querySelectorAll('.redact').forEach(function (el) {
  el.addEventListener('click', function () {
    el.classList.toggle('open');
  });
});

// Slams the stamp down when the file scrolls into view
const fileObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.4 });

fileObserver.observe(document.querySelector('.file'));
// ===== ROTATING TAGLINES =====
const taglineLines = [
  "a small website made with unreasonable effort",
  "the boss has reviewed this website. verdict: acceptable.",
  "no crows were harmed in the making of this site",
  "red approved. blue approved. purple pending.",
];

const taglineEl = document.querySelector('.tagline');
let taglineIndex = 0;

setInterval(function () {
  taglineEl.style.opacity = 0;                    // fade out
  setTimeout(function () {
    taglineIndex = (taglineIndex + 1) % taglineLines.length;
    taglineEl.textContent = taglineLines[taglineIndex];
    taglineEl.style.opacity = 1;                  // fade back in
  }, 600);
}, 4000);
// ===== ENVELOPES & LETTERS =====
const letters = {
  gojo: {
    from: "From Gojo",
    text: `TO MY FAVOURITE TROUBLEMAKER!! ♡

YOOOOO!! HAPPY BIRTHDAYYYYY!!

Guess who's getting older today? YOU!!

Wow. Another year of being absolutely adorable. Must be exhausting, huh? Almost as exhausting as being the strongest. Almost.

Anyway, I was going to get you a present, but then I realised... how do you compete with a birthday wish from the one and only Satoru Gojo?

Exactly. You can't. You're welcome. ♡

But seriously, I hope you're ready for an amazing year. You deserve all the happiness in the world, and I'm not just saying that because I'm incredibly charming and have excellent taste in people.

I hope you laugh until your stomach hurts, eat way too much cake, make ridiculous memories, and have the kind of days you'll look back on and smile about.

And hey, don't go doubting yourself, okay?

You're pretty amazing. Even if you occasionally make questionable decisions. I mean, nobody's perfect. Certainly not me. (Okay, maybe a little.)

I wish I could see your face right now. Bet you're smiling. Or blushing. Actually, let's go with both. Heh.

Oh, and one more thing!

Don't go forgetting about me just because it's your special day. Getting a birthday wish from the strongest is a once-in-a-lifetime privilege, after all.

So go enjoy yourself, birthday girl! Get spoiled, have fun, and keep being that ridiculously wonderful person you are.

Happy birthday, beautiful!

P.S. If you ever need someone to make your day better, you know who to call.

P.P.S. Yes, I'm accepting birthday hugs. From you, I'll even consider making an exception and sharing my sweets.

With love (and an unreasonable amount of confidence),

Satoru Gojo ♡`
  },
  sylus: {
    from: "From Sylus",
    text: `To my favourite kitten,

Well, well. Look who's celebrating another birthday.

Happy birthday, kitten.

Another year older, and somehow you've managed to become even more interesting. Tell me, is it your birthday wish to keep stealing everyone's attention, or is that simply something you do without trying?

I considered sending you something extravagant. A little luxury, perhaps something rare enough to match your taste. But then I thought... would that really be enough to impress you?

You're a rather difficult kitten to spoil, you know.

Still, I suppose I can make an exception today.

I hope this new chapter brings you everything you've been secretly wishing for. More laughter, more adventures, and plenty of opportunities to show the world just how remarkable you are.

Don't let anyone dull that sparkle of yours. Keep that mischievous little spirit alive. And whatever you do, don't go thinking you need to become someone else to deserve wonderful things.

Though I must admit, you do have a talent for keeping me entertained. Consider that a compliment. I don't hand those out so freely.

Now, enough of the serious talk. It's your birthday, after all. Go on, enjoy yourself. Eat something delicious, accept your presents, and make sure you're thoroughly spoiled.

And if anyone asks whether you've received a birthday wish from someone particularly charming, you have my permission to brag.

After all, not everyone gets a letter from me.

Happy birthday, kitten.

Try not to miss me too much. Though I wouldn't blame you if you did.

Yours,

Sylus ♡`
  },
  me: {
    from: "From me",
    text: `HAPPY BIRTHDAY ZOOOO!!!!
    
    Hiiii lol this letter is like the last thing i am doing on this website. I have been working on this website for around a week before your birthday.
    I have spent 2am nights on this thing for 7days straight i really hope you liked this surprise(ig i did foreshadow it a little lol)
    But enough of that, its your birthdayyyy yayyyyy. ik you probably aint in the mood to celebrate cuz of clat and all the other shit going on in your life,
    and i aint gonna say that its wronge for you to feel that way, i honestly cant tell that ik how you feel after not performing as well as you hoped in clat
    but i can say this.. ik how it feels to study and write a test but you dont get the marks you were hoping for and everyone around you tells you to your face "you dont study."
    it can feel like it was all for nothing and you might start doubting... ik you wanted to shove the results in bala maams and priya maams faces and maybe even more people.
    and now you cant... you still have slat tho and you said you dont want to get your hopes up becuz you're scared of dissapointment and thats fair anol..
    but yk theres this magic that even the universe obeys? delusional optimissim and unwavering self belief... i am not asking you to get your hopes up... i am asking you to tell yourself 
    you will crack slat, whats the worst that can happen? you dont crack it? that seems to already be the belief you are running on rn so no harm no foul in being a little delulu right?
    if you fall down you dont stay down you get up and move towards your goal and if that seems to far you try to take the next step and then the next and then another one after that and so on you get what i mean.
    And hey if you wanna talk about it or anything else going on in your life you are always welcomed to come to me, and yea yea ikik you feel weird about talking about that stuff with a guy but idc lol
    if theres anything i can do to make it feel less weird TELL ME... its the least i can do for you.. expecially after all the bs you have had to deal with cuz of me lol(sorryyy)
    
    Enough of that, its your birthdayyy enjoy it mannn dont let life get you in a slump and enjoy the chocolates i am gonna get you hehehe and send me pics of the stuff you put thos gojo stickers that you are gonna get from me :)
    
    mf i hope you really have fun today and ik for a fact that you gonna be rich and financially free by 40 lol. how do ik that? ik you gonna achive thos cuz... ik you. you are one of the smartest most strongest people ik(i aint talking about physical strength chicken legs)
    and if you ever lose a little confidence in yourself you are always welcome to borrow the confidence that i have on you
    
    alr alr happy birthdayy hope you get lots of sweets and peace today!
    
    smell ya later
    Fazil
    P.S: ignore the spelling mistakes ._.`
  }
};

const letterOverlay = document.getElementById('letter-overlay');
const letterBox = document.getElementById('letter');
const letterFrom = document.getElementById('letter-from');
const letterText = document.getElementById('letter-text');
let letterTyper;
let currentLetter = '';

// Types the letter out letter by letter
function typeLetter(text) {
  clearInterval(letterTyper);
  currentLetter = text;
  letterText.textContent = '';
  letterText.classList.add('typing');
  let i = 0;
  letterTyper = setInterval(function () {
    i++;
    letterText.textContent = text.slice(0, i);
    if (i >= text.length) {
      clearInterval(letterTyper);
      letterText.classList.remove('typing');
    }
  }, 28);
}

// Tapping the text skips straight to the end
letterText.addEventListener('click', function () {
  clearInterval(letterTyper);
  letterText.textContent = currentLetter;
  letterText.classList.remove('typing');
});

// Themed emoji burst from the seal
function envelopeBurst(env, key) {
  const sets = {
    gojo:  ['💙', '✨', '♾️', '🔵'],
    sylus: ['🐺', '🖤', '❤️', '🔴'],
    me:    ['💜', '✨', '😭', '🎂']
  };
  const symbols = sets[key];

  for (let i = 0; i < 18; i++) {
    const s = document.createElement('span');
    s.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    s.className = 'sparkle';
    s.style.left = '50%';
    s.style.top = '55%';
    s.style.setProperty('--dx', (Math.random() * 360 - 180) + 'px');
    s.style.setProperty('--dy', (Math.random() * -260 - 20) + 'px');
    env.appendChild(s);
    setTimeout(function () { s.remove(); }, 1000);
  }
}

document.querySelectorAll('.envelope').forEach(function (env) {
  env.addEventListener('click', function () {
    if (env.classList.contains('busy')) return;   // ignores taps while it's opening
    const key = env.dataset.letter;
    env.classList.add('busy');
    env.classList.add('open');                    // starts the whole animation chain

    setTimeout(function () { envelopeBurst(env, key); }, 350);

    // Waits for the seal, flap, and letter to finish before the letter unfolds
    setTimeout(function () {
      letterBox.className = key + '-env';
      letterFrom.textContent = letters[key].from;
      letterOverlay.classList.remove('hidden');
      document.body.classList.add('locked');
      typeLetter(letters[key].text);
      env.classList.remove('busy');
    }, 1800);
  });
});

// Envelopes drop in when she scrolls to them
const envObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      envObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.4 });

document.querySelectorAll('.envelope').forEach(function (env) {
  envObserver.observe(env);
});

function closeLetter() {
  clearInterval(letterTyper);
  letterOverlay.classList.add('hidden');
  document.body.classList.remove('locked');
}

document.getElementById('letter-close').addEventListener('click', closeLetter);

// Clicking the dark area outside the letter closes it too
letterOverlay.addEventListener('click', function (e) {
  if (e.target === letterOverlay) closeLetter();
});

document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') closeLetter();
});
// ===== CLICK THE MOON: A FLOCK TAKES OFF FROM IT =====
const moonEl = document.querySelector('.moon');
const heroEl = document.getElementById('hero');

moonEl.addEventListener('click', function () {
  // Works out where the moon's center is, relative to the hero
  const h = heroEl.getBoundingClientRect();
  const m = moonEl.getBoundingClientRect();
  const x = m.left - h.left + m.width / 2;
  const y = m.top - h.top + m.height / 2;

  // Restarts the flare animation on every click
  moonEl.classList.remove('flare');
  void moonEl.offsetWidth;
  moonEl.classList.add('flare');

  // 14 crows, launched one after another, 90ms apart
  for (let i = 0; i < 14; i++) {
    setTimeout(function () {
      const crow = document.createElement('div');
      crow.className = 'moon-crow';
      crow.innerHTML = '<svg viewBox="0 0 60 30"><path d="M0 18 Q14 0 30 18 Q46 0 60 18 Q46 14 30 30 Q14 14 0 18Z"/></svg>';

      const size = 26 + Math.random() * 34;
      crow.style.width = size + 'px';
      crow.style.left = (x - size / 2 + (Math.random() * 80 - 40)) + 'px';
      crow.style.top = (y - size / 4 + (Math.random() * 80 - 40)) + 'px';

      // Each crow flies off in its own direction, mostly upward
      crow.style.setProperty('--dx', (Math.random() * 700 - 350) + 'px');
      crow.style.setProperty('--dy', (-(Math.random() * 450 + 150)) + 'px');
      crow.style.setProperty('--t', (2.2 + Math.random() * 1.5) + 's');

      heroEl.appendChild(crow);
      setTimeout(function () { crow.remove(); }, 4000);
    }, i * 90);
  }
});
// ===== "I FEEL GUILTY" BUTTON =====
const guiltZone = document.getElementById('guilt-zone');
const guiltBtn = document.getElementById('guilt-btn');
const guiltCount = document.getElementById('guilt-count');
const giftSection = document.getElementById('gift');
let guiltClicks = 0;

const deniedLines = [
  "guilt denied",
  "sorry rejected",
  "no refunds",
  "you owe nothing",
  "request declined",
  "nice try",
  "still a gift",
  "objection overruled",
  "guilt not accepted",
  "accept the chocolate"
];

guiltBtn.addEventListener('click', function () {
  guiltClicks++;

  // Slams a stamp somewhere near the middle of the screen
  const stamp = document.createElement('div');
  stamp.className = 'denied';
  stamp.textContent = deniedLines[Math.floor(Math.random() * deniedLines.length)];
  stamp.style.left = (35 + Math.random() * 30) + '%';
  stamp.style.top = (30 + Math.random() * 40) + '%';
  stamp.style.setProperty('--rot', (Math.random() * 24 - 12) + 'deg');
  document.body.appendChild(stamp);
  setTimeout(function () { stamp.remove(); }, 1800);

  // The thud (restarts the animation on every click)
  giftSection.classList.remove('thud');
  void giftSection.offsetWidth;
  giftSection.classList.add('thud');

  // The running count, with a few milestones
  if (guiltClicks >= 10) {
    guiltCount.textContent = "ok. the guilt has been officially revoked. enjoy your chocolate. 🍫";
    if (guiltClicks === 10) giftConfetti();   // reuses the confetti from the gift
  } else if (guiltClicks >= 5) {
    guiltCount.textContent = "guilt denied: " + guiltClicks + " times (it's losing)";
  } else {
    guiltCount.textContent = "guilt denied: " + guiltClicks + (guiltClicks === 1 ? " time" : " times");
  }
});
// ===== THUMBNAIL STRIP =====
const thumbsBox = document.getElementById('thumbs');

// Builds one thumbnail per slide, using the same photo
slides.forEach(function (slide, index) {
  const t = document.createElement('img');
  t.src = slide.querySelector('img').getAttribute('src');
  t.alt = '';
  t.className = 'thumb';
  t.addEventListener('click', function () {
    if (index === slideIndex) return;
    const direction = index > slideIndex ? 'from-right' : 'from-left';
    slideIndex = index;
    showSlide(index, direction);
  });
  thumbsBox.appendChild(t);
});

// Highlights the active thumbnail and slides the strip to center it
function updateThumbs(n) {
  const box = document.getElementById('thumbs');
  const all = document.querySelectorAll('.thumb');
  all.forEach(function (t, i) {
    t.classList.toggle('active', i === n);
  });
  const active = all[n];
  if (active) {
    box.scrollTo({
      left: active.offsetLeft - box.clientWidth / 2 + active.clientWidth / 2,
      behavior: 'smooth'
    });
  }
}

updateThumbs(slideIndex);
// ===== MOVING BACKGROUND MOOD =====
const moodStops = [
  [225, 6, 0],     // top of the page: Sylus red
  [155, 77, 255],  // middle: Hollow Purple
  [77, 166, 255]   // bottom: Gojo blue
];

function updateMood() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const p = max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0;

  // 0 to 1 blends red into purple, 1 to 2 blends purple into blue
  const seg = p * 2;
  const i = Math.min(Math.floor(seg), 1);
  const t = seg - i;
  const a = moodStops[i];
  const b = moodStops[i + 1];

  const rgb = a.map(function (v, k) {
    return Math.round(v + (b[k] - v) * t);
  });
  document.documentElement.style.setProperty('--mood-rgb', rgb.join(', '));
}

// Waits for the next frame, so it doesn't run hundreds of times a second
let moodTick = false;
window.addEventListener('scroll', function () {
  if (moodTick) return;
  moodTick = true;
  requestAnimationFrame(function () {
    updateMood();
    moodTick = false;
  });
});
window.addEventListener('resize', updateMood);
updateMood();
btoa("5456")
