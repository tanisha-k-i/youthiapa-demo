(function () {
  var KEY = 'youthiapa-wishlist';
  var get = function () { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } };
  var save = function (l) { localStorage.setItem(KEY, JSON.stringify(l)); counter(); };
  var counter = function () {
    var n = get().length;
    document.querySelectorAll('[data-wl-count]').forEach(function (el) { el.textContent = n ? '(' + n + ')' : ''; });
  };
  window.showToast = window.showToast || function (msg) {
    var t = document.getElementById('toast'); if (!t) return;
    t.textContent = msg; t.classList.add('show');
    clearTimeout(t._h); t._h = setTimeout(function () { t.classList.remove('show'); }, 2200);
  };
  window.isWished = function (id) { return get().some(function (x) { return x.id === id; }); };
  window.toggleWish = function (item) {
    var list = get();
    var i = list.findIndex(function (x) { return x.id === item.id; });
    if (i >= 0) list.splice(i, 1); else list.unshift(item);
    save(list);
    document.querySelectorAll('[data-wl-id="' + item.id + '"]').forEach(function (b) {
      b.classList.toggle('active', i < 0);
      if (b.id === 'wish-main') b.textContent = i < 0 ? '♥ Saved to wishlist' : '♡ Add to wishlist';
    });
    window.showToast(i >= 0 ? 'Removed from wishlist' : 'Saved to wishlist');
    return i < 0;
  };

  document.addEventListener('DOMContentLoaded', function () {
    counter();

    // heart button on every product card
    document.querySelectorAll('.card').forEach(function (card) {
      var media = card.querySelector('.media'); if (!media) return;
      var h3 = card.querySelector('h3');
      var name = h3 ? h3.textContent.trim() : 'Product';
      var priceEl = card.querySelector('.price strong');
      var img = card.querySelector('img');
      var link = card.querySelector('a');
      var item = {
        id: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        name: name,
        price: priceEl ? priceEl.textContent.trim() : '',
        img: img ? img.src : '',
        url: link && link.getAttribute('href') ? link.getAttribute('href') : 'product.html'
      };
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'heart';
      b.setAttribute('aria-label', 'Save ' + name + ' to wishlist');
      b.dataset.wlId = item.id;
      b.textContent = '♡';
      if (isWished(item.id)) b.classList.add('active');
      b.addEventListener('click', function (e) { e.preventDefault(); toggleWish(item); });
      media.appendChild(b);
    });

    // main wishlist button on product page
    var main = document.getElementById('wish-main');
    if (main) {
      var id = main.dataset.id;
      main.dataset.wlId = id;
      main.textContent = isWished(id) ? '♥ Saved to wishlist' : '♡ Add to wishlist';
      main.classList.toggle('active', isWished(id));
      main.addEventListener('click', function () {
        toggleWish({ id: id, name: main.dataset.name, price: main.dataset.price, img: main.dataset.img, url: 'product.html' });
      });
    }

    // wishlist page grid
    var grid = document.getElementById('wishlist-grid');
    if (grid) {
      var list = get();
      var empty = document.getElementById('wl-empty');
      if (!list.length) {
        if (empty) empty.style.display = 'block';
      } else {
        if (empty) empty.style.display = 'none';
        grid.innerHTML = list.map(function (x) {
          return '<article class="card">' +
            '<a class="media" href="' + x.url + '"><img src="' + x.img + '" alt="' + x.name + '" width="800" height="800" loading="lazy"></a>' +
            '<div class="info"><h3><a href="' + x.url + '">' + x.name + '</a></h3>' +
            '<div class="price"><strong>' + x.price + '</strong></div>' +
            '<button class="remove" type="button" data-remove="' + x.id + '">Remove</button></div></article>';
        }).join('');
        grid.querySelectorAll('[data-remove]').forEach(function (b) {
          b.addEventListener('click', function () {
            save(get().filter(function (x) { return x.id !== b.dataset.remove; }));
            location.reload();
          });
        });
      }
    }
  });
})();
