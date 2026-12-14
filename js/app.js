/* Antonette portfolio interactions — no build tools or dependencies required. */
(function () {
  'use strict';
  window.__acReady = true; // tells the failsafe in index.html that this script started

  var $ = function (selector, context) { return (context || document).querySelector(selector); };
  var $$ = function (selector, context) { return Array.prototype.slice.call((context || document).querySelectorAll(selector)); };
  var root = document.documentElement;
  var mql = function (query) { return window.matchMedia ? window.matchMedia(query) : { matches: false }; };
  var motionQuery = mql('(prefers-reduced-motion: reduce)');
  var finePointer = mql('(hover: hover) and (pointer: fine)').matches;
  var reduced = function () { return root.classList.contains('calm'); };
  var storage = {
    get: function (key) { try { return localStorage.getItem(key); } catch (error) { return null; } },
    set: function (key, value) { try { localStorage.setItem(key, value); } catch (error) { /* Storage can be disabled. */ } }
  };
  function clamp(value, min, max) { return Math.min(max, Math.max(min, value)); }

  /* ------------------------------------------------------------------ Language */
  var TL = {"My capabilities": "Aking mga kakayahan", "What I Can Do": "Ano'ng Kaya Kong Gawin", "I combine patience, strong communication, and good organization to support learners, keep records in order, and get everyday digital tasks done.": "Pinagsasama ko ang pasensya, mahusay na komunikasyon, at maayos na pag-oorganisa para suportahan ang mga mag-aaral, mapanatiling maayos ang mga talaan, at maisagawa ang mga pang-araw-araw na digital na gawain.", "Teaching & learning support": "Pagtuturo at suporta sa pag-aaral", "Admin & digital support": "Admin at digital na suporta", "Sharing what I know and helping others learn. I enjoy working with kids and want to support a welcoming and supportive learning environment.": "Ibinabahagi ko ang aking nalalaman at tinutulungan ang iba na matuto. Nasisiyahan akong makasama ang mga bata at nais kong suportahan ang isang magiliw at sumusuportang kapaligiran sa pag-aaral.", "Handling administrative duties, filing records, organizing paperwork and documents, encoding data, and offering general support.": "Pamamahala ng mga gawaing administratibo, pag-file ng mga talaan, pag-aayos ng papeles at dokumento, pag-encode ng datos, at pagbibigay ng pangkalahatang suporta.", "About me": "Tungkol sa akin", "Responsible. Patient. Driven.": "Responsable. Matiyaga. Determinado.", "Course": "Kurso", "Year": "Taon", "Based in": "Nakabase sa", "3rd year": "Ika-3 taon", "I am a third-year student of mechanical engineering who is responsible, patient, and driven. I have strong interpersonal and communication skills. I enjoy working with kids and have a sincere interest in teaching. I'm ready to impart my knowledge, help others learn, and support a welcoming and supportive learning environment. In addition, I can manage administrative duties, file records, organize paperwork and documents, encode data, and offer general support. I know how to use Canva and Microsoft Office programs, and I have a basic understanding of photo and video editing. I am well-organized, flexible, meticulous, and a quick learner who is constantly eager to expand my knowledge and acquire new experiences.": "Ako ay isang third-year na mag-aaral ng mechanical engineering na responsable, matiyaga, at determinado. Mahusay ako sa pakikipagkapwa at komunikasyon. Nasisiyahan akong makasama ang mga bata at taos-puso ang interes ko sa pagtuturo. Handa akong ibahagi ang aking kaalaman, tulungan ang iba na matuto, at suportahan ang isang magiliw at sumusuportang kapaligiran sa pag-aaral. Bukod dito, kaya kong humawak ng mga gawaing administratibo, mag-file ng mga talaan, mag-ayos ng papeles at dokumento, mag-encode ng datos, at magbigay ng pangkalahatang suporta. Marunong akong gumamit ng Canva at ng mga programa ng Microsoft Office, at may batayang kaalaman ako sa pag-edit ng litrato at video. Ako ay maayos, flexible, maingat, at mabilis matuto, at lagi akong sabik na palawakin ang aking kaalaman at magkaroon ng mga bagong karanasan.", "Want to know more about me?": "Gusto mo pa akong makilala?", "View my resume": "Tingnan ang resume ko", "Currently": "Sa kasalukuyan", "Studying": "Nag-aaral", "Learning": "Natututo", "Canva, photo & video editing": "Canva, pag-edit ng litrato at video", "Enjoying": "Nasisiyahan sa", "Teaching & working with kids": "Pagtuturo at pakikipagtrabaho sa mga bata", "TRAIT": "KATANGIAN", "Responsible": "Responsable", "Patient": "Matiyaga", "Driven": "Determinado", "Well-organized": "Maayos", "Flexible": "Flexible", "Meticulous": "Maingat", "Quick learner": "Mabilis matuto", "Tap the cards": "Pindutin ang mga card", "Growth & experience": "Paglago at karanasan", "Experience": "Karanasan", "Work immersion": "Work immersion", "During my Senior High School work immersion, I developed my communication, teamwork, organizational, and time-management skills while completing assigned tasks, giving me real-world experience.": "Sa aking Senior High School work immersion, nahasa ko ang aking komunikasyon, pagtutulungan, pag-oorganisa, at pamamahala ng oras habang tinatapos ang mga ibinigay na gawain, na nagbigay sa akin ng tunay na karanasan sa trabaho.", "What I developed": "Mga nahasa ko", "Communication": "Komunikasyon", "Teamwork": "Pagtutulungan", "Organizational skills": "Kasanayan sa pag-oorganisa", "Time management": "Pamamahala ng oras", "Self-learning": "Sariling pag-aaral", "Ongoing": "Patuloy", "Online tutorials & learning materials": "Mga online tutorial at learning material", "I constantly broaden my knowledge through online tutorials and learning materials, which enable me to acquire fundamental skills in Canva, photo and video editing, Microsoft Word, PowerPoint, document organization, and administrative support.": "Patuloy kong pinalalawak ang aking kaalaman sa pamamagitan ng mga online tutorial at learning material, na nagbigay-daan sa akin na matutuhan ang mga pangunahing kasanayan sa Canva, pag-edit ng litrato at video, Microsoft Word, PowerPoint, pag-oorganisa ng dokumento, at administratibong suporta.", "As a result of these experiences, I've become more responsible, flexible, meticulous, and eager to pick up new abilities and take on new tasks.": "Dahil sa mga karanasang ito, mas naging responsable, flexible, maingat, at sabik akong matuto ng mga bagong kakayahan at tumanggap ng mga bagong gawain.", "What I picked up": "Mga natutunan ko", "Photo & video editing": "Pag-edit ng litrato at video", "Document organization": "Pag-oorganisa ng dokumento", "Administrative support": "Administratibong suporta", "Academic background": "Pinag-aralan", "Education": "Edukasyon", "Currently studying": "Kasalukuyang nag-aaral", "Get in touch": "Makipag-ugnayan", "Let's": "Tara,", "Work": "Mag-usap", "Together": "Tayo", "Ready to learn, help, and contribute.": "Handang matuto, tumulong, at mag-ambag.", "I'm open to opportunities where I can share what I know, support learners, and help with administrative and digital tasks.": "Bukas ako sa mga oportunidad kung saan maibabahagi ko ang aking nalalaman, masusuportahan ang mga mag-aaral, at makakatulong sa mga gawaing administratibo at digital.", "View my resume →": "Tingnan ang resume ko →", "Download PDF ↓": "I-download ang PDF ↓", "Phone": "Telepono", "Email": "Email", "Address": "Tirahan", "Your name": "Iyong pangalan", "Your email": "Iyong email", "Message": "Mensahe", "Send me a message →": "Padalhan ako ng mensahe →", "Hire Me": "Kontakin Ako", "Back to top ↑": "Bumalik sa taas ↑", "Mechanical Engineering student · Palawan": "Mag-aaral ng Mechanical Engineering · Palawan", "Copied: ": "Kinopya: ", "Selected. Press copy on your keyboard": "Napili na. Pindutin ang copy sa keyboard mo", "Please fill in your name, a valid email, and a message.": "Pakisulat ang iyong pangalan, tamang email, at mensahe.", "Sending…": "Ipinapadala…", "Message sent. Thank you!": "Naipadala na ang mensahe. Salamat!", "Could not send from here. Your email app should open with your message ready. If it does not, copy my email above.": "Hindi maipadala mula rito. Dapat magbukas ang email app mo na handa na ang mensahe. Kung hindi, kopyahin ang email ko sa itaas."};
  TL['Open to opportunities']='Bukas sa oportunidad';TL['View Resume']='Tingnan ang Resume';
  TL['Tap or swipe the cards'] = 'Pindutin o i-swipe ang mga card';
  TL['Please enter your name.'] = 'Pakisulat ang iyong pangalan.';
  TL['Please enter a valid email address.'] = 'Pakisulat ang tamang email address.';
  TL['Please write a message.'] = 'Pakisulat ang iyong mensahe.';
  TL['You appear to be offline. Opening your email app instead.'] = 'Mukhang offline ka. Bubuksan na lang ang email app mo.';
  TL['Resume preview could not load. Opening the PDF instead.'] = 'Hindi ma-load ang preview ng resume. Bubuksan ang PDF.';
  delete TL['Tap the cards'];

  /* [English, Tagalog] pairs for screen-reader labels. */
  var LABEL = {
    lang: ['Switch language, English or Tagalog', 'Palitan ang wika, English o Tagalog'],
    toDark: ['Switch to dark theme', 'Lumipat sa dark na tema'],
    toLight: ['Switch to light theme', 'Lumipat sa light na tema'],
    menuOpen: ['Open menu', 'Buksan ang menu'],
    menuClose: ['Close menu', 'Isara ang menu'],
    brand: ['Antonette, back to top', 'Antonette, bumalik sa taas'],
    navMain: ['Main', 'Pangunahin'],
    phone: ['Copy phone number', 'Kopyahin ang numero ng telepono'],
    mail: ['Copy email address', 'Kopyahin ang email address'],
    stack: ['Personal traits. Press to show the next one', 'Mga katangian. Pindutin para sa susunod'],
    close: ['Close resume', 'Isara ang resume'],
    dialog: ['Resume preview', 'Preview ng resume'],
    resumeAlt: ['Resume of Antonette Lee D. Castillo', 'Resume ni Antonette Lee D. Castillo'],
    top: ['Back to top', 'Bumalik sa taas'],
    title: ['Antonette Castillo portfolio', 'Portfolio ni Antonette Castillo']
  };

  var lang = 'en';
  var nodes = [];
  function normalise(value) { return value.replace(/\s+/g, ' ').trim(); }
  var seen = {};
  $$('body *').forEach(function (element) {
    if (element.children.length || (element.closest('script,style,svg,.ticker,.lb') && !element.closest('.lb-dl'))) return;
    var typed = element.hasAttribute('data-type');
    var english = typed ? element.getAttribute('data-type') : normalise(element.textContent);
    var tagalog = element.getAttribute('data-tl') || TL[english];
    if (!tagalog) return;
    seen[english] = true;
    nodes.push({ element: element, english: typed ? english : element.textContent, tagalog: tagalog, typed: typed });
  });
  var runtimeKeys = ['Copied: ', 'Selected. Press copy on your keyboard', 'Please fill in your name, a valid email, and a message.', 'Please enter your name.', 'Please enter a valid email address.', 'Please write a message.', 'Sending…', 'Message sent. Thank you!', 'Could not send from here. Your email app should open with your message ready. If it does not, copy my email above.', 'You appear to be offline. Opening your email app instead.', 'Resume preview could not load. Opening the PDF instead.', 'Download PDF ↓'];
  window.__tlMiss = Object.keys(TL).filter(function (key) { return !seen[key] && runtimeKeys.indexOf(key) < 0; });

  function pick(pair) { return lang === 'tl' ? pair[1] : pair[0]; }
  function translate(value) { return lang === 'tl' && TL[value] ? TL[value] : value; }
  function setAttr(selector, attribute, pair) { var el = $(selector); if (el) el.setAttribute(attribute, pick(pair)); }

  function currentTheme() {
    return root.getAttribute('data-theme') || (mql('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  }
  var nav = $('#nav');
  var menuButton = $('#menu');
  function refreshLabels() {
    setAttr('#lang', 'aria-label', LABEL.lang);
    setAttr('#theme', 'aria-label', currentTheme() === 'dark' ? LABEL.toLight : LABEL.toDark);
    if (menuButton) menuButton.setAttribute('aria-label', pick(nav && nav.classList.contains('open') ? LABEL.menuClose : LABEL.menuOpen));
    setAttr('.brand', 'aria-label', LABEL.brand);
    setAttr('#nav', 'aria-label', LABEL.navMain);
    setAttr('[data-copy="#c-phone"]', 'aria-label', LABEL.phone);
    setAttr('[data-copy="#c-mail"]', 'aria-label', LABEL.mail);
    setAttr('#stack', 'aria-label', LABEL.stack);
    setAttr('#lbx', 'aria-label', LABEL.close);
    setAttr('#lb', 'aria-label', LABEL.dialog);
    setAttr('#lbimg', 'alt', LABEL.resumeAlt);
    setAttr('#totop', 'aria-label', LABEL.top);
    document.title = pick(LABEL.title);
  }

  var formNote = $('#f-note');
  var noteKey = '';
  var noteKind = '';
  function setFormNote(key, kind) {
    noteKey = key || '';
    noteKind = kind || '';
    if (!formNote) return;
    formNote.textContent = noteKey ? translate(noteKey) : '';
    formNote.className = 'form-note' + (noteKind ? ' ' + noteKind : '');
  }

  function applyLanguage(nextLanguage) {
    lang = nextLanguage;
    root.lang = lang === 'tl' ? 'fil' : 'en';
    nodes.forEach(function (node) {
      var text = lang === 'tl' ? node.tagalog : node.english;
      if (node.typed && typeTimers.has(node.element)) { window.clearInterval(typeTimers.get(node.element)); typeTimers.delete(node.element); node.element.classList.remove('typing'); }
      node.element.textContent = text;
      if (node.typed) node.element.setAttribute('aria-label', text);
    });
    $$('#lang span').forEach(function (span, index) {
      span.classList.toggle('on', (index === 1) === (lang === 'tl'));
    });
    var langButton = $('#lang');
    if (langButton) langButton.setAttribute('aria-pressed', lang === 'tl' ? 'true' : 'false');
    var mega = $('#mega');
    if (mega) mega.setAttribute('aria-label', lang === 'tl' ? 'Tara, mag-usap tayo' : "Let's work together");
    if (noteKey) setFormNote(noteKey, noteKind);
    refreshLabels();
    if (typeof paintMotion === 'function') paintMotion();
    announceStack(false);
    storage.set('ac-lang', lang);
  }
  var languageButton = $('#lang');
  if (languageButton) {
    languageButton.addEventListener('click', function () { applyLanguage(lang === 'tl' ? 'en' : 'tl'); });
  }

  /* ------------------------------------------------------------------ Theme */
  function setTheme(theme) {
    root.setAttribute('data-theme', theme);
    storage.set('ac-theme', theme);
    refreshLabels();
  }
  var themeButton = $('#theme');
  if (themeButton) {
    themeButton.addEventListener('click', function () {
      var next = currentTheme() === 'dark' ? 'light' : 'dark';
      if (document.startViewTransition && !reduced()) document.startViewTransition(function () { setTheme(next); });
      else setTheme(next);
    });
  }
  (function () {
    var scheme = mql('(prefers-color-scheme: dark)');
    var onChange = function () { refreshLabels(); };
    if (scheme.addEventListener) scheme.addEventListener('change', onChange);
    else if (scheme.addListener) scheme.addListener(onChange);
  })();

  /* ------------------------------------------------------------------ Mobile navigation */
  var menuOpenedAt = 0;
  function closeMenu(returnFocus) {
    if (!nav || !menuButton) return;
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    refreshLabels();
    if (returnFocus) menuButton.focus();
  }
  function openMenu() {
    if (!nav || !menuButton) return;
    nav.classList.add('open');
    menuButton.setAttribute('aria-expanded', 'true');
    menuOpenedAt = window.pageYOffset;
    refreshLabels();
  }
  if (nav && menuButton) {
    menuButton.addEventListener('click', function () {
      if (nav.classList.contains('open')) closeMenu(false); else openMenu();
    });
    $$('#links a, .nav .pill, .brand').forEach(function (link) {
      link.addEventListener('click', function () { closeMenu(false); });
    });
    document.addEventListener('click', function (event) {
      if (nav.classList.contains('open') && !nav.contains(event.target)) closeMenu(false);
    });
  }

  /* ------------------------------------------------------------------ Hero pointer parallax + cursor glow (desktop only) */
  var hero = $('#home');
  var portrait = $('#portrait');
  var glow = $('#glow');
  if (finePointer) {
    var pointerFrame = 0;
    var pointerX = 0;
    var pointerY = 0;
    var heroPointerX = 0;
    var overHero = false;
    var paintPointer = function () {
      pointerFrame = 0;
      if (reduced()) { if (portrait) portrait.style.setProperty('--mx', '0px'); return; }
      if (glow) glow.style.transform = 'translate3d(' + Math.round(pointerX - 210) + 'px,' + Math.round(pointerY - 210) + 'px,0)';
      if (portrait && overHero) {
        var rect = hero.getBoundingClientRect();
        var x = (heroPointerX - rect.left) / Math.max(rect.width, 1) - 0.5;
        portrait.style.setProperty('--mx', (x * -10).toFixed(1) + 'px');
      }
    };
    var queuePointer = function () { if (!pointerFrame) pointerFrame = requestAnimationFrame(paintPointer); };
    window.addEventListener('pointermove', function (event) {
      if (event.pointerType && event.pointerType !== 'mouse' && event.pointerType !== 'pen') return;
      pointerX = event.clientX;
      pointerY = event.clientY;
      if (glow) glow.classList.add('on');
      queuePointer();
    }, { passive: true });
    document.documentElement.addEventListener('pointerleave', function () { if (glow) glow.classList.remove('on'); });
    if (hero && portrait) {
      hero.addEventListener('pointermove', function (event) { overHero = true; heroPointerX = event.clientX; queuePointer(); }, { passive: true });
      hero.addEventListener('pointerleave', function () { overHero = false; portrait.style.setProperty('--mx', '0px'); });
    }
  }

  /* ------------------------------------------------------------------ Scroll reveal */
  function reveal(element) {
    if (element.classList.contains('in')) return;
    element.classList.add('in');
    // After the entrance finishes, drop the reveal rules so hover and tilt transitions work normally.
    window.setTimeout(function () { element.classList.add('done'); }, 1200);
  }
  var revealTargets = $$('.reveal, #mega');
  if ('IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        reveal(entry.target);
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: 0.06, rootMargin: '0px 0px -3% 0px' });
    revealTargets.forEach(function (element) { revealObserver.observe(element); });
  } else {
    revealTargets.forEach(function (element) { element.classList.add('in', 'done'); });
  }

  /* Keep the marquee, ticker and hero loops from animating while off screen. */
  if ('IntersectionObserver' in window) {
    var motionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) { entry.target.classList.toggle('off', !entry.isIntersecting); });
    });
    if (hero) motionObserver.observe(hero);
    var ticker = $('.ticker');
    if (ticker) motionObserver.observe(ticker);
  }

  /* ------------------------------------------------------------------ Name loop safety net
     Normally the CSS animation moves the big outlined name. If the browser, a battery saver or an extension
     blocks CSS animations, this detects that it is standing still and moves it with JavaScript instead. */
  (function () {
    var track = $('.track');
    if (!track || !hero) return;
    function transformNow() { return getComputedStyle(track).transform; }
    window.setTimeout(function () {
      var before = transformNow();
      window.setTimeout(function () {
        if (hero.classList.contains('off') || transformNow() !== before) return; // it is moving, nothing to do
        track.style.animation = 'none';
        var x = 0;
        var last = performance.now();
        var speed = 105; // pixels per second, close to the CSS speed
        (function step(now) {
          var half = track.scrollWidth / 2;
          if (!hero.classList.contains('off') && half > 0) {
            x = (x + speed * Math.min(now - last, 100) / 1000) % half;
            track.style.transform = 'translate3d(' + (-x).toFixed(1) + 'px,0,0)';
          }
          last = now;
          requestAnimationFrame(step);
        })(last);
      }, 500);
    }, 1200);
  })();

  /* ------------------------------------------------------------------ One scroll loop: progress bar, active section, back-to-top, hero drift, menu */
  var progressBar = $('#prog');
  var toTop = $('#totop');
  var marquee = $('#mq');
  var navLinks = $$('#links a[data-s]');
  var sections = ['skills', 'about', 'experience', 'education', 'contact'].map(function (id) { return document.getElementById(id); }).filter(Boolean);
  var driftHero = finePointer && !!marquee;
  var activeId = null;
  var scrollQueued = false;
  var toTopShown = false;
  function updateScroll() {
    scrollQueued = false;
    var y = window.pageYOffset || 0;
    var vh = window.innerHeight || 1;
    var full = root.scrollHeight;
    var current = null;
    var line = vh * 0.35;
    for (var i = 0; i < sections.length; i++) {
      if (sections[i].getBoundingClientRect().top <= line) current = sections[i].id;
    }
    if (y + vh >= full - 4) current = 'contact';
    if (y < 80) current = null;

    var max = full - vh;
    if (progressBar) progressBar.style.transform = 'scaleX(' + (max > 0 ? clamp(y / max, 0, 1).toFixed(4) : 0) + ')';
    if (current !== activeId) {
      activeId = current;
      navLinks.forEach(function (link) {
        var on = link.getAttribute('data-s') === current;
        link.classList.toggle('active', on);
        if (on) link.setAttribute('aria-current', 'true'); else link.removeAttribute('aria-current');
      });
    }
    // On phones the button would sit on top of the full-width contact buttons, and the footer already has a link.
    var show = y > vh * 0.8 && !(current === 'contact' && window.innerWidth <= 700);
    if (toTop && show !== toTopShown) {
      toTopShown = show;
      toTop.classList.toggle('show', show);
      toTop.tabIndex = show ? 0 : -1;
    }
    if (driftHero && !reduced() && hero && y < hero.offsetHeight + 40) marquee.style.transform = 'translate3d(' + (-y * 0.16).toFixed(1) + 'px,0,0)';
    if (nav && nav.classList.contains('open') && Math.abs(y - menuOpenedAt) > 80) closeMenu(false);
  }
  function queueScroll() { if (!scrollQueued) { scrollQueued = true; requestAnimationFrame(updateScroll); } }
  window.addEventListener('scroll', queueScroll, { passive: true });
  window.addEventListener('resize', function () {
    if (window.innerWidth > 860) closeMenu(false);
    queueScroll();
  }, { passive: true });
  window.addEventListener('load', queueScroll);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(queueScroll);
  if (toTop) toTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: reduced() ? 'auto' : 'smooth' }); });
  updateScroll();

  /* ------------------------------------------------------------------ Trait card stack: tap, swipe, drag or arrow keys */
  var stack = $('#stack');
  var announceStack = function () {};
  if (stack) {
    var cards = $$('.tcard', stack);
    var counter = $('#stack-count');
    var live = $('#stack-live');
    var order = cards.map(function (_, index) { return index; });
    var positions = [
      { x: 0, y: 0, r: -2, s: 1 },
      { x: 10, y: -8, r: 2, s: 0.97 },
      { x: -8, y: -15, r: -1, s: 0.94 },
      { x: 6, y: -22, r: 1.5, s: 0.91 }
    ];
    var stackBusy = false;
    var stackTimer = 0;
    function layoutCards() {
      order.forEach(function (cardIndex, position) {
        var card = cards[cardIndex];
        var offset = positions[Math.min(position, positions.length - 1)];
        card.style.zIndex = String(100 - position);
        card.style.opacity = position < positions.length ? '1' : '0';
        card.style.transform = 'translate(' + offset.x + 'px,' + offset.y + 'px) rotate(' + offset.r + 'deg) scale(' + offset.s + ')';
        card.setAttribute('aria-hidden', position < positions.length ? 'false' : 'true');
      });
      if (counter) counter.textContent = (order[0] + 1) + ' / ' + cards.length;
    }
    announceStack = function (speak) {
      if (!live || speak === false) return;
      var word = $('b', cards[order[0]]);
      live.textContent = (word ? word.textContent : '') + ', ' + (order[0] + 1) + ' / ' + cards.length;
    };
    function flingCard(direction) {
      if (stackBusy || !cards.length) return;
      stackBusy = true;
      var first = cards[order[0]];
      first.style.transform = 'translate(' + (direction * 130) + '%, 20px) rotate(' + (direction * 16) + 'deg)';
      first.style.opacity = '0';
      window.clearTimeout(stackTimer);
      stackTimer = window.setTimeout(function () {
        order.push(order.shift());
        layoutCards();
        announceStack(true);
        stackBusy = false;
      }, reduced() ? 0 : 220);
    }
    function previousCard() {
      if (stackBusy) return;
      order.unshift(order.pop());
      layoutCards();
      announceStack(true);
    }
    layoutCards();

    var dragging = false;
    var dragged = false;
    var startX = 0;
    var startY = 0;
    var deltaX = 0;
    var startTime = 0;
    stack.addEventListener('pointerdown', function (event) {
      if (stackBusy || (event.pointerType === 'mouse' && event.button !== 0)) return;
      dragging = true;
      dragged = false;
      deltaX = 0;
      startX = event.clientX;
      startY = event.clientY;
      startTime = Date.now();
      try { stack.setPointerCapture(event.pointerId); } catch (error) { /* ignore */ }
    });
    stack.addEventListener('pointermove', function (event) {
      if (!dragging) return;
      deltaX = event.clientX - startX;
      var deltaY = event.clientY - startY;
      if (!dragged && Math.abs(deltaX) > 6 && Math.abs(deltaX) > Math.abs(deltaY)) {
        dragged = true;
        stack.classList.add('drag');
      }
      if (dragged) {
        var top = cards[order[0]];
        top.style.transform = 'translate(' + deltaX + 'px,' + (Math.abs(deltaX) * 0.08) + 'px) rotate(' + (deltaX / 14) + 'deg)';
      }
    });
    function finishDrag(event) {
      if (!dragging) return;
      dragging = false;
      stack.classList.remove('drag');
      try { stack.releasePointerCapture(event.pointerId); } catch (error) { /* ignore */ }
      var speed = Math.abs(deltaX) / Math.max(Date.now() - startTime, 1);
      if (event.type === 'pointercancel') { layoutCards(); return; }
      if (dragged) {
        if (Math.abs(deltaX) > 70 || speed > 0.5) flingCard(deltaX > 0 ? 1 : -1);
        else layoutCards();
      } else {
        flingCard(1); // plain tap
      }
    }
    stack.addEventListener('pointerup', finishDrag);
    stack.addEventListener('pointercancel', finishDrag);
    stack.addEventListener('click', function (event) {
      if (event.detail === 0) flingCard(1); // keyboard activation (Enter / Space); pointer taps are handled above
    });
    stack.addEventListener('keydown', function (event) {
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') { event.preventDefault(); flingCard(1); }
      else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') { event.preventDefault(); previousCard(); }
    });
  }

  /* ------------------------------------------------------------------ Contact form (FormSubmit online, mailto fallback) */
  var form = $('#form');
  var sendButton = $('#f-send');
  var emailAddress = 'castilloantonettelee@gmail.com';
  function openMailApp(name, email, message) {
    var subject = encodeURIComponent('Portfolio message from ' + name);
    var body = encodeURIComponent(message + '\n\n' + name + ' (' + email + ')');
    window.location.href = 'mailto:' + emailAddress + '?subject=' + subject + '&body=' + body;
  }
  if (form && sendButton) {
    var fieldName = $('#f-name', form);
    var fieldEmail = $('#f-email', form);
    var fieldMessage = $('#f-msg', form);
    [fieldName, fieldEmail, fieldMessage].forEach(function (field) {
      field.addEventListener('input', function () {
        field.removeAttribute('aria-invalid');
        if (noteKind === 'err') setFormNote('', '');
      });
    });
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      if (sendButton.disabled) return;
      var name = fieldName.value.trim();
      var email = fieldEmail.value.trim();
      var message = fieldMessage.value.trim();
      var honeypot = $('input[name="_honey"]', form);
      if (honeypot && honeypot.value) { setFormNote('Message sent. Thank you!', 'ok'); return; }

      var problems = [];
      var messages = [];
      if (!name) { problems.push(fieldName); messages.push('Please enter your name.'); }
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { problems.push(fieldEmail); messages.push('Please enter a valid email address.'); }
      if (!message) { problems.push(fieldMessage); messages.push('Please write a message.'); }
      [fieldName, fieldEmail, fieldMessage].forEach(function (field) {
        if (problems.indexOf(field) >= 0) field.setAttribute('aria-invalid', 'true'); else field.removeAttribute('aria-invalid');
      });
      if (problems.length) {
        setFormNote(problems.length > 1 ? 'Please fill in your name, a valid email, and a message.' : messages[0], 'err');
        problems[0].focus();
        return;
      }
      if (navigator.onLine === false) {
        setFormNote('You appear to be offline. Opening your email app instead.', 'err');
        openMailApp(name, email, message);
        return;
      }

      sendButton.disabled = true;
      sendButton.setAttribute('aria-busy', 'true');
      setFormNote('Sending…', '');
      var controller = ('AbortController' in window) ? new AbortController() : null;
      var timeout = window.setTimeout(function () { if (controller) controller.abort(); }, 12000);
      function finish() {
        window.clearTimeout(timeout);
        sendButton.disabled = false;
        sendButton.removeAttribute('aria-busy');
      }
      fetch('https://formsubmit.co/ajax/' + emailAddress, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({ name: name, email: email, message: message, _subject: 'Portfolio message from ' + name, _replyto: email, _template: 'box' }),
        signal: controller ? controller.signal : undefined
      })
        .then(function (response) {
          if (!response.ok) throw new Error('Network response was not successful.');
          return response.json();
        })
        .then(function (result) {
          if (!result || (result.success !== true && result.success !== 'true')) throw new Error('Form service did not confirm the message.');
          finish();
          setFormNote('Message sent. Thank you!', 'ok');
          form.reset();
        })
        .catch(function () {
          finish();
          setFormNote('Could not send from here. Your email app should open with your message ready. If it does not, copy my email above.', 'err');
          openMailApp(name, email, message);
        });
    });
  }

  /* ------------------------------------------------------------------ Copy contact details */
  var toast = $('#toast');
  var toastTimer;
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { toast.classList.remove('show'); }, 2200);
  }
  function fallbackCopy(text) {
    var field = document.createElement('textarea');
    field.value = text;
    field.setAttribute('readonly', '');
    field.style.cssText = 'position:fixed;top:0;left:0;opacity:0;font-size:16px';
    document.body.appendChild(field);
    field.select();
    try { field.setSelectionRange(0, text.length); } catch (error) { /* ignore */ }
    var copied = false;
    try { copied = document.execCommand('copy'); } catch (error) { copied = false; }
    field.remove();
    return copied;
  }
  $$('.copy').forEach(function (button) {
    button.addEventListener('click', function () {
      var target = $(button.getAttribute('data-copy'));
      if (!target) return;
      var text = target.textContent.trim();
      function success() {
        button.classList.add('done');
        showToast(translate('Copied: ') + text);
        window.setTimeout(function () { button.classList.remove('done'); }, 1400);
      }
      function failure() { showToast(translate('Selected. Press copy on your keyboard')); }
      if (navigator.clipboard && navigator.clipboard.writeText && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(success, function () { if (fallbackCopy(text)) success(); else failure(); });
      } else if (fallbackCopy(text)) {
        success();
      } else {
        failure();
      }
    });
  });

  /* ------------------------------------------------------------------ Resume preview */
  var lightbox = $('#lb');
  var lightboxImage = $('#lbimg');
  var closeButton = $('#lbx');
  var previousFocus = null;
  var pushedState = false;
  var behind = [$('#nav'), $('#main-content'), $('.foot'), $('#totop'), $('.skip-link')].filter(Boolean);
  function setBackgroundInert(on) {
    behind.forEach(function (element) { if (on) element.setAttribute('inert', ''); else element.removeAttribute('inert'); });
  }
  function loadResumePreview() {
    if (!lightboxImage || lightboxImage.getAttribute('src')) return;
    if (lightbox) lightbox.classList.add('loading');
    lightboxImage.addEventListener('load', function () { if (lightbox) lightbox.classList.remove('loading'); }, { once: true });
    lightboxImage.addEventListener('error', function () {
      if (lightbox) lightbox.classList.remove('loading');
      lightboxImage.removeAttribute('src');
      showToast(translate('Resume preview could not load. Opening the PDF instead.'));
      closeLightbox(true);
      window.open('Antonette-Castillo-Resume.pdf', '_blank', 'noopener');
    }, { once: true });
    lightboxImage.src = lightboxImage.getAttribute('data-src');
  }
  function openLightbox(event) {
    if (!lightbox || lightbox.classList.contains('open')) return;
    previousFocus = event && event.currentTarget ? event.currentTarget : document.activeElement;
    loadResumePreview();
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    // Keep the page from jumping sideways when the scrollbar disappears (Windows / Linux).
    root.style.setProperty('--sbw', Math.max(0, window.innerWidth - root.clientWidth) + 'px');
    document.body.classList.add('dialog-open');
    setBackgroundInert(true);
    lightbox.scrollTop = 0;
    if (closeButton) closeButton.focus({ preventScroll: true });
    // Let the phone's Back button close the preview instead of leaving the page.
    try { history.pushState({ resume: true }, ''); pushedState = true; } catch (error) { pushedState = false; }
  }
  function closeLightbox(restoreFocus) {
    if (!lightbox || !lightbox.classList.contains('open')) return;
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('dialog-open');
    setBackgroundInert(false);
    if (restoreFocus && previousFocus && typeof previousFocus.focus === 'function') previousFocus.focus({ preventScroll: true });
    if (pushedState) {
      pushedState = false;
      try { history.back(); } catch (error) { /* ignore */ }
    }
  }
  window.addEventListener('popstate', function () {
    if (lightbox && lightbox.classList.contains('open')) { pushedState = false; closeLightbox(true); }
  });
  $$('[data-resume]').forEach(function (button) {
    button.addEventListener('click', openLightbox);
    ['pointerenter', 'focus', 'touchstart'].forEach(function (name) {
      button.addEventListener(name, loadResumePreview, { once: true, passive: true });
    });
  });
  if (closeButton) closeButton.addEventListener('click', function () { closeLightbox(true); });
  if (lightbox) {
    lightbox.addEventListener('click', function (event) {
      if (event.target === lightbox) closeLightbox(true);
    });
  }
  document.addEventListener('keydown', function (event) {
    var open = lightbox && lightbox.classList.contains('open');
    if (event.key === 'Escape') {
      if (open) closeLightbox(true);
      else if (nav && nav.classList.contains('open')) closeMenu(true);
    }
    if (event.key === 'Tab' && open) {
      var focusable = $$('a[href], button:not([disabled])', lightbox).filter(function (element) {
        return element.offsetWidth || element.offsetHeight || element.getClientRects().length;
      });
      if (!focusable.length) return;
      var first = focusable[0];
      var last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  });

  /* ------------------------------------------------------------------ Stagger indexes and card tilt */
  $$('.tags').forEach(function (list) { $$('li', list).forEach(function (item, index) { item.style.setProperty('--i', index); }); });
  $$('.panel ul').forEach(function (list) { $$('li', list).forEach(function (item, index) { item.style.setProperty('--i', index); }); });
  $$('.tool').forEach(function (item, index) { item.style.setProperty('--i', index); });
  $$('.edu-row').forEach(function (row, index) { row.style.setProperty('--d', (index * 0.06) + 's'); });

  if (finePointer) {
    $$('.card, .panel, .citem').forEach(function (card) {
      var tiltFrame = 0;
      var resetTimer = 0;
      var lastEvent = null;
      function paint() {
        tiltFrame = 0;
        var rect = card.getBoundingClientRect();
        var x = (lastEvent.clientX - rect.left) / Math.max(rect.width, 1) - 0.5;
        var y = (lastEvent.clientY - rect.top) / Math.max(rect.height, 1) - 0.5;
        card.style.setProperty('--rx', (-y * 2).toFixed(2) + 'deg');
        card.style.setProperty('--ry', (x * 2).toFixed(2) + 'deg');
      }
      card.addEventListener('pointermove', function (event) {
        if (reduced() || !card.classList.contains('done') || event.pointerType === 'touch') return;
        window.clearTimeout(resetTimer);
        card.classList.add('tilting');
        lastEvent = event;
        if (!tiltFrame) tiltFrame = requestAnimationFrame(paint);
      }, { passive: true });
      card.addEventListener('pointerleave', function () {
        if (tiltFrame) { cancelAnimationFrame(tiltFrame); tiltFrame = 0; }
        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--ry', '0deg');
        resetTimer = window.setTimeout(function () { card.classList.remove('tilting'); }, 350);
      });
    });
  }


  /* ------------------------------------------------------------------ Typing headings (layout stays fixed: untyped letters are invisible, not removed) */
  var typeTimers = new WeakMap();
  function typeHeading(el) {
    var full = el.getAttribute('data-type') || '';
    el.classList.remove('pre');
    if (typeTimers.has(el)) window.clearInterval(typeTimers.get(el));
    if (reduced() || !full) { el.textContent = lang === 'tl' ? (el.getAttribute('data-tl') || TL[full] || full) : full; el.classList.remove('typing'); return; }
    var text = lang === 'tl' ? (el.getAttribute('data-tl') || TL[full] || full) : full;
    var vis = document.createElement('span'), ghost = document.createElement('span');
    ghost.className = 'ghost'; el.textContent = ''; el.appendChild(vis); el.appendChild(ghost);
    el.classList.add('typing');
    var n = 0;
    var timer = window.setInterval(function () {
      n++; vis.textContent = text.slice(0, n); ghost.textContent = text.slice(n);
      if (n >= text.length) { window.clearInterval(timer); typeTimers.delete(el); window.setTimeout(function () { el.classList.remove('typing'); el.textContent = text; }, 900); }
    }, 38);
    typeTimers.set(el, timer);
  }
  var typeObserver = null;
  $$('.h2[data-type]').forEach(function (h) {
    if (!('IntersectionObserver' in window)) return;
    if (!typeObserver) typeObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { typeObserver.unobserve(e.target); typeHeading(e.target); } });
    }, { threshold: 0.6 });
    // hide until typed (only when motion is on) so it does not flash full text first
    if (!reduced()) h.classList.add('pre');
    typeObserver.observe(h);
  });

  /* ------------------------------------------------------------------ Motion on/off button */
  var motionButton = $('#motion');
  function paintMotion() {
    if (!motionButton) return;
    var on = !reduced();
    motionButton.setAttribute('aria-pressed', on ? 'true' : 'false');
    motionButton.setAttribute('aria-label', lang === 'tl' ? (on ? 'Patayin ang mga animation' : 'Buksan ang mga animation') : (on ? 'Turn animations off' : 'Turn animations on'));
    motionButton.setAttribute('title', on ? 'Animations: on' : 'Animations: off');
  }
  if (motionButton) {
    motionButton.addEventListener('click', function () {
      root.classList.toggle('calm');
      storage.set('ac-motion', reduced() ? 'off' : 'on');
      if (reduced()) { if (portrait) portrait.style.setProperty('--mx', '0px'); if (marquee) marquee.style.transform = ''; }
      showToast(reduced() ? (lang === 'tl' ? 'Naka-off ang mga animation' : 'Animations off') : (lang === 'tl' ? 'Naka-on ang mga animation' : 'Animations on'));
      paintMotion(); queueScroll();
    });
    paintMotion();
  }

  /* ------------------------------------------------------------------ Start */
  var savedLanguage = storage.get('ac-lang');
  if (savedLanguage === 'tl') applyLanguage('tl'); else refreshLabels();
})();
