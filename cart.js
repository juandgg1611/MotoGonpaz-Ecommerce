/* ============================================================
   cart.js — Carrito global de MotoGonpaz
   Funciona en todas las páginas. Carga CSS + HTML + lógica.
   ============================================================ */

(function () {
  /* ── 1. INJECT CSS ───────────────────────────────────────── */
  const style = document.createElement('style');
  style.textContent = `
    /* ── PRODUCT DETAIL MODAL ─────────────────────────────── */
    .prod-modal-overlay {
      position: fixed; inset: 0; z-index: 1200;
      background: rgba(5,3,3,0.92);
      backdrop-filter: blur(14px);
      display: flex; align-items: center; justify-content: center;
      padding: 20px;
      opacity: 0; visibility: hidden;
      transition: opacity 0.3s, visibility 0.3s;
    }
    .prod-modal-overlay.open { opacity: 1; visibility: visible; }
    .prod-modal-box {
      background: #111;
      border: 1px solid rgba(255,255,255,0.07);
      border-top: 3px solid #ff2b2b;
      border-radius: 20px;
      max-width: 960px; width: 100%;
      display: grid;
      grid-template-columns: 1fr 1.1fr;
      overflow: hidden;
      position: relative;
      max-height: 92vh;
      transform: translateY(28px) scale(0.96);
      transition: transform 0.38s cubic-bezier(0.2,0.7,0.2,1);
      box-shadow: 0 40px 100px rgba(0,0,0,0.75);
    }
    .prod-modal-overlay.open .prod-modal-box { transform: translateY(0) scale(1); }
    .prod-modal-img-wrap {
      background: #fff;
      display: flex; align-items: center; justify-content: center;
      padding: 40px 32px;
      min-height: 380px;
    }
    .prod-modal-img-wrap img { width: 100%; height: 100%; max-height: 340px; object-fit: contain; transition: transform 0.4s ease; }
    .prod-modal-img-wrap:hover img { transform: scale(1.04); }
    .prod-modal-body {
      padding: 44px 40px;
      display: flex; flex-direction: column;
      overflow-y: auto;
      gap: 0;
    }
    .prod-modal-cat {
      font: 600 11px/1 "JetBrains Mono",monospace;
      letter-spacing: .18em; text-transform: uppercase;
      color: #ff2b2b; margin: 0 0 14px;
      display: flex; align-items: center; gap: 8px;
    }
    .prod-modal-cat::before { content: ""; width: 16px; height: 1px; background: #ff2b2b; }
    .prod-modal-name {
      font: 900 clamp(26px,3.2vw,40px)/1.05 "Barlow Condensed",sans-serif;
      text-transform: uppercase; letter-spacing: .02em;
      color: #fff; margin: 0 0 10px;
    }
    .prod-modal-size {
      font: 600 12px/1 "JetBrains Mono",monospace;
      letter-spacing: .12em; text-transform: uppercase;
      color: #666; margin: 0 0 18px;
    }
    .prod-modal-divider { height: 1px; background: rgba(255,255,255,0.06); margin: 0 0 18px; }
    .prod-modal-desc {
      font: 400 15px/1.65 "Inter",sans-serif;
      color: #fff; margin: 0 0 24px; flex: 1;
    }

    /* ── PRICE BLOCK (the wow factor) ──────────────────────── */
    .prod-modal-price-block {
      position: relative;
      background: linear-gradient(135deg, #1a0a0a 0%, #0f0f0f 50%, #160a0a 100%);
      border: 1px solid rgba(255,43,43,0.2);
      border-radius: 14px;
      padding: 22px 22px 18px;
      margin: 0 0 22px;
      overflow: hidden;
    }
    .prod-modal-price-block::before {
      content: "";
      position: absolute; inset: 0;
      background: radial-gradient(ellipse 80% 60% at 50% 0%, rgba(255,43,43,0.1) 0%, transparent 65%);
      pointer-events: none;
    }
    /* Shimmer sweep */
    .prod-modal-price-block::after {
      content: "";
      position: absolute; top: 0; left: -100%; width: 60%; height: 100%;
      background: linear-gradient(90deg, transparent, rgba(255,255,255,0.04), transparent);
      animation: cartPriceShimmer 3s ease-in-out infinite;
      pointer-events: none;
    }
    @keyframes cartPriceShimmer {
      0%  { left: -100%; }
      100%{ left: 200%; }
    }

    .prod-modal-price-label {
      font: 600 9px/1 "JetBrains Mono",monospace;
      letter-spacing: .22em; text-transform: uppercase;
      color: #fff; margin: 0 0 10px;
    }

    /* USD — the big hero price */
    .prod-modal-usd-row {
      display: flex; align-items: baseline; gap: 6px; margin-bottom: 14px;
    }
    .prod-modal-usd-symbol {
      font: 700 22px/1 "Barlow Condensed",sans-serif;
      color: #ff2b2b; letter-spacing: .01em;
    }
    .prod-modal-usd-amount {
      font: 900 clamp(38px,5vw,58px)/1 "Barlow Condensed",sans-serif;
      color: #fff; letter-spacing: -.01em;
      text-shadow: 0 0 40px rgba(255,43,43,0.35), 0 2px 4px rgba(0,0,0,0.8);
    }
    .prod-modal-usd-badge {
      display: inline-flex; align-items: center;
      background: rgba(255,43,43,0.15);
      border: 1px solid rgba(255,43,43,0.3);
      border-radius: 999px;
      padding: 4px 10px;
      font: 700 10px/1 "JetBrains Mono",monospace;
      letter-spacing: .14em; text-transform: uppercase;
      color: #ff2b2b; align-self: center;
    }

    /* Divider between USD and Bs */
    .prod-modal-price-sep {
      height: 1px;
      background: linear-gradient(90deg, transparent, rgba(255,200,60,0.25), transparent);
      margin: 0 0 12px;
    }

    /* Bs — the gold highlight */
    .prod-modal-bs-row {
      display: flex; align-items: center; justify-content: space-between;
      gap: 10px;
    }
    .prod-modal-bs-label {
      font: 600 9px/1 "JetBrains Mono",monospace;
      letter-spacing: .2em; text-transform: uppercase; color: #fff;
    }
    .prod-modal-bs-amount {
      font: 700 18px/1 "Barlow Condensed",sans-serif;
      color: #ffc83d;
      letter-spacing: .02em;
      text-shadow: 0 0 20px rgba(255,200,60,0.4);
    }
    .prod-modal-bs-note {
      font: 500 9px/1 "JetBrains Mono",monospace;
      letter-spacing: .14em; text-transform: uppercase;
      color: #fff;
      text-align: right; margin-top: 4px;
    }

    .prod-modal-actions { display: flex; gap: 12px; flex-wrap: wrap; margin-top: 4px; }
    .cart-modal-add-btn,
    .cart-modal-wa-btn {
      flex: 1; padding: 18px 24px; border-radius: 12px;
      font: 700 13px/1 "Inter",sans-serif; letter-spacing: .12em;
      text-transform: uppercase; cursor: pointer;
      display: inline-flex; align-items: center; justify-content: center; gap: 10px;
      border: none; position: relative; overflow: hidden;
      transition: transform 0.3s cubic-bezier(0.2,0.7,0.2,1), box-shadow 0.3s;
    }
    
    /* Premium Add to Cart Button */
    .cart-modal-add-btn { 
      background: linear-gradient(135deg, #ff4b4b 0%, #cc0000 100%);
      color: #fff;
      box-shadow: 0 8px 24px rgba(204,0,0,0.3), inset 0 1px 1px rgba(255,255,255,0.3);
    }
    .cart-modal-add-btn:hover {
      transform: translateY(-3px) scale(1.02);
      box-shadow: 0 12px 32px rgba(204,0,0,0.5), inset 0 1px 1px rgba(255,255,255,0.4);
    }
    /* In Cart State */
    .cart-modal-add-btn.in-cart {
      background: linear-gradient(135deg, #153520 0%, #0d2113 100%);
      color: #4dbb7a;
      box-shadow: 0 8px 24px rgba(77,187,122,0.15), inset 0 1px 1px rgba(255,255,255,0.05);
      border: 1px solid rgba(77,187,122,0.3);
    }
    .cart-modal-add-btn.in-cart:hover {
      transform: none; box-shadow: 0 8px 24px rgba(77,187,122,0.15);
    }
    
    /* Premium WA Button */
    .cart-modal-wa-btn { 
      background: linear-gradient(135deg, #25D366 0%, #128C7E 100%);
      color: #fff;
      box-shadow: 0 8px 24px rgba(18,140,126,0.3), inset 0 1px 1px rgba(255,255,255,0.3);
    }
    .cart-modal-wa-btn:hover {
      transform: translateY(-3px) scale(1.02);
      box-shadow: 0 12px 32px rgba(18,140,126,0.5), inset 0 1px 1px rgba(255,255,255,0.4);
    }
    .prod-modal-close {
      position: absolute; top: 16px; right: 16px;
      width: 36px; height: 36px;
      background: rgba(255,255,255,0.07); border-radius: 50%;
      display: flex; align-items: center; justify-content: center;
      color: #aaa; cursor: pointer; border: none;
      transition: background .2s, color .2s; z-index: 2;
    }
    .prod-modal-close:hover { background: #ff2b2b; color: #fff; }
    @media (max-width: 700px) {
      .prod-modal-box { grid-template-columns: 1fr; }
      .prod-modal-img-wrap { min-height: 240px; padding: 28px; }
      .prod-modal-body { padding: 24px 20px; }
      .prod-modal-usd-amount { font-size: 44px; }
    }

    /* ── CART FAB ─────────────────────────────────────────── */
    .cart-fab {
      position: fixed; bottom: 28px; right: 28px;
      z-index: 900; width: 58px; height: 58px;
      border-radius: 50%; background: #ff2b2b; color: #fff;
      display: flex; align-items: center; justify-content: center;
      box-shadow: 0 8px 28px rgba(255,43,43,.55);
      cursor: pointer; border: none;
      transition: transform .22s, box-shadow .22s, opacity .3s;
    }
    .cart-fab:hover { transform: scale(1.12); box-shadow: 0 14px 36px rgba(255,43,43,.7); }
    /* Hide FAB when drawer is open */
    .cart-fab.drawer-open {
      opacity: 0;
      pointer-events: none;
      transform: scale(0.7);
    }
    .cart-fab svg { width: 22px; height: 22px; pointer-events: none; }
    .cart-fab-badge {
      position: absolute; top: -4px; right: -4px;
      background: #fff; color: #ff2b2b;
      font: 700 11px/1 "Inter",sans-serif;
      width: 20px; height: 20px; border-radius: 50%;
      display: flex; align-items: center; justify-content: center;
      opacity: 0; transform: scale(0);
      transition: opacity .22s, transform .22s;
      pointer-events: none;
    }
    .cart-fab-badge.visible { opacity: 1; transform: scale(1); }

    /* ── CART DRAWER ──────────────────────────────────────── */
    .cart-overlay {
      position: fixed; inset: 0; z-index: 1050;
      background: rgba(5,3,3,0.72);
      backdrop-filter: blur(4px);
      opacity: 0; visibility: hidden;
      transition: opacity .3s, visibility .3s;
    }
    .cart-overlay.open { opacity: 1; visibility: visible; }
    .cart-drawer {
      position: fixed; top: 0; right: 0; bottom: 0;
      z-index: 1060; width: min(420px,100vw);
      background: #0d0808;
      border-left: 1px solid rgba(255,43,43,.12);
      display: flex; flex-direction: column;
      transform: translateX(100%);
      transition: transform .38s cubic-bezier(.2,.7,.2,1);
    }
    .cart-drawer.open { transform: translateX(0); }
    .cart-drawer-head {
      padding: 22px 22px 18px;
      border-bottom: 1px solid rgba(255,255,255,.06);
      display: flex; align-items: center; justify-content: space-between;
      flex-shrink: 0;
    }
    .cart-drawer-title {
      font: 800 17px/1 "Barlow Condensed",sans-serif;
      text-transform: uppercase; letter-spacing: .06em;
      color: #fff; display: flex; align-items: center; gap: 10px;
    }
    .cart-drawer-title span { font: 600 11px/1 "JetBrains Mono",monospace; color: #6a4a4a; letter-spacing:.14em; }
    .cart-drawer-close {
      width: 32px; height: 32px; border-radius: 50%;
      background: rgba(255,255,255,.05);
      display: flex; align-items: center; justify-content: center;
      color: #aaa; cursor: pointer; border: none;
      transition: background .2s, color .2s;
    }
    .cart-drawer-close:hover { background: #ff2b2b; color: #fff; }
    .cart-items-list {
      flex: 1; overflow-y: auto; padding: 14px;
      display: flex; flex-direction: column; gap: 10px;
    }
    .cart-items-list::-webkit-scrollbar { width: 4px; }
    .cart-items-list::-webkit-scrollbar-thumb { background: #3a1414; border-radius: 4px; }
    .cart-empty {
      flex: 1; display: flex; flex-direction: column;
      align-items: center; justify-content: center;
      gap: 14px; color: #444; padding: 40px; text-align: center;
    }
    .cart-empty svg { width: 48px; height: 48px; opacity: .25; }
    .cart-empty p { font: 400 14px/1.5 "Inter",sans-serif; margin: 0; }
    .cart-item {
      background: rgba(20,10,10,.85);
      border: 1px solid rgba(255,255,255,.04);
      border-radius: 10px;
      display: flex; align-items: center; gap: 12px; padding: 12px;
    }
    .cart-item-thumb {
      width: 72px; height: 72px; background: #fff;
      border-radius: 8px; overflow: hidden; flex-shrink: 0;
      display: flex; align-items: center; justify-content: center;
    }
    .cart-item-thumb img { width: 100%; height: 100%; object-fit: contain; }
    .cart-item-info { flex: 1; min-width: 0; }
    .cart-item-name {
      font: 700 13px/1.2 "Barlow Condensed",sans-serif;
      text-transform: uppercase; color: #fff; letter-spacing:.02em;
      white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    }
    .cart-item-size { font: 500 10px/1 "JetBrains Mono",monospace; color: #555; text-transform:uppercase; margin-top:3px; }
    .cart-item-sub { font: 700 13px/1 "Inter",sans-serif; color: #ff2b2b; margin-top:5px; }
    .cart-item-ctrl { display: flex; align-items: center; gap: 7px; flex-shrink: 0; }
    .cqb {
      width: 26px; height: 26px; border-radius: 50%;
      background: rgba(255,255,255,.06);
      border: 1px solid rgba(255,255,255,.10);
      color: #fff; display: flex; align-items: center; justify-content: center;
      cursor: pointer; font: 700 15px/1 "Inter",sans-serif;
      transition: background .18s; line-height: 1;
    }
    .cqb:hover { background: #ff2b2b; border-color: #ff2b2b; }
    .cqb.rm:hover { background: #2a1414; border-color: #4a2020; }
    .cqn { font: 700 14px/1 "JetBrains Mono",monospace; color: #fff; min-width: 18px; text-align: center; }
    .cart-drawer-footer {
      padding: 18px 22px; border-top: 1px solid rgba(255,255,255,.06);
      flex-shrink: 0; display: flex; flex-direction: column; gap: 10px;
    }
    .cart-total-row { display: flex; justify-content: space-between; align-items: center; }
    .cart-total-lbl { font: 500 11px/1 "JetBrains Mono",monospace; text-transform: uppercase; letter-spacing:.12em; color: #555; }
    .cart-total-val { font: 700 15px/1 "Inter",sans-serif; color: #fff; }
    .cart-total-val.gold { color: #ffc83d; }
    .cart-wa-btn {
      width: 100%; padding: 17px;
      background: #25D366; color: #fff; border: none; border-radius: 10px;
      font: 700 13px/1 "Inter",sans-serif; letter-spacing: .05em;
      text-transform: uppercase;
      display: flex; align-items: center; justify-content: center; gap: 10px;
      cursor: pointer; transition: background .22s, transform .22s;
    }
    .cart-wa-btn:hover { background: #1aad54; transform: translateY(-2px); }
    .cart-wa-btn:disabled { background: #2a2020; cursor: not-allowed; transform: none; }
    .cart-wa-btn svg { width: 20px; height: 20px; flex-shrink: 0; }
  `;
  document.head.appendChild(style);

  /* ── 2. INJECT HTML ──────────────────────────────────────── */
  const html = document.createElement('div');
  html.innerHTML = `
    <!-- PRODUCT MODAL -->
    <div id="cart-prod-modal" class="prod-modal-overlay">
      <div class="prod-modal-box">
        <button id="cart-modal-close" class="prod-modal-close" aria-label="Cerrar">
          <svg viewBox="0 0 24 24" fill="none" width="16" height="16"><path d="M18 6L6 18M6 6l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
        </button>
        <div class="prod-modal-img-wrap">
          <img id="cart-modal-img" src="" alt="" />
        </div>
        <div class="prod-modal-body">
          <p id="cart-modal-cat" class="prod-modal-cat"></p>
          <h2 id="cart-modal-name" class="prod-modal-name"></h2>
          <p id="cart-modal-size" class="prod-modal-size"></p>
          <div class="prod-modal-divider"></div>
          <p id="cart-modal-desc" class="prod-modal-desc"></p>

          <!-- ── PRICE BLOCK ── -->
          <div class="prod-modal-price-block">
            <div class="prod-modal-price-label">Precio de venta</div>
            <div class="prod-modal-usd-row">
              <span class="prod-modal-usd-symbol">$</span>
              <span id="cart-modal-usd-amount" class="prod-modal-usd-amount">0.00</span>
              <span class="prod-modal-usd-badge">USD</span>
            </div>
            <div class="prod-modal-price-sep"></div>
            <div class="prod-modal-bs-row">
              <span class="prod-modal-bs-label">Equivalente BCV</span>
              <div style="text-align:right">
                <div id="cart-modal-bs" class="prod-modal-bs-amount">Bs —</div>
                <div class="prod-modal-bs-note">Tasa BCV oficial</div>
              </div>
            </div>
          </div>

          <div class="prod-modal-actions">
            <button id="cart-modal-add-btn" class="cart-modal-add-btn">
              <svg viewBox="0 0 24 24" fill="none" width="15" height="15"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg>
              Agregar al carrito
            </button>
            <button id="cart-modal-wa-btn" class="cart-modal-wa-btn">
              <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M12 2C6.5 2 2 6.5 2 12c0 1.8.5 3.5 1.3 5L2 22l5.2-1.3c1.4.8 3.1 1.3 4.8 1.3 5.5 0 10-4.5 10-10S17.5 2 12 2zm4.3 13.6c-.2.5-1 1-1.5 1-.4.1-.9.1-2.6-.6-2.2-1-3.6-3.2-3.7-3.4-.1-.2-1-1.3-1-2.5s.7-1.8 1-2.1c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .5.4.2.5.7 1.8.8 1.9.1.2.1.4 0 .6-.1.2-.2.3-.4.5-.2.2-.3.4-.2.7.5.8 1.2 1.5 1.9 2 .5.4 1.1.7 1.2.6.2-.2.8-.9 1-1.2.2-.3.4-.2.6-.1l2 .9c.2.1.4.2.4.4.2.4.2 1.7 0 2.2z"/></svg>
              Pedir directo
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- CART OVERLAY -->
    <div id="cart-overlay-el" class="cart-overlay"></div>

    <!-- CART DRAWER -->
    <aside id="cart-drawer-el" class="cart-drawer" aria-label="Carrito de compras">
      <div class="cart-drawer-head">
        <div class="cart-drawer-title">
          <svg viewBox="0 0 24 24" fill="none" width="18" height="18"><circle cx="9" cy="21" r="1" stroke="currentColor" stroke-width="2"/><circle cx="20" cy="21" r="1" stroke="currentColor" stroke-width="2"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
          Carrito <span>· MotoGonpaz</span>
        </div>
        <button id="cart-close-btn" class="cart-drawer-close" aria-label="Cerrar carrito">
          <svg viewBox="0 0 24 24" fill="none" width="14" height="14"><path d="M18 6L6 18M6 6l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
        </button>
      </div>
      <div id="cart-list" class="cart-items-list"></div>
      <div class="cart-drawer-footer">
        <div class="cart-total-row">
          <span class="cart-total-lbl">Subtotal USD</span>
          <span id="cart-usd-total" class="cart-total-val">$ 0.00</span>
        </div>
        <div class="cart-total-row">
          <span class="cart-total-lbl">Total Bs (BCV)</span>
          <span id="cart-bs-total" class="cart-total-val gold">—</span>
        </div>
        <button id="cart-wa-btn" class="cart-wa-btn" disabled>
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.5 2 2 6.5 2 12c0 1.8.5 3.5 1.3 5L2 22l5.2-1.3c1.4.8 3.1 1.3 4.8 1.3 5.5 0 10-4.5 10-10S17.5 2 12 2zm4.3 13.6c-.2.5-1 1-1.5 1-.4.1-.9.1-2.6-.6-2.2-1-3.6-3.2-3.7-3.4-.1-.2-1-1.3-1-2.5s.7-1.8 1-2.1c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .5.4.2.5.7 1.8.8 1.9.1.2.1.4 0 .6-.1.2-.2.3-.4.5-.2.2-.3.4-.2.7.5.8 1.2 1.5 1.9 2 .5.4 1.1.7 1.2.6.2-.2.8-.9 1-1.2.2-.3.4-.2.6-.1l2 .9c.2.1.4.2.4.4.2.4.2 1.7 0 2.2z"/></svg>
          Continuar por WhatsApp
        </button>
      </div>
    </aside>

    <!-- FAB -->
    <button id="cart-fab-btn" class="cart-fab" aria-label="Ver carrito">
      <svg viewBox="0 0 24 24" fill="none"><circle cx="9" cy="21" r="1" stroke="currentColor" stroke-width="2"/><circle cx="20" cy="21" r="1" stroke="currentColor" stroke-width="2"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
      <span id="cart-fab-badge" class="cart-fab-badge">0</span>
    </button>
  `;

  /* ── 3. QUEUE SYSTEM — handles calls before DOM is ready ─── */
  // Page scripts may call CartAdd/CartOpenModal before cart.js finishes mounting.
  // We buffer those calls and flush them after initCart() runs.
  const _queue = [];
  let _ready = false;

  function _enqueue(fn) {
    if (_ready) { fn(); } else { _queue.push(fn); }
  }
  function _flushQueue() {
    _ready = true;
    _queue.forEach(fn => fn());
    _queue.length = 0;
  }

  // Append when DOM is ready
  function mount() {
    document.body.appendChild(html);
    initCart();
    _flushQueue();
    // Notify any listeners that cart is ready
    document.dispatchEvent(new CustomEvent('cart-ready'));
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else {
    mount();
  }

  /* ── 4. CART STATE ───────────────────────────────────────── */
  let _cart = [];
  let _bcv  = null;
  let _modalItem = null;

  // Expose BCV setter so pages can update it
  window.CartSetBCV = function(rate) {
    _bcv = rate;
    _updateTotals();
    // update modal bs if open
    const modalBsEl = document.getElementById('cart-modal-bs');
    if (modalBsEl && modalBsEl.dataset.usd) {
      const usdNum = parseFloat(modalBsEl.dataset.usd);
      modalBsEl.textContent = 'Bs ' + Math.round(usdNum * _bcv).toLocaleString('es-VE');
    }
  };

  /* ── 5. CART LOGIC ───────────────────────────────────────── */

  // Public: add item — queued if cart not ready yet
  window.CartAdd = function(key, name, size, usdPrice, imgSrc) {
    _enqueue(() => {
      const usd = typeof usdPrice === 'string'
        ? parseFloat(usdPrice.replace(',', '.'))
        : usdPrice;
      const existing = _cart.find(c => c.key === key);
      if (existing) {
        existing.qty++;
      } else {
        _cart.push({ key, name, size, usd, img: imgSrc, qty: 1 });
      }
      _updateBadge();
      _updateTotals();
      // Bounce FAB
      const fab = document.getElementById('cart-fab-btn');
      if (fab) {
        fab.style.transform = 'scale(1.28)';
        setTimeout(() => { fab.style.transform = ''; }, 300);
      }
    });
  };

  // Public: check if key is in cart — returns false if not ready
  window.CartHas = function(key) {
    return _cart.some(c => c.key === key);
  };

  // Public: open product modal — queued if cart not ready yet
  window.CartOpenModal = function(opts) {
    _enqueue(() => {
      /* opts = { key, name, size, usdStr, bsStr, imgSrc, category, desc, waCb } */
      _modalItem = opts;
      document.getElementById('cart-modal-img').src  = opts.imgSrc || '';
      document.getElementById('cart-modal-cat').textContent  = opts.category || '';
      document.getElementById('cart-modal-name').textContent = opts.name || '';
      document.getElementById('cart-modal-size').textContent = opts.size || '';
      document.getElementById('cart-modal-desc').textContent = opts.desc || '';

      const usdNum = parseFloat((opts.usdStr || '0').replace(',', '.'));

      // Set big amount separately (symbol is in a sibling span)
      const amtEl = document.getElementById('cart-modal-usd-amount');
      if (amtEl) {
        // Format with 2 decimals using comma as separator
        amtEl.textContent = usdNum.toLocaleString('es-VE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
      }

      const bsEl = document.getElementById('cart-modal-bs');
      bsEl.dataset.usd = usdNum;
      if (_bcv) {
        bsEl.textContent = 'Bs ' + Math.round(usdNum * _bcv).toLocaleString('es-VE');
      } else {
        bsEl.textContent = opts.bsStr ? 'Bs ' + opts.bsStr : 'Bs —';
      }

      _refreshModalAddBtn();
      // WA button
      const waBtn = document.getElementById('cart-modal-wa-btn');
      waBtn.onclick = opts.waCb || null;
      document.getElementById('cart-prod-modal').classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  };

  function _refreshModalAddBtn() {
    const btn = document.getElementById('cart-modal-add-btn');
    if (!btn || !_modalItem) return;
    const inCart = window.CartHas(_modalItem.key);
    if (inCart) {
      btn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" width="15" height="15"><path d="M5 13l4 4L19 7" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg> En el carrito`;
    } else {
      btn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" width="15" height="15"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg> Agregar al carrito`;
    }
    btn.classList.toggle('in-cart', inCart);
  }

  function _closeModal() {
    document.getElementById('cart-prod-modal').classList.remove('open');
    document.body.style.overflow = '';
    _modalItem = null;
  }

  function _openDrawer() {
    _renderList();
    _updateTotals();
    document.getElementById('cart-overlay-el').classList.add('open');
    document.getElementById('cart-drawer-el').classList.add('open');
    document.body.style.overflow = 'hidden';
    // Hide FAB while drawer is open
    const fab = document.getElementById('cart-fab-btn');
    if (fab) fab.classList.add('drawer-open');
  }

  function _closeDrawer() {
    document.getElementById('cart-overlay-el').classList.remove('open');
    document.getElementById('cart-drawer-el').classList.remove('open');
    document.body.style.overflow = '';
    // Restore FAB
    const fab = document.getElementById('cart-fab-btn');
    if (fab) fab.classList.remove('drawer-open');
  }

  function _updateBadge() {
    const total = _cart.reduce((s, c) => s + c.qty, 0);
    const badge = document.getElementById('cart-fab-badge');
    if (badge) {
      badge.textContent = total;
      badge.classList.toggle('visible', total > 0);
    }
    const waBtn = document.getElementById('cart-wa-btn');
    if (waBtn) waBtn.disabled = total === 0;
  }

  function _updateTotals() {
    const totalUsd = _cart.reduce((s, c) => s + c.usd * c.qty, 0);
    const usdEl = document.getElementById('cart-usd-total');
    const bsEl  = document.getElementById('cart-bs-total');
    if (usdEl) usdEl.textContent = '$ ' + totalUsd.toFixed(2);
    if (bsEl) {
      bsEl.textContent = _bcv
        ? 'Bs ' + Math.round(totalUsd * _bcv).toLocaleString('es-VE')
        : '—';
    }
  }

  function _changeQty(key, delta) {
    const idx = _cart.findIndex(c => c.key === key);
    if (idx === -1) return;
    _cart[idx].qty += delta;
    if (_cart[idx].qty <= 0) _cart.splice(idx, 1);
    _updateBadge();
    _renderList();
    _updateTotals();
    if (window.CartOnChange) window.CartOnChange();
  }

  function _renderList() {
    const list = document.getElementById('cart-list');
    if (!list) return;
    if (_cart.length === 0) {
      list.innerHTML = `
        <div class="cart-empty">
          <svg viewBox="0 0 24 24" fill="none"><circle cx="9" cy="21" r="1" stroke="currentColor" stroke-width="2"/><circle cx="20" cy="21" r="1" stroke="currentColor" stroke-width="2"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
          <p>Tu carrito está vacío.<br>Agrega productos con el botón <strong>+</strong>.</p>
        </div>`;
      return;
    }
    list.innerHTML = _cart.map(item => `
      <div class="cart-item">
        <div class="cart-item-thumb">
          <img src="${item.img}" alt="${item.name}" onerror="this.style.display='none'">
        </div>
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-size">${item.size}</div>
          <div class="cart-item-sub">$ ${(item.usd * item.qty).toFixed(2)}</div>
        </div>
        <div class="cart-item-ctrl">
          <button class="cqb rm" onclick="window._cartChangeQty('${item.key}',-1)" title="Quitar">−</button>
          <span class="cqn">${item.qty}</span>
          <button class="cqb" onclick="window._cartChangeQty('${item.key}',1)" title="Agregar">+</button>
        </div>
      </div>`).join('');
  }

  // Expose qty change for inline onclick
  window._cartChangeQty = _changeQty;

  function _buildWAMessage() {
    const totalUsd = _cart.reduce((s, c) => s + c.usd * c.qty, 0);
    const totalBs  = _bcv ? Math.round(totalUsd * _bcv).toLocaleString('es-VE') + ' Bs' : '';
    let msg = '🛒 *Pedido MotoGonpaz*\n';
    msg += '─────────────────────────\n';
    _cart.forEach(item => {
      const sub = (item.usd * item.qty).toFixed(2);
      msg += `• ${item.name} (${item.size}) × ${item.qty}\n  $ ${item.usd.toFixed(2)} c/u = *$ ${sub}*\n`;
    });
    msg += '─────────────────────────\n';
    msg += `*Total: $ ${totalUsd.toFixed(2)}*`;
    if (totalBs) msg += ` / ${totalBs}`;
    msg += '\n\n¡Hola! Quisiera hacer este pedido. 🙏';
    return msg;
  }

  /* ── 6. WIRE EVENTS (after DOM mount) ───────────────────── */
  function initCart() {
    document.getElementById('cart-fab-btn').addEventListener('click', _openDrawer);
    document.getElementById('cart-overlay-el').addEventListener('click', _closeDrawer);
    document.getElementById('cart-close-btn').addEventListener('click', _closeDrawer);
    document.getElementById('cart-prod-modal').addEventListener('click', function(e) {
      if (e.target === this) _closeModal();
    });
    document.getElementById('cart-modal-close').addEventListener('click', _closeModal);
    document.getElementById('cart-modal-add-btn').addEventListener('click', function() {
      if (!_modalItem) return;
      const usd = parseFloat((_modalItem.usdStr || '0').replace(',', '.'));
      window.CartAdd(_modalItem.key, _modalItem.name, _modalItem.size, usd, _modalItem.imgSrc);
      _refreshModalAddBtn();
      if (window.CartOnChange) window.CartOnChange();
      
      // Auto close modal after 1 second
      setTimeout(() => {
        _closeModal();
      }, 1000);
    });
    document.getElementById('cart-wa-btn').addEventListener('click', function() {
      if (_cart.length === 0) return;
      window.open(
        'https://api.whatsapp.com/send?phone=584246801808&text=' + encodeURIComponent(_buildWAMessage()),
        '_blank'
      );
    });
    // Keyboard ESC
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape') { _closeModal(); _closeDrawer(); }
    });
  }

})();
