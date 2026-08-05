class SiteHeader extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
<!-- ============ LOADER ============ -->
<div id="loader" role="status" aria-label="Cargando">
  <img class="logo-mark" src="LOGO2.png" width="56" height="56" alt="MotoGonpaz" style="border-radius:50%;object-fit:cover;" aria-hidden="true"/>
  <div class="brand">moto<span>gonpaz</span></div>
  <div class="bar-track"><div class="bar-fill"></div></div>
  <div class="load-pct" id="load-pct">CARGANDO 00%</div>
</div>

<!-- ============ NAV ============ -->
<header class="nav" id="nav" role="banner">
  <a href="index.html" class="brand-lockup" aria-label="MotoGonpaz Inicio">
    <img src="LOGO2.png" width="48" height="48" alt="" aria-hidden="true" style="border-radius:50%;object-fit:cover;"/>
    <span class="wordmark">moto<span class="ac">gonpaz</span></span>
  </a>

  <nav aria-label="Principal">
    <ul class="nav-links">
      <li><a href="index.html">Home</a></li>
      <li><a href="productos.html">Productos</a></li>
      <li><a href="bebidas.html">Bebidas</a></li>
      <li><a href="contacto.html">Contacto</a></li>
    </ul>
  </nav>

  <div class="nav-cta">
    <a class="btn btn-red btn-sm" href="contacto.html">Cotizar Ahora
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
    </a>
    <button class="burger" id="burger" aria-label="Menú" aria-expanded="false"><span></span><span></span><span></span></button>
  </div>
</header>

<div class="mobile-menu" id="mobile-menu" aria-hidden="true">
  <a href="index.html">Home</a>
  <a href="productos.html">Productos</a>
  <a href="bebidas.html">Bebidas</a>
  <a href="contacto.html">Contacto</a>
  <a href="contacto.html" style="color:var(--red)">Cotizar Ahora →</a>
