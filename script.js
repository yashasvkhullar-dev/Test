(() => {
  const q = s => document.querySelector(s);
  const qa = s => [...document.querySelectorAll(s)];

  // Loader
  const loader = q('#loader');
  const percent = q('#loaderPercent');
  let p = 0;
  const timer = setInterval(() => {
    p += Math.ceil((100 - p) * .18);
    if (p > 99) p = 100;
    percent.textContent = p + '%';
    if (p >= 100) {
      clearInterval(timer);
      setTimeout(() => {
        loader.classList.add('loaded');
        document.body.classList.add('ready');
        qa('.hero .reveal').forEach((el, i) => setTimeout(() => el.classList.add('in'), 180 + i * 120));
      }, 250);
    }
  }, 75);

  // Menu
  const menuBtn = q('#menuBtn');
  const menu = q('#menuOverlay');
  const toggleMenu = force => {
    const open = typeof force === 'boolean' ? force : !menu.classList.contains('open');
    menu.classList.toggle('open', open);
    menuBtn.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-hidden', String(!open));
    menuBtn.querySelector('span').textContent = open ? 'CLOSE' : 'MENU';
  };
  menuBtn.addEventListener('click', () => toggleMenu());
  qa('.menu-link').forEach(a => a.addEventListener('click', () => toggleMenu(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') toggleMenu(false); });

  // Reveal observer
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('in');
    });
  }, {threshold:.12, rootMargin:'0px 0px -6% 0px'});
  qa('.reveal, .reveal-card').forEach(el => observer.observe(el));

  // Hero shrink + blur on scroll (Vestris-inspired interaction pattern)
  const hero = q('#hero');
  const shell = q('#heroShell');
  const topbar = q('#topbar');
  const updateScroll = () => {
    const y = window.scrollY;
    const h = hero.offsetHeight - window.innerHeight;
    const prog = Math.max(0, Math.min(1, y / Math.max(h, 1)));
    const scale = 1 - prog * .065;
    const radius = prog * 26;
    const blur = prog * 7;
    shell.style.transform = `scale(${scale})`;
    shell.style.borderRadius = `${radius}px`;
    shell.style.filter = `blur(${blur}px)`;
    topbar.classList.toggle('scrolled', y > 50);
  };
  window.addEventListener('scroll', updateScroll, {passive:true});
  updateScroll();

  // Mouse effects
  const dot = q('#cursorDot'), ring = q('#cursorRing');
  let mx = -100, my = -100, rx = -100, ry = -100;
  document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; dot.style.left=mx+'px'; dot.style.top=my+'px'; });
  const cursorLoop = () => { rx += (mx-rx)*.13; ry += (my-ry)*.13; ring.style.left=rx+'px'; ring.style.top=ry+'px'; requestAnimationFrame(cursorLoop); };
  cursorLoop();
  qa('a,button,.stack-card,.outcome-row').forEach(el => {
    el.addEventListener('mouseenter', () => ring.classList.add('hover'));
    el.addEventListener('mouseleave', () => ring.classList.remove('hover'));
  });

  // Small magnetic effect
  qa('.magnetic').forEach(el => {
    el.addEventListener('mousemove', e => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width/2) * .12;
      const y = (e.clientY - r.top - r.height/2) * .18;
      el.style.transform = `translate(${x}px,${y}px)`;
    });
    el.addEventListener('mouseleave', () => { el.style.transform=''; });
  });

  // Cycling leakage word
  const swap = q('.swap-word');
  if (swap) {
    const words = swap.dataset.words.split(','); let idx = 0;
    setInterval(() => {
      idx = (idx + 1) % words.length;
      swap.animate([{opacity:1, transform:'translateY(0)'},{opacity:0, transform:'translateY(-12px)'},{opacity:0, transform:'translateY(12px)'},{opacity:1, transform:'translateY(0)'}],{duration:540,easing:'ease'});
      setTimeout(() => swap.textContent = words[idx], 270);
    }, 1800);
  }

  // Parallax for decorative elements
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    const orb = q('.contact-orb');
    if (orb) orb.style.marginTop = `${(y - orb.parentElement.offsetTop) * .03}px`;
    qa('.orbit-node').forEach((n,i) => n.style.transform = `translateY(${Math.sin(y/250+i)*8}px)`);
  }, {passive:true});
})();
