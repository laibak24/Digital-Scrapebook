/* ==========================================================================
   HAPPY 23RD BIRTHDAY — DIGITAL SCRAPBOOK
   All content lives in the DATA section below. Edit those arrays/objects
   to personalize the site — every dynamic section renders from this data.
   ========================================================================== */

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ========================================================================
     1. DATA — edit everything here to personalize the postcard
     ======================================================================== */

  const SITE_DATA = {

    timeline: [
      { date: 'The Beginning', title: 'How We Met', desc: 'Two strangers, one classroom, and a joke that shouldn’t have been that funny. That was the start of everything.', shape: 'square' },
      { date: 'Year One', title: 'First Real Talk', desc: 'The conversation that turned an acquaintance into a person I couldn’t imagine my life without.', shape: 'square' },
      { date: 'Somewhere In Between', title: 'The Trip We Almost Cancelled', desc: 'Bad weather, worse directions, and somehow still one of the best weekends of my life.', shape: 'square' },
      { date: 'The Funny Era', title: 'The Inside Joke That Never Died', desc: 'You know the one. We still can’t say it out loud in public without losing it.', shape: 'square' },
      { date: 'Late Nights', title: '3AM Phone Calls', desc: 'For every heartbreak, every big decision, every "are you awake?" — you always were.', shape: 'square' },
      { date: 'Celebrations', title: 'Every Birthday Since', desc: 'A tradition of showing up for each other, one candle at a time.', shape: 'square' },
      { date: 'Today', title: 'Turning 23', desc: 'Still my favorite person, now with one more beautiful year on you.', shape: 'square' },
      { date: 'The Future', title: 'Everywhere We’re Going', desc: 'This is just chapter one. There is so much more story left to write.', shape: 'square' }
    ],

    memoryCards: [
      { title: 'The Great Umbrella Fail', mood: '☔', story: 'We got soaked walking three blocks because neither of us admitted we forgot an umbrella. We laughed the whole way home anyway.', sticker: '#drenchedbuthappy' },
      { title: 'Karaoke Night', mood: '🎤', story: 'You cannot sing. I cannot sing. We performed like we were headlining a stadium tour.', sticker: '#futurepopstars' },
      { title: 'The Road Trip Playlist', mood: '🚗', story: 'Six hours, one aux cord, and somehow every song became "our song."', sticker: '#windowsdownheartsopen' },
      { title: 'Midnight Snack Runs', mood: '🍟', story: 'The 24-hour diner that has seen us at our best and our absolute worst.', sticker: '#3amcravings' },
      { title: 'The Time We Got Lost', mood: '🗺️', story: 'No signal, no map, no idea where we were — and somehow one of the best afternoons ever.', sticker: '#gloriouslylost' },
      { title: 'Movie Marathon Sundays', mood: '🍿', story: 'Popcorn, blankets, and the same three movies we’ve seen a hundred times and will watch a hundred more.', sticker: '#cozycore' }
    ],

    reasons: [
      'Kindest soul I know', 'The funniest person alive', 'Best listener', 'Quietly so strong',
      'Endlessly creative', 'That smile could end wars', 'Chaotic good energy', 'My favorite adventure partner',
      'My safest place', 'A dream chaser', 'Shows up, every time', 'Loyal beyond words',
      'Makes ordinary days special', 'Terrible at directions, great at life', 'Gives the best advice',
      'Remembers the tiny details', 'Brave in quiet ways', 'The hype woman everyone needs',
      'Effortlessly herself', 'Turns strangers into friends', 'Great taste in snacks and people',
      'Still growing, beautifully', 'Simply unforgettable'
    ],

    letters: [
      { label: 'For Your Birthday', seal: '🎂', heading: 'Dear Birthday Girl,', body: 'Twenty-three looks incredible on you. I hope this year hands you everything you’ve been quietly hoping for — and a few things you didn’t know to ask for.\n\nThank you for every memory on this page and every one still waiting to happen.', sign: 'Love, your favorite person' },
      { label: 'On Tough Days', seal: '🤍', heading: 'For the Hard Days,', body: 'If you’re reading this on a day that feels heavy — breathe. You have survived every hard day so far, and you will survive this one too.\n\nCall me. Always call me.', sign: 'I’m one call away' },
      { label: 'Just Because', seal: '💌', heading: 'No Reason At All,', body: 'I just wanted to remind you that you are loved, exactly as you are, on your best days and your messiest ones.\n\nThat’s it. That’s the whole letter.', sign: 'Always, me' }
    ],

    bucketList: [
      'Travel somewhere neither of us has been', 'A full day of cafe hopping', 'Movie marathon till sunrise',
      'A concert we scream-sing every word at', 'A spontaneous road trip', 'Matching outfits in public, no shame',
      'A whole afternoon in a bookstore', 'Watch the sunrise together', 'A proper picnic, no phones allowed',
      'Learn a dance together, badly', 'Write letters to open in 10 years', 'One more birthday, and another, and another'
    ],

    appreciationNotes: [
      'You make ordinary days feel like an adventure.', 'Your laugh is my favorite sound.', 'You always know what to say.',
      'You’ve never let me feel alone.', 'You believe in me even when I don’t.', 'Your hugs fix almost everything.',
      'You remember the tiny things that matter.', 'You make people feel safe.', 'You’re the friend everyone wishes they had.',
      'You turned hard years into good stories.', 'You’re braver than you know.', 'You make me want to be better.',
      'Your kindness is never performative.', 'You’ve grown so much, and I’m so proud of you.', 'You never make me feel like too much.',
      'You show up, even when it’s inconvenient.', 'You make the mundane feel magical.', 'Your taste in snacks is unmatched.',
      'You’ve seen me at my worst and stayed anyway.', 'You’re someone’s whole reason to smile today.',
      'You give the best advice, even unsolicited.', 'You make every plan more fun just by being there.',
      'You’re the definition of ride-or-die.', 'You never judge, only understand.', 'You make chaos feel like comfort.',
      'You’re still the same soul I fell in friend-love with.', 'You deserve every good thing coming your way.',
      'You’ve taught me so much about loyalty.', 'You make ordinary conversations unforgettable.',
      'Your energy is contagious in the best way.', 'You always find the silver lining.', 'You’re proof good people exist.',
      'You never let a birthday go uncelebrated.', 'You make people feel seen.', 'You’re one of my favorite humans on this earth.',
      'You’ve been my constant through every chapter.', 'You make me laugh until it hurts.', 'You’re endlessly generous with your heart.',
      'You never need a reason to send a good morning text.', 'You make every year better than the last.',
      'You’re the definition of a soft place to land.', 'You’ve got main character energy, always.',
      'You make friendship look effortless.', 'You’re someone I’d choose, again and again.',
      'You carry so many people’s hearts so gently.', 'You always remember the small promises.',
      'You make the world softer just by being in it.', 'You’re the best kind of unforgettable.',
      'You’ve got a heart of gold and the humor to match.', 'You are so deeply loved.', 'Happy 23rd — here’s to you.'
    ],

    playlist: [
      { song: 'Our Song (Add Title)', artist: 'Add Artist' },
      { song: 'The Road Trip Anthem', artist: 'Add Artist' },
      { song: 'Late Night Talks', artist: 'Add Artist' },
      { song: 'Birthday Mood', artist: 'Add Artist' },
      { song: 'Karaoke Favorite', artist: 'Add Artist' },
      { song: 'Sunset Drives', artist: 'Add Artist' }
    ],

    finalLetter: `There aren't enough words for what you mean to me, but I'll try anyway.

Thank you for every memory, every laugh, every late night, and every ordinary moment that became something I'll never forget. Watching you grow into the person you are today has been one of the greatest joys of my life.

Twenty-three is going to be beautiful on you — I already know it. Keep being exactly who you are.`
  };

  /* ========================================================================
     2. HELPERS
     ======================================================================== */

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const el = (tag, className, html) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (html !== undefined) node.innerHTML = html;
    return node;
  };
  const placeholderHTML = (shape = 'square', label = 'Add Your Memory Here') =>
    `<div class="placeholder-img" data-shape="${shape}" data-label="${label}"></div>`;
  const rand = (min, max) => Math.random() * (max - min) + min;
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

  /* Intersection Observer driven reveal-on-scroll for any .reveal element */
  function initScrollReveal() {
    const items = $$('.reveal');
    if (!items.length) return;
    if (prefersReducedMotion) { items.forEach(i => i.classList.add('is-visible')); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
    items.forEach(i => io.observe(i));
  }

  /* ========================================================================
     3. CURSOR GLOW
     ======================================================================== */

  function initCursorGlow() {
    const glow = $('#cursorGlow');
    if (!glow || window.matchMedia('(hover: none)').matches) return;
    window.addEventListener('mousemove', (e) => {
      glow.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%,-50%)`;
    });
  }

  /* ========================================================================
     4. INTRO + ENTRANCE CINEMATIC
     ======================================================================== */

  function initIntro() {
    const introOverlay = $('#introOverlay');
    const openGiftBtn = $('#openGiftBtn');
    const entrance = $('#entranceCinematic');
    const envelope = $('#envelope');
    const ribbonWrap = $('#ribbonWrap');
    const confettiBurst = $('#confettiBurst');
    const floatingNav = $('#floatingNav');
    const musicPlayer = $('#musicPlayer');

    openGiftBtn.addEventListener('click', () => {
      introOverlay.classList.add('hide');
      entrance.classList.add('show');
      document.body.style.overflow = 'hidden';

      // untie ribbon, then open envelope, then confetti + reveal page
      setTimeout(() => ribbonWrap.classList.add('untie'), 300);
      setTimeout(() => envelope.classList.add('open'), 1000);
      setTimeout(() => launchConfetti(confettiBurst, 60), 1900);
      setTimeout(() => {
        entrance.classList.add('fade-out');
        document.body.style.overflow = '';
        floatingNav.classList.add('show');
        musicPlayer.classList.add('show');
        attemptPlayMusic();
      }, 2700);
      setTimeout(() => { entrance.style.display = 'none'; }, 3600);
    });
  }

  function launchConfetti(container, count = 50) {
    const colors = ['#f7d9d9', '#e3dcf5', '#fbe0c9', '#d9e8f5', '#f6ecc9', '#e3b8bd'];
    for (let i = 0; i < count; i++) {
      const piece = el('div', 'confetti-piece');
      piece.style.background = pick(colors);
      piece.style.left = rand(20, 80) + '%';
      piece.style.top = '40%';
      piece.style.transform = `rotate(${rand(0, 360)}deg)`;
      piece.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
      container.appendChild(piece);

      const dx = rand(-260, 260);
      const dy = rand(-260, -40);
      const dur = rand(1200, 2200);
      piece.animate([
        { transform: piece.style.transform + ' translate(0,0)', opacity: 1 },
        { transform: `rotate(${rand(200, 720)}deg) translate(${dx}px, ${dy + 260}px)`, opacity: 0 }
      ], { duration: dur, easing: 'cubic-bezier(.22,1,.36,1)' });

      setTimeout(() => piece.remove(), dur + 100);
    }
  }

  /* ========================================================================
     5. FLOATING NAV — active state + smooth scroll + scroll progress
     ======================================================================== */

  function initNav() {
    const navDots = $$('.nav-dot[href]');
    const sections = navDots.map(d => document.querySelector(d.getAttribute('href'))).filter(Boolean);
    const progress = $('#scrollProgress');

    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        const id = '#' + entry.target.id;
        const dot = navDots.find(d => d.getAttribute('href') === id);
        if (!dot) return;
        if (entry.isIntersecting) {
          navDots.forEach(d => d.classList.remove('active'));
          dot.classList.add('active');
        }
      });
    }, { threshold: 0.4 });
    sections.forEach(s => io.observe(s));

    window.addEventListener('scroll', () => {
      const h = document.documentElement;
      const scrolled = (h.scrollTop) / (h.scrollHeight - h.clientHeight);
      if (progress) progress.style.transform = `scaleX(${scrolled})`;
    }, { passive: true });
  }

  /* ========================================================================
     6. MUSIC PLAYER
     ======================================================================== */

  let musicStarted = false;
  function attemptPlayMusic() {
    const audio = $('#bgAudio');
    if (!audio || musicStarted) return;
    audio.volume = parseFloat($('#playerVolume').value || 0.4);
    audio.play().then(() => {
      musicStarted = true;
      syncPlayIcons(true);
    }).catch(() => { /* autoplay blocked — user can press play manually */ });
  }

  function syncPlayIcons(playing) {
    $$('.play-icon').forEach(i => i.hidden = playing);
    $$('.pause-icon').forEach(i => i.hidden = !playing);
    $('#musicPlayer').classList.toggle('playing', playing);
  }

  function initMusicControls() {
    const audio = $('#bgAudio');
    const toggle = (e) => {
      if (e) e.preventDefault();
      if (audio.paused) {
        audio.play().then(() => syncPlayIcons(true)).catch(() => {});
      } else {
        audio.pause();
        syncPlayIcons(false);
      }
    };
    $('#playerToggle').addEventListener('click', toggle);
    $('#navMusicBtn').addEventListener('click', toggle);
    $('#introMusicBtn').addEventListener('click', toggle);
    $('#playerVolume').addEventListener('input', (e) => { audio.volume = parseFloat(e.target.value); });
  }

  /* ========================================================================
     7. TIMELINE (Section 2)
     ======================================================================== */

  function renderTimeline() {
    const track = $('#timelineTrack');
    SITE_DATA.timeline.forEach((item) => {
      const li = el('div', 'timeline-item reveal');
      li.innerHTML = `
        <div class="timeline-card glass tilt-card">
          ${placeholderHTML(item.shape, 'Add Photo')}
          <div>
            <p class="timeline-date">${item.date}</p>
            <h3 class="timeline-title">${item.title}</h3>
            <p class="timeline-desc">${item.desc}</p>
          </div>
        </div>`;
      track.appendChild(li);
    });
  }

  /* ========================================================================
     8. MEMORY CARDS
     ======================================================================== */

  function renderMemoryCards() {
    const grid = $('#memoryCardsGrid');
    SITE_DATA.memoryCards.forEach((card) => {
      const wrap = el('div', 'flip-card reveal scale');
      wrap.tabIndex = 0;
      wrap.innerHTML = `
        <div class="flip-card-inner">
          <div class="flip-face flip-front">
            ${placeholderHTML('landscape', 'Add Photo')}
            <div class="flip-front-info">
              <span class="mood">${card.mood}</span>
              <p class="title">${card.title}</p>
            </div>
          </div>
          <div class="flip-face flip-back">
            <p class="story">${card.story}</p>
            <p class="sticker-tag">${card.sticker}</p>
          </div>
        </div>`;
      grid.appendChild(wrap);
    });
  }

  /* ========================================================================
     9. REASONS GRID
     ======================================================================== */

  function renderReasons() {
    const grid = $('#reasonsGrid');
    SITE_DATA.reasons.forEach((reason, i) => {
      const card = el('div', 'reason-card reveal scale');
      card.innerHTML = `
        <div class="reason-inner">
          <div class="reason-face reason-front"><span class="num">${i + 1}</span></div>
          <div class="reason-face reason-back"><p>${reason}</p></div>
        </div>`;
      grid.appendChild(card);
    });
  }

  /* ========================================================================
     10. LETTERS
     ======================================================================== */

  function renderLetters() {
    const grid = $('#lettersGrid');
    SITE_DATA.letters.forEach((letter) => {
      const env = el('div', 'letter-envelope reveal scale');
      env.innerHTML = `
        <div class="base"></div>
        <div class="flap"></div>
        <span class="icon-seal">${letter.seal}</span>
        <p class="label">${letter.label}</p>`;
      env.addEventListener('click', () => openLetterModal(letter));
      grid.appendChild(env);
    });
  }

  function openLetterModal(letter) {
    const modal = $('#letterModal');
    $('#letterModalHeading').textContent = letter.heading;
    $('#letterModalSign').textContent = letter.sign;
    const bodyEl = $('#letterModalBody');
    bodyEl.textContent = '';
    modal.classList.add('show');

    if (prefersReducedMotion) {
      bodyEl.textContent = letter.body;
      return;
    }
    let i = 0;
    clearInterval(bodyEl._typer);
    bodyEl._typer = setInterval(() => {
      bodyEl.textContent = letter.body.slice(0, i);
      i += 3;
      if (i > letter.body.length) clearInterval(bodyEl._typer);
    }, 12);
  }

  function initLetterModal() {
    $('#letterModalClose').addEventListener('click', () => $('#letterModal').classList.remove('show'));
    $('#letterModal').addEventListener('click', (e) => { if (e.target.id === 'letterModal') e.currentTarget.classList.remove('show'); });
  }

  /* ========================================================================
     11. BUCKET LIST — persists checks in localStorage
     ======================================================================== */

  function renderBucketList() {
    const list = $('#bucketList');
    const progress = $('#bucketProgress');
    let saved = {};
    try { saved = JSON.parse(localStorage.getItem('bucketListChecks') || '{}'); } catch (e) { saved = {}; }

    function updateProgress() {
      const total = SITE_DATA.bucketList.length;
      const done = $$('.bucket-list li.checked').length;
      progress.textContent = `${done} of ${total} adventures checked off`;
    }

    SITE_DATA.bucketList.forEach((task, i) => {
      const li = el('li', saved[i] ? 'checked' : '');
      li.innerHTML = `<span class="bucket-check">&#10003;</span><span class="label">${task}</span>`;
      li.addEventListener('click', () => {
        li.classList.toggle('checked');
        saved[i] = li.classList.contains('checked');
        localStorage.setItem('bucketListChecks', JSON.stringify(saved));
        updateProgress();
      });
      list.appendChild(li);
    });
    updateProgress();
  }

  /* ========================================================================
     12. POLAROID WALL
     ======================================================================== */

  function renderPolaroidWall() {
    const wall = $('#polaroidWall');
    const captions = ['forever favorite', 'that day ❤️', 'us being us', 'unforgettable', 'the good kind of trouble', 'main characters', 'iconic duo', 'that one summer'];
    for (let i = 0; i < 8; i++) {
      const rot = rand(-6, 6).toFixed(1);
      const card = el('div', 'hanging-polaroid reveal scale');
      card.style.setProperty('--rot', rot + 'deg');
      card.style.animationDelay = rand(0, 3) + 's';
      card.innerHTML = `<span class="clip">📌</span>${placeholderHTML('square', 'Add Photo')}<p class="cap">${captions[i % captions.length]}</p>`;
      wall.appendChild(card);
    }
  }

  /* ========================================================================
     13. INTERACTIVE HEARTS + NOTE POPUP
     ======================================================================== */

  function renderHearts() {
    const field = $('#heartsField');
    const popup = $('#notePopup');
    const popupText = $('#notePopupText');
    let hideTimer;

    SITE_DATA.appreciationNotes.forEach((note) => {
      const heart = el('button', 'tap-heart', '&#10084;');
      heart.style.animationDelay = rand(0, 2.5) + 's';
      heart.setAttribute('aria-label', 'Reveal an appreciation note');
      heart.addEventListener('click', () => {
        popupText.textContent = note;
        popup.classList.add('show');
        clearTimeout(hideTimer);
        hideTimer = setTimeout(() => popup.classList.remove('show'), 3200);
      });
      field.appendChild(heart);
    });
  }

  /* ========================================================================
     14. PLAYLIST
     ======================================================================== */

  function renderPlaylist() {
    const grid = $('#playlistGrid');
    SITE_DATA.playlist.forEach((track) => {
      const card = el('div', 'playlist-card glass reveal scale');
      card.innerHTML = `
        <div class="placeholder-img" data-shape="square" data-label=""></div>
        <div class="playlist-info">
          <p class="song">${track.song}</p>
          <p class="artist">${track.artist}</p>
        </div>
        <span class="playlist-play">&#9658;</span>`;
      grid.appendChild(card);
    });
  }

  /* ========================================================================
     15. FINAL LETTER
     ======================================================================== */

  function renderFinalLetter() {
    $('#finalLetterBody').textContent = SITE_DATA.finalLetter;
  }

  /* ========================================================================
     16. FINAL WISH / ENDING ANIMATION
     ======================================================================== */

  function initFireflies() {
    const container = $('#fireflies');
    if (!container || prefersReducedMotion) return;
    for (let i = 0; i < 24; i++) {
      const f = el('span', 'firefly');
      f.style.left = rand(0, 100) + '%';
      f.style.top = rand(0, 100) + '%';
      f.style.animationDuration = rand(5, 11) + 's';
      f.style.animationDelay = rand(0, 6) + 's';
      container.appendChild(f);
    }
  }

  function initWishButton() {
    const btn = $('#wishButton');
    const finalLine = $('#wishFinalLine');
    const burst = $('#endingBurst');
    const candles = $$('.candle');

    btn.addEventListener('click', () => {
      btn.setAttribute('disabled', 'true');
      candles.forEach((c, i) => setTimeout(() => c.setAttribute('data-lit', 'false'), i * 300));
      launchConfetti(burst, 80);
      launchHeartBurst(burst, 24);
      setTimeout(() => finalLine.classList.add('show'), 900);
    });
  }

  function launchHeartBurst(container, count) {
    const glyphs = ['🤍', '🎈', '✨', '🎉'];
    for (let i = 0; i < count; i++) {
      const h = el('span', '', pick(glyphs));
      h.style.position = 'absolute';
      h.style.left = rand(10, 90) + '%';
      h.style.bottom = '0';
      h.style.fontSize = rand(1.2, 2.2) + 'rem';
      container.appendChild(h);
      const dur = rand(2200, 3800);
      h.animate([
        { transform: 'translateY(0) scale(0.6)', opacity: 0 },
        { transform: `translateY(-${rand(220, 420)}px) translateX(${rand(-60, 60)}px) scale(1)`, opacity: 1, offset: 0.6 },
        { transform: `translateY(-${rand(460, 620)}px) translateX(${rand(-100, 100)}px) scale(0.8)`, opacity: 0 }
      ], { duration: dur, easing: 'ease-out' });
      setTimeout(() => h.remove(), dur + 100);
    }
  }

  /* ========================================================================
     17. INIT
     ======================================================================== */

  document.addEventListener('DOMContentLoaded', () => {
    // static/interactive scaffolding
    initCursorGlow();
    initIntro();
    initNav();
    initMusicControls();
    initLetterModal();
    initFireflies();
    initWishButton();

    // data-driven render
    renderTimeline();
    renderMemoryCards();
    renderReasons();
    renderLetters();
    renderBucketList();
    renderPolaroidWall();
    renderHearts();
    renderPlaylist();
    renderFinalLetter();

    // scroll reveal must run after all sections are rendered
    initScrollReveal();
  });

})();
