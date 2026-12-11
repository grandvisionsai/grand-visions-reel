'use strict';

/** Grand Visions — films, showreel player and the blockout/finished wipe. */
(function () {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const saveData = Boolean(navigator.connection && navigator.connection.saveData);
  const autoplayAllowed = !reducedMotion && !saveData;

  const esc = (value) => String(value).replace(/[&<>"']/g, (c) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
  ));
  const clock = (seconds) => {
    const total = Number.isFinite(seconds) && seconds > 0 ? Math.floor(seconds) : 0;
    return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`;
  };
  const play = (video) => {
    const result = video.play();
    return result ? result.catch(() => {}) : Promise.resolve();
  };
  const playIcon = '<svg viewBox="0 0 12 14" aria-hidden="true"><path d="M0 0l12 7-12 7z"/></svg>';

  /* ---------- Films ---------- */
  function filmSection(film, index) {
    const classes = ['film', film.light && 'is-light', index % 2 === 1 && 'is-flipped'].filter(Boolean).join(' ');
    const meta = [film.genre, film.length, film.model && `made with ${film.model}`].filter(Boolean).join(', ');
    const quote = film.quote.length
      ? `<blockquote>${film.quote.map((line) => `<p>${esc(line)}</p>`).join('')}</blockquote>`
      : '';
    const aside = film.aside
      ? `<p class="film-aside">${esc(film.aside)} <a href="${esc(film.asideUrl)}" target="_blank" rel="noopener noreferrer">See the post</a></p>`
      : '';

    return `
      <article class="${classes}" id="${esc(film.id)}" style="--field:${esc(film.field)}">
        <header class="film-head">
          <h2>${esc(film.title)}</h2>
          <p class="film-meta">${esc(meta)}</p>
        </header>
        <div class="film-grid">
          <button type="button" class="film-frame" data-play-film="${esc(film.id)}" aria-label="Watch ${esc(film.title)} with sound">
            <img src="${esc(film.poster)}" alt="Still from ${esc(film.title)}" loading="lazy">
            <video muted loop playsinline preload="none" data-src="${esc(film.video)}" aria-hidden="true" tabindex="-1"></video>
          </button>
          <div class="film-side">
            <p class="film-logline">${esc(film.logline)}</p>
            ${quote}
            <p class="film-direction">${esc(film.craft)}</p>
            ${aside}
            <button type="button" class="film-watch" data-play-film="${esc(film.id)}">${playIcon} Watch with sound</button>
          </div>
        </div>
      </article>`;
  }

  $('#films').innerHTML = data.films.map(filmSection).join('');

  $('#chapter-list').innerHTML = data.showreel.chapters.map((chapter) => `
    <li>
      <button type="button" data-play-reel="${chapter.seconds}" aria-label="Play the showreel from ${esc(chapter.label)}, ${chapter.time}">
        <img src="${esc(chapter.poster)}" alt="" loading="lazy">
        <span>${esc(chapter.label)} <time>${chapter.time}</time></span>
      </button>
    </li>`).join('');

  /* ---------- Silent autoplay for whatever is on screen ---------- */
  const player = $('#player');
  const heroVideo = $('#hero-video');
  const heroPause = $('#hero-pause');
  let heroWanted = autoplayAllowed;
  const onScreen = new Set();

  function syncLoops() {
    const blocked = player.open || document.hidden;

    if (!blocked && heroWanted && onScreen.has(heroVideo)) play(heroVideo);
    else heroVideo.pause();
    heroPause.textContent = heroWanted ? 'Pause the loop' : 'Play the loop';

    $$('.film-frame').forEach((frame) => {
      const video = $('video', frame);
      if (!blocked && autoplayAllowed && onScreen.has(frame)) {
        if (!video.src) video.src = video.dataset.src;
        play(video);
      } else {
        video.pause();
      }
    });
  }

  $$('.film-frame video').forEach((video) => {
    video.addEventListener('playing', () => video.parentElement.classList.add('is-playing'));
  });

  const loopObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.intersectionRatio >= 0.5) onScreen.add(entry.target);
      else onScreen.delete(entry.target);
    });
    syncLoops();
  }, { threshold: [0, 0.5] });

  loopObserver.observe(heroVideo);
  $$('.film-frame').forEach((frame) => loopObserver.observe(frame));
  document.addEventListener('visibilitychange', syncLoops);

  heroPause.addEventListener('click', () => {
    heroWanted = !heroWanted;
    syncLoops();
  });
  syncLoops();

  /* ---------- Camera control wipe ---------- */
  const stage = $('#stage');
  const wipe = $('#wipe');
  const canvas = $('#wipe-canvas');
  const context = canvas.getContext('2d');
  const wipeRange = $('#wipe-range');
  const playButton = $('#previs-play');
  const seek = $('#previs-seek');
  const timeLabel = $('#previs-time');
  const soundButton = $('#previs-sound');
  const caption = $('#previs-caption');
  const variantButtons = $$('[data-variant]');

  const variants = {};
  Object.entries(data.previs).forEach(([key, item]) => {
    const video = document.createElement('video');
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.preload = 'none';
    video.src = item.video;
    const poster = new Image();
    poster.src = item.poster;
    variants[key] = { ...item, videoEl: video, posterImg: poster };
  });

  let current = 'simple';
  let resumeAt = 0;
  let wantsPlay = autoplayAllowed;
  let stageVisible = false;
  let frameRequest = 0;

  const video = () => variants[current].videoEl;

  // Each source frame is the finished shot (top half) over the blockout (bottom half).
  function draw() {
    const { videoEl, posterImg } = variants[current];
    const source = videoEl.readyState >= 2 ? videoEl : posterImg;
    const width = source.videoWidth || source.naturalWidth;
    const height = source.videoHeight || source.naturalHeight;
    if (!width || !height) return;

    const half = height / 2;
    const split = Number(wipeRange.value) / 1000;
    context.drawImage(source, 0, 0, width, half, 0, 0, canvas.width, canvas.height);
    if (split > 0) {
      context.drawImage(source, 0, half, width * split, half, 0, 0, canvas.width * split, canvas.height);
    }
  }

  function updateTime() {
    const duration = video().duration || 30.2;
    const now = video().readyState ? video().currentTime : resumeAt;
    seek.value = String(Math.round((now / duration) * 1000));
    timeLabel.textContent = `${clock(now)} / ${clock(duration)}`;
  }

  function tick() {
    draw();
    updateTime();
    frameRequest = video().paused ? 0 : requestAnimationFrame(tick);
  }

  function syncStage() {
    const active = video();
    Object.values(variants).forEach((item) => {
      if (item.videoEl !== active) item.videoEl.pause();
    });
    if (wantsPlay && stageVisible && !player.open && !document.hidden) play(active);
    else active.pause();
    playButton.textContent = wantsPlay ? 'Pause' : 'Play';
  }

  function setVariant(key) {
    if (video().readyState) resumeAt = video().currentTime;
    video().pause();
    current = key;
    caption.textContent = variants[key].caption;
    variantButtons.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.variant === key)));

    const next = video();
    next.muted = soundButton.getAttribute('aria-pressed') !== 'true';
    if (next.readyState) next.currentTime = resumeAt;
    draw();
    updateTime();
    syncStage();
  }

  Object.entries(variants).forEach(([key, item]) => {
    const { videoEl, posterImg } = item;
    const redraw = () => { if (key === current) { draw(); updateTime(); } };
    videoEl.addEventListener('loadedmetadata', () => {
      if (key === current && resumeAt) videoEl.currentTime = resumeAt;
    });
    videoEl.addEventListener('loadeddata', redraw);
    videoEl.addEventListener('seeked', redraw);
    // Keeps the clock and frame moving if animation frames are throttled.
    videoEl.addEventListener('timeupdate', redraw);
    videoEl.addEventListener('playing', () => {
      if (key === current && !frameRequest) frameRequest = requestAnimationFrame(tick);
    });
    posterImg.addEventListener('load', redraw);
  });

  const setSplit = () => {
    wipe.style.setProperty('--split', `${Number(wipeRange.value) / 10}%`);
    draw();
  };
  wipeRange.addEventListener('input', setSplit);

  variantButtons.forEach((button) => button.addEventListener('click', () => setVariant(button.dataset.variant)));

  playButton.addEventListener('click', () => {
    wantsPlay = !wantsPlay;
    syncStage();
  });

  seek.addEventListener('input', () => {
    const active = video();
    resumeAt = (Number(seek.value) / 1000) * (active.duration || 30.2);
    if (active.readyState) active.currentTime = resumeAt;
    else active.load();
    timeLabel.textContent = `${clock(resumeAt)} / ${clock(active.duration || 30.2)}`;
  });

  soundButton.addEventListener('click', () => {
    const turnOn = soundButton.getAttribute('aria-pressed') !== 'true';
    soundButton.setAttribute('aria-pressed', String(turnOn));
    soundButton.textContent = turnOn ? 'Sound on' : 'Sound off';
    Object.values(variants).forEach((item) => { item.videoEl.muted = !turnOn; });
    if (turnOn) wantsPlay = true;
    syncStage();
  });

  new IntersectionObserver(([entry]) => {
    stageVisible = entry.intersectionRatio >= 0.4;
    syncStage();
  }, { threshold: [0, 0.4] }).observe(stage);
  document.addEventListener('visibilitychange', syncStage);

  caption.textContent = variants[current].caption;

  /* ---------- Player ---------- */
  const playerVideo = $('#player-video');
  const playerChapters = $('#player-chapters');
  const lineup = [{ id: 'reel', title: 'Showreel' }, ...data.films];
  let position = 0;
  let opener = null;

  playerChapters.innerHTML = data.showreel.chapters
    .map((c) => `<button type="button" data-seek="${c.seconds}">${c.time} ${esc(c.label)}</button>`)
    .join('');

  function show(index, startAt = 0) {
    position = (index + lineup.length) % lineup.length;
    const isReel = position === 0;
    const item = isReel ? data.showreel : lineup[position];
    const meta = isReel ? item.meta : [item.genre, item.length, item.model].filter(Boolean).join(', ');

    $('#player-count').textContent = `${position + 1} of ${lineup.length}`;
    $('#player-title').textContent = item.title;
    $('#player-meta').textContent = meta;
    $('#player-desc').textContent = isReel ? item.description : item.logline;
    $('#player-craft').textContent = item.craft;
    $('#player-audio').textContent = item.audio;
    playerChapters.hidden = !isReel;

    const neighbours = [['#player-prev', position - 1], ['#player-next', position + 1]];
    neighbours.forEach(([selector, i]) => {
      $(`${selector} strong`).textContent = lineup[(i + lineup.length) % lineup.length].title;
    });

    playerVideo.pause();
    playerVideo.poster = item.poster;
    playerVideo.muted = false;
    // The media fragment starts chapter links at the right second without a seek race.
    playerVideo.src = startAt ? `${item.video}#t=${startAt}` : item.video;
    play(playerVideo);
  }

  function openPlayer(index, startAt) {
    if (!player.open) {
      opener = document.activeElement;
      player.showModal();
      document.documentElement.classList.add('is-locked');
      syncLoops();
      syncStage();
    }
    show(index, startAt);
    player.scrollTop = 0;
  }

  player.addEventListener('close', () => {
    playerVideo.pause();
    playerVideo.removeAttribute('src');
    playerVideo.load();
    document.documentElement.classList.remove('is-locked');
    if (opener && opener.focus) opener.focus({ preventScroll: true });
    syncLoops();
    syncStage();
  });

  playerVideo.addEventListener('timeupdate', () => {
    if (playerChapters.hidden) return;
    const now = playerVideo.currentTime + 0.5;
    const passed = data.showreel.chapters.filter((c) => c.seconds <= now).pop();
    $$('button', playerChapters).forEach((button) => {
      button.setAttribute('aria-current', String(Boolean(passed) && Number(button.dataset.seek) === passed.seconds));
    });
  });

  playerChapters.addEventListener('click', (event) => {
    const button = event.target.closest('[data-seek]');
    if (!button) return;
    playerVideo.currentTime = Number(button.dataset.seek);
    play(playerVideo);
  });

  $('#player-close').addEventListener('click', () => player.close());
  $('#player-prev').addEventListener('click', () => show(position - 1));
  $('#player-next').addEventListener('click', () => show(position + 1));
  $('#player-hire').addEventListener('click', () => {
    opener = null;
    player.close();
  });

  player.addEventListener('keydown', (event) => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const onControl = event.target.closest('video, button, a');
    if (event.key === 'm' || event.key === 'M') {
      playerVideo.muted = !playerVideo.muted;
    } else if (event.key === ' ' && !onControl) {
      event.preventDefault();
      if (playerVideo.paused) play(playerVideo);
      else playerVideo.pause();
    } else if (event.key === 'ArrowLeft' && event.target !== playerVideo) {
      event.preventDefault();
      show(position - 1);
    } else if (event.key === 'ArrowRight' && event.target !== playerVideo) {
      event.preventDefault();
      show(position + 1);
    }
  });

  document.addEventListener('click', (event) => {
    const reel = event.target.closest('[data-play-reel]');
    if (reel) {
      openPlayer(0, Number(reel.dataset.playReel) || 0);
      return;
    }
    const film = event.target.closest('[data-play-film]');
    if (film) openPlayer(lineup.findIndex((item) => item.id === film.dataset.playFilm), 0);
  });

  /* ---------- Header: mark the section you are in ---------- */
  const navLinks = $$('.bar nav a');
  const sections = ['films', 'control', 'work', 'contact'].map((id) => document.getElementById(id));
  let navQueued = false;

  function markSection() {
    navQueued = false;
    const line = window.innerHeight * 0.35;
    const active = sections.filter((section) => section.getBoundingClientRect().top <= line).pop();
    navLinks.forEach((link) => link.classList.toggle('is-current', Boolean(active) && link.hash === `#${active.id}`));
  }

  window.addEventListener('scroll', () => {
    if (navQueued) return;
    navQueued = true;
    requestAnimationFrame(markSection);
  }, { passive: true });
  markSection();

  /* ---------- Copy email ---------- */
  const copyButton = $('#copy-email');
  copyButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(copyButton.dataset.email);
      copyButton.textContent = 'Copied';
    } catch (_error) {
      copyButton.textContent = copyButton.dataset.email;
    }
    setTimeout(() => { copyButton.textContent = 'Copy address'; }, 2400);
  });
})();
