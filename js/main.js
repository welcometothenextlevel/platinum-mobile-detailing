/* Platinum Mobile Detailing — vanilla JS, no dependencies */
(function () {
  'use strict';

  var PHONE_SMS = '+13529498338';
  var PHONE_DISPLAY = '(352) 949-8338';
  var doc = document.documentElement;
  doc.classList.add('js');

  /* iOS / macOS Messages want "&body=", everyone else "?body=" */
  var isApple = /iPhone|iPad|iPod|Macintosh/.test(navigator.userAgent);
  function smsLink(body) {
    return 'sms:' + PHONE_SMS + (body ? (isApple ? '&' : '?') + 'body=' + encodeURIComponent(body) : '');
  }

  /* ---------- Mobile menu ---------- */
  var menuBtn = document.querySelector('.menu-btn');
  var nav = document.getElementById('nav');
  function closeMenu() {
    nav.classList.remove('is-open');
    menuBtn.setAttribute('aria-expanded', 'false');
  }
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) closeMenu(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('is-open')) { closeMenu(); menuBtn.focus(); } });
    window.matchMedia('(min-width: 900px)').addEventListener('change', closeMenu);
  }

  /* ---------- Service card "Get a quote" preselects the service ---------- */
  var serviceSelect = document.getElementById('f-service');
  document.querySelectorAll('[data-service]').forEach(function (a) {
    a.addEventListener('click', function () {
      if (serviceSelect) serviceSelect.value = a.getAttribute('data-service');
    });
  });

  /* ---------- Reveal on scroll ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- Lightbox ---------- */
  var shots = Array.prototype.slice.call(document.querySelectorAll('.shot'));
  var lb = document.getElementById('lightbox');
  var lbImg = document.getElementById('lb-img');
  var lbCap = document.getElementById('lb-cap');
  var lbCount = document.getElementById('lb-count');
  var current = 0;
  var lastFocus = null;

  function show(i) {
    current = (i + shots.length) % shots.length;
    var btn = shots[current];
    var img = btn.querySelector('img');
    var label = btn.getAttribute('data-label');
    lbImg.src = btn.getAttribute('data-full');
    lbImg.alt = img.alt;
    lbCap.textContent = (label ? label + ': ' : '') + img.alt;
    lbCount.textContent = (current + 1) + ' / ' + shots.length;
    // warm the next image
    var nxt = shots[(current + 1) % shots.length];
    if (nxt) { var pre = new Image(); pre.src = nxt.getAttribute('data-full'); }
  }
  function openLb(i) {
    lastFocus = document.activeElement;
    show(i);
    if (typeof lb.showModal === 'function') lb.showModal(); else lb.setAttribute('open', '');
    document.body.classList.add('lb-open');
    lb.querySelector('.lb-close').focus();
  }
  function closeLb() {
    if (typeof lb.close === 'function' && lb.open) lb.close(); else lb.removeAttribute('open');
  }
  if (lb && shots.length) {
    shots.forEach(function (btn, i) { btn.addEventListener('click', function () { openLb(i); }); });
    lb.querySelector('.lb-close').addEventListener('click', closeLb);
    lb.querySelector('.lb-prev').addEventListener('click', function () { show(current - 1); });
    lb.querySelector('.lb-next').addEventListener('click', function () { show(current + 1); });
    lb.addEventListener('close', function () {
      document.body.classList.remove('lb-open');
      if (lastFocus) lastFocus.focus();
    });
    // click on the dark area (not the photo or a button) closes
    lb.addEventListener('click', function (e) {
      if (e.target === lb || e.target.classList.contains('lb-inner') || e.target.classList.contains('lb-figure')) closeLb();
    });
    lb.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); show(current - 1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); show(current + 1); }
    });
    // swipe
    var x0 = null, y0 = null;
    lb.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
    lb.addEventListener('touchend', function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) show(current + (dx < 0 ? 1 : -1));
      x0 = y0 = null;
    }, { passive: true });
  }

  /* ---------- Quote form -> prefilled SMS ---------- */
  var form = document.getElementById('quote-form');
  if (!form) return;
  var errBox = document.getElementById('form-error');
  var done = document.getElementById('form-done');
  var preview = document.getElementById('msg-preview');
  var copyBtn = document.getElementById('copy-btn');
  var smsAgain = document.getElementById('sms-again');
  var dateInput = document.getElementById('f-date');
  var message = '';

  // no past dates
  if (dateInput) {
    var t = new Date();
    dateInput.min = t.getFullYear() + '-' + String(t.getMonth() + 1).padStart(2, '0') + '-' + String(t.getDate()).padStart(2, '0');
  }

  function niceDate(v) {
    if (!v) return '';
    var p = v.split('-');
    var d = new Date(+p[0], +p[1] - 1, +p[2]);
    return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
  }

  function buildMessage(data) {
    var lines = [
      'Hi Platinum Mobile Detailing, I would like a free quote.',
      '',
      'Name: ' + data.name,
      'Phone: ' + data.phone,
      'Vehicle: ' + data.vehicle,
      'Service: ' + data.service
    ];
    if (data.date) lines.push('Preferred date: ' + niceDate(data.date));
    if (data.message) lines.push('', data.message);
    return lines.join('\n');
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var required = ['name', 'phone', 'vehicle', 'service'];
    var labels = { name: 'your name', phone: 'your phone number', vehicle: 'your vehicle', service: 'a service' };
    var missing = [];
    form.querySelectorAll('.field').forEach(function (f) { f.classList.remove('invalid'); });
    required.forEach(function (n) {
      var el = form.elements[n];
      if (!el.value.trim()) { missing.push(n); el.closest('.field').classList.add('invalid'); el.setAttribute('aria-invalid', 'true'); }
      else el.removeAttribute('aria-invalid');
    });
    var phoneEl = form.elements.phone;
    if (phoneEl.value.trim() && phoneEl.value.replace(/\D/g, '').length < 10) {
      missing.push('phone');
      phoneEl.closest('.field').classList.add('invalid');
      phoneEl.setAttribute('aria-invalid', 'true');
      labels.phone = 'a full phone number';
    }
    if (missing.length) {
      errBox.textContent = 'Please add ' + missing.map(function (n) { return labels[n]; }).join(', ') + '.';
      errBox.hidden = false;
      form.elements[missing[0]].focus();
      return;
    }
    errBox.hidden = true;

    message = buildMessage({
      name: form.elements.name.value.trim(),
      phone: form.elements.phone.value.trim(),
      vehicle: form.elements.vehicle.value.trim(),
      service: form.elements.service.value,
      date: form.elements.date.value,
      message: form.elements.message.value.trim()
    });
    var link = smsLink(message);
    preview.textContent = message;
    smsAgain.href = link;
    done.hidden = false;
    done.querySelector('.done-title').focus({ preventScroll: true });
    done.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    window.location.href = link;
  });

  /* Plain "Text us" links get the right separator too (no body). */
  document.querySelectorAll('a[data-sms]').forEach(function (a) { a.href = smsLink(''); });

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise(function (resolve, reject) {
      var ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', '');
      ta.style.position = 'fixed'; ta.style.top = '0'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select(); ta.setSelectionRange(0, text.length);
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
      document.body.removeChild(ta);
      ok ? resolve() : reject();
    });
  }
  copyBtn.addEventListener('click', function () {
    var span = copyBtn.querySelector('span');
    copyText(message).then(function () {
      span.textContent = 'Copied. Paste it in a text to ' + PHONE_DISPLAY;
    }, function () {
      span.textContent = 'Copy failed. Select the text above';
    });
    setTimeout(function () { span.textContent = 'Copy message'; }, 4000);
  });
})();
