/* ===========================
   QuizMaster Arena — script.js
   Interactions: nav, typing, reveal, carousel, contact, confetti
   =========================== */

document.addEventListener('DOMContentLoaded', () => {
  // year
  document.getElementById('year')?.textContent = new Date().getFullYear();

  // NAV hamburger (mobile)
  const ham = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  ham?.addEventListener('click', () => navLinks.classList.toggle('open'));

  // NAV shrink on scroll
  const nav = document.getElementById('mainNav');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 30) nav.classList.add('scrolled'); else nav.classList.remove('scrolled');
  });

  // Typing effect (hero)
  const typed = document.querySelector('.typed');
  const phrases = ['Play Smart.', 'Win Big.', 'Level Up Today.'];
  let pi = 0, ci = 0, forward = true;
  function typeLoop() {
    const text = phrases[pi];
    if (forward) {
      ci++; typed.textContent = text.slice(0, ci);
      if (ci === text.length) { forward = false; setTimeout(typeLoop, 900); return; }
    } else {
      ci--; typed.textContent = text.slice(0, ci);
      if (ci === 0) { forward = true; pi = (pi + 1) % phrases.length; }
    }
    setTimeout(typeLoop, 70);
  }
  typeLoop();

  // small players count animation
  const playersEl = document.getElementById('playersCount');
  if (playersEl) {
    let target = 1024, display = 820;
    (function inc() {
      if (display < target) {
        display += Math.ceil((target - display) / 8);
        playersEl.textContent = display.toLocaleString();
        requestAnimationFrame(inc);
      }
    })();
  }

  // Reveal on scroll using IntersectionObserver
  const reveals = document.querySelectorAll('.reveal, .podium-item, .quiz-card, .event-card, .mini-quiz, .card-quiz');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('active'); obs.unobserve(e.target); } });
  }, {threshold: 0.15});
  reveals.forEach(r => obs.observe(r));

  // Events auto-scroll (smooth)
  const eventsTrack = document.getElementById('eventsTrack');
  if (eventsTrack) {
    let pos = 0;
    const step = 260;
    setInterval(() => {
      pos += step;
      if (pos > eventsTrack.scrollWidth - eventsTrack.clientWidth) pos = 0;
      eventsTrack.scrollTo({left: pos, behavior: 'smooth'});
    }, 3000);
  }

  // Leader list fill
  const leaderList = document.getElementById('leaderList');
  if (leaderList) {
    const sample = [
      {name:'Maya', score:1180},{name:'Arun', score:1120},{name:'Vikram', score:1085},
      {name:'Simran', score:1020},{name:'Deepa', score:980},{name:'Kumar', score:950}
    ];
    sample.forEach((p, i) => {
      const row = document.createElement('div');
      row.className = 'leader-row';
      row.innerHTML = `<div>${i+4}. ${p.name}</div><div>${p.score}</div>`;
      leaderList.appendChild(row);
    });
  }

  // Mini quiz sample interactions
  document.querySelectorAll('.mini.opt').forEach(btn => {
    btn.addEventListener('click', (e) => {
      if (btn.classList.contains('correct')) {
        createConfetti(e.clientX, e.clientY);
        btn.style.background = '#d4fbe6';
        setTimeout(()=> alert('Correct! Oxygen'), 120);
      } else {
        btn.style.opacity = '0.6';
        setTimeout(()=> alert('Wrong — try again'), 120);
      }
    });
  });

  // Contact form
  const form = document.getElementById('contactForm');
  form?.addEventListener('submit', (ev) => {
    ev.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const msg = document.getElementById('message').value.trim();
    if (!name || !email || !msg) { alert('Please fill all fields'); return; }
    // email simple check
    if (!/^[^ ]+@[^ ]+\.[a-z]{2,3}$/i.test(email)) { alert('Enter valid email'); return; }
    // success UI
    showToast('Message sent — we will contact you soon!');
    form.reset();
  });

  // Start button confetti
  document.getElementById('startBtn')?.addEventListener('click', (e) => { createConfetti(e.clientX, e.clientY); });

  // Back to top
  const backTop = document.querySelector('.back-top');
  backTop?.addEventListener('click', ()=> window.scrollTo({top:0, behavior:'smooth'}));

  // tiny confetti (dots)
  function createConfetti(x,y){
    for(let i=0;i<18;i++){
      const d = document.createElement('div');
      d.className='conf-dot';
      document.body.appendChild(d);
      d.style.left = (x + (Math.random()-0.5)*160) + 'px';
      d.style.top = (y + (Math.random()-0.5)*60) + 'px';
      d.style.background = [getComputedStyle(document.documentElement).getPropertyValue('--accent3').trim() || '#FF6584', getComputedStyle(document.documentElement).getPropertyValue('--accent1').trim() || '#6C63FF', getComputedStyle(document.documentElement).getPropertyValue('--accent2').trim() || '#00C9A7'][Math.floor(Math.random()*3)];
      d.animate([{opacity:1, transform:'translateY(0) scale(1)'},{opacity:0, transform:`translateY(${120 + Math.random()*60}px) rotate(${Math.random()*360}deg) scale(.6)`}], {duration:900 + Math.random()*700, easing:'cubic-bezier(.2,.8,.2,1)'});
      setTimeout(()=> d.remove(), 1600);
    }
  }

  // Toast
  function showToast(msg){
    const t = document.createElement('div');
    t.className = 'toast';
    t.textContent = msg;
    document.body.appendChild(t);
    requestAnimationFrame(()=> t.classList.add('show'));
    setTimeout(()=> { t.classList.remove('show'); setTimeout(()=> t.remove(), 400); }, 3000);
  }

});