</div>
    `;

    // Inject cart.js if not already loaded
    if (!document.getElementById('cart-js')) {
      const s = document.createElement('script');
      s.id  = 'cart-js';
      s.src = 'cart.js';
      document.head.appendChild(s);
    }

    // Fetch BCV rate once globally
    if (!window._bcvFetched) {
      window._bcvFetched = true;
      fetch('https://ve.dolarapi.com/v1/dolares/oficial')
        .then(r => r.json())
        .then(data => {
          if (data && data.promedio && window.CartSetBCV) {
            window.CartSetBCV(data.promedio);
          }
          // Also expose for page-level scripts
          window._bcvRate = data.promedio;
          document.dispatchEvent(new CustomEvent('bcv-ready', { detail: data.promedio }));
        })
        .catch(() => {});
    }

    // Initialize JS logic for header
    this.initLoader();
    this.initNav();
    this.initBurger();
    this.initActiveLinks();
  }

  initLoader() {
    const loader = this.querySelector('#loader');
    const pct = this.querySelector('#load-pct');
    if (!loader) return;

    if (sessionStorage.getItem('loaderSeen')) {
      loader.style.display = 'none';
      return;
    }

    let p = 0;
    const id = setInterval(() => {
      p = Math.min(100, p + Math.random() * 22);
      if (pct) pct.textContent = 'CARGANDO ' + String(Math.floor(p)).padStart(2, '0') + '%';
      if (p >= 100) clearInterval(id);
    }, 50);

    window.addEventListener('load', () => {
      setTimeout(() => {
        loader.classList.add('hidden');
        sessionStorage.setItem('loaderSeen', 'true');
      }, 800);
    });
    // fallback
    setTimeout(() => {
      loader.classList.add('hidden');
      sessionStorage.setItem('loaderSeen', 'true');
    }, 1500);
  }

  initNav() {
    const nav = this.querySelector('#nav');
    if (!nav) return;
    function onScroll() {
      const y = window.scrollY;
      nav.classList.toggle('scrolled', y > 80);
      const par = document.querySelector('[data-parallax]');
      if (par && y < window.innerHeight) { 
        const speed = parseFloat(par.getAttribute('data-parallax')) || 0.18;
        par.style.transform = `translateY(${y * speed}px)`; 
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  initBurger() {
    const b = this.querySelector('#burger');
    const m = this.querySelector('#mobile-menu');
    if (!b || !m) return;
    b.addEventListener('click', () => {
      const open = !b.classList.contains('open');
      b.classList.toggle('open', open);
      m.classList.toggle('open', open);
      b.setAttribute('aria-expanded', open);
      m.setAttribute('aria-hidden', !open);
    });
    m.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      b.classList.remove('open');
      m.classList.remove('open');
    }));
  }

  initActiveLinks() {
    const here = location.pathname.split('/').pop().toLowerCase() || 'index.html';
    this.querySelectorAll('.nav-links a, .mobile-menu a').forEach(a => {
      const href = (a.getAttribute('href') || '').toLowerCase();
      if (href === here) a.classList.add('active');
    });
  }
}

class SiteFooter extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
<!-- ============ FOOTER ============ -->
<footer class="footer" role="contentinfo">
  <div class="footer-grid">
    <div>
      <a href="index.html" class="brand-lockup">
        <img src="LOGO2.png" width="32" height="32" alt="" aria-hidden="true" style="border-radius:50%;object-fit:cover;"/>
        <div class="stack" style="display:flex;align-items:center;gap:12px">
          <span class="wordmark">moto<span class="ac">gonpaz</span></span>
        </div>
      </a>
      <p class="desc">Tu proveedor de confianza de repuestos para moto en Venezuela. Originales, alternativos y asesoría técnica directa.</p>
      <div class="socials">
        <a href="#" aria-label="Instagram"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="2"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg></a>
        <a href="#" aria-label="Facebook"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M14 22V12h3l1-4h-4V6c0-1 .5-2 2-2h2V0h-3c-3 0-5 2-5 5v3H7v4h3v10h4z" fill="currentColor"/></svg></a>
        <a href="#" aria-label="WhatsApp"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.5 2 2 6.5 2 12c0 1.8.5 3.5 1.3 5L2 22l5.2-1.3c1.4.8 3.1 1.3 4.8 1.3 5.5 0 10-4.5 10-10S17.5 2 12 2z"/></svg></a>
        <a href="#" aria-label="TikTok"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M16 2v3c0 2 1.5 4 4 4v3c-1.6 0-3-.4-4-1v7a6 6 0 1 1-6-6v3a3 3 0 1 0 3 3V2h3z"/></svg></a>
      </div>
    </div>
    <div>
      <h5>Empresa</h5>
      <ul>
        <li><a href="nosotros.html">Sobre nosotros</a></li>
        <li><a href="resenas.html">Reseñas</a></li>
        <li><a href="contacto.html">Sucursales</a></li>
        <li><a href="#">Trabaja con nosotros</a></li>
        <li><a href="#">Política de garantía</a></li>
      </ul>
    </div>
    <div>
      <h5>Productos</h5>
      <ul>
        <li><a href="categorias.html#motor">Motor</a></li>
        <li><a href="categorias.html#frenos">Frenos</a></li>
        <li><a href="categorias.html#suspension">Suspensión</a></li>
        <li><a href="categorias.html#electrico">Eléctrico</a></li>
        <li><a href="categorias.html#transmision">Transmisión</a></li>
      </ul>
    </div>
    <div>
      <h5>Contacto</h5>
      <ul>
        <li><a href="#">+58 412 555 0144</a></li>
        <li><a href="#">+58 212 555 0144</a></li>
        <li><a href="mailto:ventas@ferreterianuevagonpaz.com">ventas@ferreterianuevagonpaz.com</a></li>
        <li><a href="#">Barrio la Victoria, Maracaibo</a></li>
        <li><a href="#">Lun–Sáb · 8:00 – 18:00</a></li>
      </ul>
    </div>
  </div>
  <div class="copy">
    <span>© 2026 MotoGonpaz C.A. — RIF J-12345678-9</span>
    <span>Hecho en Maracaibo, Venezuela 🇻🇪</span>
  </div>
</footer>
    `;
  }
}

customElements.define('site-header', SiteHeader);
customElements.define('site-footer', SiteFooter);
