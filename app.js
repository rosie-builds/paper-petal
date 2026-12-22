/* Paper Petal: page composition. */
(function () {
  'use strict';
  var A = window.APP, cfg = A.cfg, S = A.SVG, V = window.VIEW, C = window.CVIEW;
  var esc = V.esc, L = V.L, t = V.t, money = V.money;
  var cat = function (id) { return cfg.categories.filter(function (c) { return c.id === id; })[0]; };
  var K = cfg.copy;
  function lines(o) { var parts = t(o).split('|'); return parts[0] + (parts[1] ? '<br><span class="hl">' + parts[1] + '</span>' : ''); }

  function banner() {
    var b = A.overlay().banner;
    if (!b || !b.on) return '';
    return '<div class="banner"><div class="banner-track"><span>' + esc(t(b)) + '</span><span>' + esc(t(b)) + '</span><span>' + esc(t(b)) + '</span></div></div>';
  }

  function hero() {
    return '<section class="hero">' +
      '<div class="hero-copy">' +
        '<span class="sticker sticker-1 rv">new in</span>' +
        '<div class="eyebrow rv">' + esc(t(cfg.tagline)) + '</div>' +
        '<h1 class="hero-title rv">' + lines(K.heroTitle) + '</h1>' +
        '<p class="lede rv">' + esc(t(K.heroLede)) + '</p>' +
        '<div class="hero-actions rv"><button class="btn btn-lg" data-go="/shop">' + L('shopAll') + '</button>' +
          '<button class="btn btn-ghost btn-lg" data-go="/collections">' + L('shopByCategory') + '</button></div>' +
        '<div class="hero-chips rv">' + K.chips.map(function (c) { return '<span>' + esc(t(c)) + '</span>'; }).join('') + '</div>' +
      '</div>' +
      '<div class="hero-art rv">' +
        '<figure class="shot shot-a"><img src="' + A.img('s2-p01.jpg') + '" alt="Peach notebook"></figure>' +
        '<figure class="shot shot-b"><img src="' + A.img('s2-p03.jpg') + '" alt="Washi tape set"></figure>' +
        '<figure class="shot shot-c"><img src="' + A.img('s2-p04.jpg') + '" alt="Cloud mug"></figure>' +
        '<span class="blob blob-1" aria-hidden="true"></span><span class="blob blob-2" aria-hidden="true"></span>' +
        '<span class="sticker sticker-2" aria-hidden="true">hand drawn</span>' +
      '</div>' +
    '</section>';
  }

  function ticker() {
    var row = K.ticker.map(function (w) { return '<span class="tick">' + esc(t(w)) + '</span>'; }).join('');
    return '<div class="ticker" aria-hidden="true"><div class="ticker-track">' + row + row + '</div></div>';
  }

  function rail() {
    return '<section class="wrap section">' + V.sectionHead(t(K.railEyebrow), t(K.railTitle), { href: '/collections', label: L('viewAll') }) +
      '<div class="rail">' + cfg.categories.map(function (c, i) {
        return '<a class="rail-item rv" data-go="/shop/' + c.id + '" style="--i:' + i + '">' +
          '<span class="rail-img"><img src="' + A.img(c.img) + '" alt="' + esc(t(c.name)) + '"></span>' +
          '<b>' + esc(t(c.name)) + '</b><em>' + A.catalog().filter(function (p) { return p.cat === c.id; }).length + '</em></a>';
      }).join('') + '</div></section>';
  }

  function fresh() {
    var list = A.catalog().filter(function (p) { return p.isNew; });
    if (list.length < 4) list = list.concat(A.catalog().filter(function (p) { return !p.isNew; }));
    return '<section class="wrap section">' + V.sectionHead(t(K.freshEyebrow), t(K.freshTitle), { href: '/shop?sort=new', label: L('viewAll') }) +
      V.grid(list.slice(0, 4)) + '</section>';
  }

  function giftBox() {
    return '<section class="wrap section"><div class="giftbox rv">' +
      '<div class="giftbox-copy"><span class="sticker sticker-3">' + L('gifts', 'gift') + '</span><h2 class="display">' + esc(t(K.giftTitle)) + '</h2>' +
      '<p>' + esc(t(K.giftBody)) + '</p>' +
      '<button class="btn" data-go="/shop/gifts">' + L('shop') + ' ' + L('gifts', 'gifts') + '</button></div>' +
      '<ol class="steps">' + K.giftSteps.map(function (g, i) { return '<li><b>' + (i + 1) + '</b><span>' + esc(t(g)) + '</span></li>'; }).join('') + '</ol>' +
      '<figure class="giftbox-img"><img src="' + A.img('s2-p07.jpg') + '" alt="Gift box"></figure>' +
    '</div></section>';
  }

  function studio() {
    return '<section class="section studio"><div class="wrap studio-grid">' +
      '<div class="studio-copy rv"><div class="eyebrow">' + esc(t(K.studioEyebrow)) + '</div><h2 class="display">' + lines(K.studioTitle) + '</h2>' +
      '<p class="lede">' + esc(t(K.studioBody)) + '</p>' +
      '<div class="mini-notes">' + K.studioNotes.map(function (n) { return '<div><b>' + esc(t(n)) + '</b><span>' + esc(t(n.d)) + '</span></div>'; }).join('') + '</div>' +
      '<button class="btn btn-ghost" data-go="/about">' + L('about') + '</button></div>' +
      '<figure class="studio-img rv"><img src="' + A.img('s2-edit.jpg') + '" alt="Wrapping table"></figure>' +
    '</div></section>';
  }

  function journal() {
    return '<section class="wrap section">' + V.sectionHead(t(K.journalEyebrow), t(K.journalTitle), { href: '/journal', label: L('viewAll') }) +
      '<div class="journal-grid">' + cfg.journal.map(function (j, i) {
        return '<article class="journal-card rv"><span class="journal-n">0' + (i + 1) + '</span><h3>' + esc(t(j.t)) + '</h3><p>' + esc(t(j.d)) + '</p></article>';
      }).join('') + '</div></section>';
  }

  function letter() {
    return '<section class="wrap section"><div class="letter rv"><div><h2 class="display">' + esc(t(K.letterTitle)) + '</h2>' +
      '<p>' + esc(t(K.letterBody)) + '</p></div>' +
      '<form class="letter-form" data-news><input class="input" type="email" placeholder="' + L('email') + '" aria-label="' + L('email') + '"><button class="btn" type="submit">' + L('subscribe') + '</button></form></div></section>';
  }

  function home() { return hero() + ticker() + rail() + fresh() + giftBox() + studio() + journal() + letter(); }

  function collectionsPage() {
    return '<section class="wrap page-head"><span class="sticker">' + esc(t(K.railEyebrow)) + '</span><h1 class="display">' + esc(t(K.railTitle)) + '</h1>' +
      '<p class="lede">' + esc(t(cfg.shopLede)) + '</p></section>' +
      '<section class="wrap"><div class="shelf-grid">' + cfg.categories.map(function (c) {
        return '<a class="shelf rv" data-go="/shop/' + c.id + '"><img src="' + A.img(c.img) + '" alt="' + esc(t(c.name)) + '">' +
          '<div><b>' + esc(t(c.name)) + '</b><span>' + A.catalog().filter(function (p) { return p.cat === c.id; }).length + ' items</span></div></a>';
      }).join('') + '</div></section>' + giftBox();
  }

  function journalPage() {
    return '<section class="wrap page-head"><h1 class="display">' + esc(t(K.journalTitle)) + '</h1></section>' +
      '<section class="wrap"><div class="journal-list">' + cfg.journal.map(function (j, i) {
        return '<article class="journal-post rv"><span class="journal-n">0' + (i + 1) + '</span><div><h2>' + esc(t(j.t)) + '</h2><p>' + esc(t(j.d)) + '</p></div></article>';
      }).join('') + '</div></section>';
  }

  function aboutPage() {
    return '<section class="wrap page-head"><h1 class="display">' + lines(K.aboutTitle) + '</h1>' +
      '<p class="lede">' + esc(t(K.aboutLede)) + '</p></section>' +
      '<section class="wrap about-grid"><figure class="rv"><img src="' + A.img('s2-edit.jpg') + '" alt="Wrapping table"></figure>' +
      '<div class="rv"><h2 class="display">How we make things</h2><p>Drawings are made by hand, scanned, then printed in runs of two hundred. Nothing is drop shipped from a catalogue, and nothing is copied from someone else.</p>' +
      '<h2 class="display">What we leave out</h2><p>No plastic sleeves, no invented reviews, no countdown timers. If something sells out, it is because we have to print more.</p>' +
      '<button class="btn" data-go="/shop">' + L('shopAll') + '</button></div></section>';
  }

  function contactPage() {
    return '<section class="wrap page-head"><h1 class="display">' + esc(t(K.contactTitle)) + '</h1><p class="lede">' + esc(t(K.contactLede)) + '</p></section>' +
      '<section class="wrap contact-grid"><form class="contact-form rv" data-contact>' +
      '<label class="field"><span>' + L('name') + '</span><input class="input" name="name" required></label>' +
      '<label class="field"><span>' + L('email') + '</span><input class="input" name="email" type="email" required></label>' +
      '<label class="field"><span>' + esc(t(K.messageLabel)) + '</span><textarea class="input" name="msg" rows="4" required></textarea></label>' +
      '<button class="btn" type="submit">Send</button></form>' +
      '<aside class="contact-side rv"><h3>Studio hours</h3><p>Monday to Friday, 10:00 to 18:00 EET</p>' +
      '<h3>Custom sheets</h3><p>Minimum 50 sheets, two week turnaround.</p>' +
      '<h3>Returns</h3><p>14 days on unopened packs.</p></aside></section>';
  }


  function creditsPage() {
    var ar = A.state.lang === 'ar';
    var rows = (window.PHOTO_CREDITS || []).map(function (c) {
      var label = c.product || (ar ? 'صورة الاستوديو' : 'Studio image');
      return '<li class="credit-row"><span class="credit-file">' + esc(c.file.replace(/\.jpg$/, '')) + '</span>' +
        '<span class="credit-prod">' + esc(label) + '</span>' +
        '<a href="' + esc(c.page) + '" target="_blank" rel="noopener">' + (c.by ? '@' + esc(c.by.replace(/^@/, '')) : 'Unsplash') + '</a></li>';
    }).join('');
    return '<section class="wrap page-head"><h1 class="display">' + (ar ? 'حقوق الصور' : 'Photo credits') + '</h1>' +
      '<p class="lede">' + (ar
        ? 'كل صورة منتج في المتجر صورة حقيقية من Unsplash بترخيص Unsplash: مجانية للاستخدام التجاري وغير التجاري بدون إذن. كل صورة اتاختارت لتطابق المنتج اللي عليها ومخزّنة في الريبو نفسه مش مربوطة من موقع تاني. اسم المصور وصفحة الصورة مذكورين لكل ملف.'
        : 'Every product photo in this store is a real photograph from Unsplash, used under the Unsplash License: free for commercial and non-commercial use, no permission needed. Each photo was chosen to match the product it sits on, and every file is served from this repo rather than hotlinked. Photographer and photo page are listed for each file.') + '</p></section>' +
      '<section class="wrap"><ul class="credits">' + rows + '</ul>' +
      '<p class="fine">' + (ar
        ? 'الصور منقّاة ومقصوصة محليًا. لو صورة اتشالت من Unsplash بتفضل موجودة في الريبو.'
        : 'Images are cropped and compressed locally. If a photo is removed from Unsplash it stays in this repo, so the store keeps working.') + '</p></section>';
  }

  function render(route) {
    var inner;
    switch (route.name) {
      case 'home': inner = home(); break;
      case 'shop': inner = C.shop(route); break;
      case 'p': inner = C.product(route); break;
      case 'cart': inner = C.cart(); break;
      case 'checkout': inner = C.checkout(); break;
      case 'order': inner = C.orderDone(route.param); break;
      case 'wishlist': inner = C.wishlist(); break;
      case 'account': inner = C.account(); break;
      case 'collections': inner = collectionsPage(); break;
      case 'journal': inner = journalPage(); break;
      case 'about': inner = aboutPage(); break;
      case 'contact': inner = contactPage(); break;
      case 'credits': inner = creditsPage(); break;
      default: inner = C.notFound();
    }
    return banner() + V.shell(route, inner);
  }

  V.bindShell(); C.bind();
  document.addEventListener('submit', function (e) {
    if (e.target.matches('[data-contact]')) {
      e.preventDefault();
      A.toast(A.state.lang === 'ar' ? 'تم إرسال رسالتك' : 'Message sent');
      e.target.reset();
    }
  });
  A.mount(render);
})();
