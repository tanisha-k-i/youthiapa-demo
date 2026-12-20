(function () {
  var PRODUCTS = [
    { name: 'Rugged Denim Cargo', price: 1999, mrp: 2499, url: 'product.html', img: 'https://youthiapa.com/cdn/shop/files/Rugged_Cargo_1.png?v=1754144955&width=200', tag: 'cargo' },
    { name: 'Sand Cargo', price: 1999, mrp: 2499, url: 'product.html', img: 'https://youthiapa.com/cdn/shop/files/Sand_Cargo_1.png?v=1754143728&width=200', tag: 'cargo' },
    { name: 'Geared Cargo', price: 1999, mrp: 2499, url: 'product.html', img: 'https://youthiapa.com/cdn/shop/files/Geared_Cargo.png?v=1754141624&width=200', tag: 'cargo' },
    { name: 'Dune Set', price: 2499, mrp: 3000, url: 'product.html', img: 'https://youthiapa.com/cdn/shop/files/OrangeTruth_1.png?v=1754650842&width=200', tag: 'coord' },
    { name: 'Dooms Day Tee', price: 1499, mrp: 1999, url: 'product.html', img: 'https://youthiapa.com/cdn/shop/files/12_10b66c85-7c44-4824-bf94-4d1cb16c2d8e.png?v=1767723917&width=200', tag: 'tee' },
    { name: 'Orange Truth Tee', price: 1499, mrp: 1999, url: 'product.html', img: 'https://youthiapa.com/cdn/shop/files/13_9051d477-433b-460b-97c2-9c92a19d7434.png?v=1767723948&width=200', tag: 'tee' },
    { name: 'Summer Time Happiness', price: 1499, mrp: 1999, url: 'product.html', img: 'https://youthiapa.com/cdn/shop/files/DSC02719.jpg?v=1753876787&width=200', tag: 'tee' },
    { name: 'Espresso Drift', price: 1499, mrp: 1999, url: 'product.html', img: 'https://youthiapa.com/cdn/shop/files/4_c7cf0529-2e3c-4803-bd9a-dc800de2cbb0.jpg?v=1753184193&width=200', tag: 'tee' }
  ];
  var msgs;

  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }
  function money(n) { return '₹' + n.toLocaleString('en-IN'); }
  function esc(s) { return s.replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  function card(p) {
    return '<a class="ai-card" href="' + p.url + '">' +
      '<img src="' + p.img + '" alt="' + esc(p.name) + '" width="56" height="56" loading="lazy">' +
      '<span><b>' + esc(p.name) + '</b><i>' + money(p.price) + ' <s>' + money(p.mrp) + '</s></i></span></a>';
  }

  function add(who, text, cards) {
    var m = el('div', 'ai-msg ' + who);
    m.textContent = text;
    msgs.appendChild(m);
    if (cards && cards.length) {
      var wrap = el('div', 'ai-cards');
      cards.forEach(function (p) { wrap.insertAdjacentHTML('beforeend', card(p)); });
      msgs.appendChild(wrap);
    }
    msgs.scrollTop = msgs.scrollHeight;
  }

  function typing(fn) {
    var t = el('div', 'ai-msg bot typing', '···');
    msgs.appendChild(t);
    msgs.scrollTop = msgs.scrollHeight;
    setTimeout(function () { t.remove(); fn(); }, 450);
  }

  function handle(q) {
    var s = q.toLowerCase();
    var budget = s.match(/(?:under|below|less than|upto|up to)\s*(?:rs\.?|₹)?\s*(\d{3,5})/);
    var cats = [];
    if (/cargo|pant|jeans|bottom/.test(s)) cats.push('cargo');
    if (/tee|t-shirt|tshirt|top|oversized/.test(s)) cats.push('tee');
    if (/coord|set\b/.test(s)) cats.push('coord');

    if (/track|order status|where.*order/.test(s)) { add('bot', 'Track your order at nimbuspost.com/tracking with your AWB number. Need help finding it? Email support@youthiapa.com.'); return; }
    if (/size|fit\b/.test(s)) { add('bot', 'Cargos run sizes 30-36 (loose fit). Tees are oversized - size down for a regular fit. The full chart is on every product page.'); return; }
    if (/return|refund|exchange/.test(s)) { add('bot', 'Easy 7-day returns on all orders. Start one from the "Apply return" link in the footer.'); return; }
    if (/ship|deliver/.test(s)) { add('bot', 'Free shipping above ₹999 (₹79 below), COD available, dispatched in 24-48 hours.'); return; }
    if (/discount|code|coupon|offer/.test(s)) { add('bot', 'Use HBDYOUTHIAPA for an extra 10% off on prepaid orders this week.'); return; }
    if (/wishlist|save/.test(s)) { add('bot', 'Tap the ♡ on any product, then open Wishlist in the top bar to see everything you saved.'); return; }
    if (/^(hi|hello|hey|namaste)/.test(s)) { add('bot', "Hey! I can help you find products, check sizes, shipping or offers. What are you looking for?"); return; }

    var list = PRODUCTS.slice();
    if (cats.length) list = list.filter(function (p) { return cats.indexOf(p.tag) >= 0; });
    if (budget) list = list.filter(function (p) { return p.price <= parseInt(budget[1], 10); });
    var wantsPopular = /best|popular|trending|top/.test(s);
    if (wantsPopular && !cats.length && !budget) list = list.slice(0, 3);

    if (list.length && (cats.length || budget || wantsPopular)) {
      add('bot', list.length > 4 ? 'Here are some picks:' : 'Here you go:', list.slice(0, 4));
    } else {
      add('bot', "I can help with products, sizes, shipping, returns and offers. Try 'cargo under 2000' or 'best sellers'.");
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    if (document.getElementById('ai-panel')) return;

    var launch = el('button', 'ai-launch', '<span class="dot"></span> Ask AI');
    launch.type = 'button';
    launch.id = 'ai-launch';
    document.body.appendChild(launch);

    var panel = el('div', 'ai-panel');
    panel.id = 'ai-panel';
    panel.hidden = true;
    panel.innerHTML =
      '<div class="ai-head"><span><b>Youthiapa Assistant</b><small>AI demo - answers from the store catalog</small></span><button type="button" id="ai-close" aria-label="Close">×</button></div>' +
      '<div class="ai-msgs" id="ai-msgs"></div>' +
      '<div class="ai-chips" id="ai-chips"></div>' +
      '<form class="ai-form" id="ai-form"><input id="ai-input" placeholder="Ask about products, sizes, shipping..." autocomplete="off"><button type="submit" aria-label="Send">→</button></form>';
    document.body.appendChild(panel);

    msgs = document.getElementById('ai-msgs');
    var chips = document.getElementById('ai-chips');
    var input = document.getElementById('ai-input');
    var form = document.getElementById('ai-form');

    ['Cargo under ₹2000', 'Best sellers', 'Track my order', 'Size help'].forEach(function (c) {
      var b = el('button', 'ai-chip', c);
      b.type = 'button';
      b.addEventListener('click', function () { send(c); });
      chips.appendChild(b);
    });

    function send(text) {
      add('user', text);
      typing(function () { handle(text); });
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var v = input.value.trim();
      if (!v) return;
      input.value = '';
      send(v);
    });

    launch.addEventListener('click', function () {
      panel.hidden = !panel.hidden;
      if (!panel.hidden) {
        input.focus();
        if (!msgs.children.length) typing(function () { add('bot', "Hi! I'm the store assistant. Ask me for products, sizes or shipping - or tap a chip below."); });
      }
    });
    document.getElementById('ai-close').addEventListener('click', function () { panel.hidden = true; });
  });
})();
