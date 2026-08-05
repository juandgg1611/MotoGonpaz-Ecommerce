/* ========= MotoGonpaz shared script =========
   Auto-initializes: loader, nav scroll/burger, ripple,
   reveal-on-scroll, particles, counters, marquee, testimonials,
   bubble FX, page-aware active link highlight.
============================================= */
(function(){
  'use strict';

  // ---------- LOADER ----------
  const loader = document.getElementById('loader');
  if(loader){
    // skip-replay on same-session nav so subpages feel snappy
    const seen = sessionStorage.getItem('mg_loaded');
    if(seen){
      loader.style.transition='none';
      loader.classList.add('hidden');
    } else {
      const pct = document.getElementById('load-pct');
      let n = 0;
      const ti = setInterval(()=>{
        n = Math.min(100, n + Math.random()*14 + 6);
        if(pct) pct.textContent = 'CARGANDO ' + String(Math.floor(n)).padStart(2,'0') + '%';
        if(n>=100){
          clearInterval(ti);
          setTimeout(()=>{
            loader.classList.add('hidden');
            sessionStorage.setItem('mg_loaded','1');
          },220);
        }
      },120);
    }
  }

  // ---------- NAV scroll state ----------
  const nav = document.getElementById('nav');
  const onScroll = ()=>{
    if(!nav) return;
    nav.classList.toggle('scrolled', window.scrollY > 24);
  };
  window.addEventListener('scroll', onScroll, {passive:true});
  onScroll();

  // ---------- Burger / mobile menu ----------
  const burger = document.querySelector('.burger');
  const mobile = document.getElementById('mobile-menu');
  if(burger && mobile){
    burger.addEventListener('click', ()=>{
      const open = mobile.classList.toggle('open');
      burger.classList.toggle('open', open);
      document.body.style.overflow = open ? 'hidden' : '';
    });
    mobile.querySelectorAll('a').forEach(a => a.addEventListener('click', ()=>{
      mobile.classList.remove('open');
      burger.classList.remove('open');
      document.body.style.overflow='';
    }));
  }

  // ---------- Active link by current path ----------
  const here = (location.pathname.split('/').pop() || 'MotoGonpaz.html').toLowerCase();
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(a=>{
    const href = (a.getAttribute('href') || '').toLowerCase();
    if(href === here || (here === '' && href.includes('motogonpaz'))) a.classList.add('active');
  });

  // ---------- Ripple on buttons ----------
  document.querySelectorAll('.btn').forEach(btn=>{
    btn.addEventListener('click', e=>{
      const r = btn.getBoundingClientRect();
      const d = Math.max(r.width, r.height);
      const x = e.clientX - r.left - d/2;
      const y = e.clientY - r.top - d/2;
      const s = document.createElement('span');
      s.className = 'ripple';
      s.style.width = s.style.height = d + 'px';
      s.style.left = x + 'px';
      s.style.top = y + 'px';
      btn.appendChild(s);
      setTimeout(()=>s.remove(), 650);
    });
  });

  // ---------- Reveal on scroll ----------
  const io = new IntersectionObserver(entries=>{
    entries.forEach(en=>{
      if(en.isIntersecting){
        en.target.classList.add('in');
        // counters
        en.target.querySelectorAll('[data-count]').forEach(el=>{
          if(el.dataset.done) return;
          el.dataset.done = '1';
          const end = parseInt(el.dataset.count, 10) || 0;
          const suffix = el.dataset.suffix || '';
          const dur = 1400;
          const t0 = performance.now();
          const step = (t)=>{
            const k = Math.min(1, (t - t0)/dur);
            const e = 1 - Math.pow(1-k, 3);
            el.textContent = Math.round(end*e).toLocaleString('es') + suffix;
            if(k<1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        });
        io.unobserve(en.target);
      }
    });
  }, {threshold:0.16, rootMargin:'0px 0px -40px 0px'});
  document.querySelectorAll('.reveal, .reveal-stagger').forEach(el => io.observe(el));

  // ---------- Hero particles ----------
  const particles = document.querySelector('.particles');
  if(particles){
    const palette = particles.dataset.palette === 'ice' ? 'ice' : 'red';
    const N = 26;
    for(let i=0;i<N;i++){
      const p = document.createElement('span');
      p.className = 'particle' + (Math.random() < .25 ? ' ' + palette : '');
      const left = Math.random()*100;
      const dur = 9 + Math.random()*12;
      const delay = Math.random()*-12;
      const mx = (Math.random()*120 - 60) + 'px';
      p.style.left = left + '%';
      p.style.bottom = '-10px';
      p.style.animationDuration = dur + 's';
      p.style.animationDelay = delay + 's';
      p.style.setProperty('--mx', mx);
      const s = 1 + Math.random()*2.5;
      p.style.width = p.style.height = s + 'px';
      particles.appendChild(p);
    }
  }

  // ---------- Bubbles (bebidas) ----------
  document.querySelectorAll('.bubbles').forEach(container=>{
    const N = parseInt(container.dataset.count || '22', 10);
    for(let i=0;i<N;i++){
      const b = document.createElement('span');
      b.className = 'bubble';
      const size = 6 + Math.random()*22;
      b.style.width = b.style.height = size + 'px';
      b.style.left = (Math.random()*100) + '%';
      b.style.bottom = '-30px';
      b.style.animationDuration = (10 + Math.random()*14) + 's';
      b.style.animationDelay = (Math.random()*-16) + 's';
      b.style.opacity = (.3 + Math.random()*.5).toFixed(2);
      container.appendChild(b);
    }
  });

  // ---------- Testimonials slider ----------
  const dots = document.querySelectorAll('.tdots button');
  const ttrack = document.querySelector('.ttrack');
  if(dots.length && ttrack){
    let idx = 0;
    const set = i => {
      idx = i;
      dots.forEach((d,k)=>d.classList.toggle('on', k===i));
      ttrack.className = 'ttrack' + (i>0 ? ' show-' + i : '');
    };
    dots.forEach((d,i)=>d.addEventListener('click', ()=>set(i)));
    setInterval(()=>set((idx+1) % dots.length), 6000);
  }

  // ---------- Filter chips (productos/bebidas) ----------
  document.querySelectorAll('[data-filter-group]').forEach(group=>{
    const chips = group.querySelectorAll('.chip');
    const targetSel = group.dataset.target;
    const target = document.querySelector(targetSel);
    if(!target) return;
    const count = document.querySelector(group.dataset.countSel || '');
    const apply = (key)=>{
      let visible = 0;
      target.querySelectorAll('[data-tags]').forEach(it=>{
        const tags = (it.dataset.tags || '').split(',');
        const show = key === 'all' || tags.includes(key);
        it.style.display = show ? '' : 'none';
        if(show) visible++;
      });
      if(count) count.textContent = visible + ' ' + (count.dataset.label || 'items');
    };
    chips.forEach(c => c.addEventListener('click', ()=>{
      chips.forEach(x=>x.classList.remove('on'));
      c.classList.add('on');
      apply(c.dataset.key);
    }));
    apply('all');
  });

  // ---------- Search input ----------
  document.querySelectorAll('[data-search]').forEach(input=>{
    const target = document.querySelector(input.dataset.search);
    if(!target) return;
    input.addEventListener('input', ()=>{
      const q = input.value.toLowerCase().trim();
      target.querySelectorAll('[data-name]').forEach(it=>{
        const name = (it.dataset.name || '').toLowerCase();
        it.style.display = !q || name.includes(q) ? '' : 'none';
      });
    });
  });

})();
