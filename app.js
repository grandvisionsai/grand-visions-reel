'use strict';

/** Grand Visions — highlights, library, player and the blockout/finished wipe. */
(function () {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hoverCapable = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const saveData = Boolean(navigator.connection && navigator.connection.saveData);
  const autoplayAllowed = !reducedMotion && !saveData;

  const esc = (value) => String(value).replace(/[&<>"']/g, (c) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
  ));
  const clock = (seconds) => {
    const total = Number.isFinite(seconds) && seconds > 0 ? Math.floor(seconds) : 0;
    return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`;
  };
  const toSeconds = (length) => length.split(':').reduce((sum, part) => sum * 60 + Number(part), 0);
  const play = (video) => {
    const result = video.play();
    return result ? result.catch(() => {}) : Promise.resolve();
  };
  const playIcon = '<svg viewBox="0 0 12 14" aria-hidden="true"><path d="M0 0l12 7-12 7z"/></svg>';

  const works = data.works;
  const byId = Object.fromEntries(works.map((work) => [work.id, work]));
  const highlightIds = data.highlights;
  const categoryLabel = Object.fromEntries(data.categories.map((c) => [c.key, c.label]));

  // Library order: the highlights first, then everything else in the order of the data file.
  const libraryOrder = [...highlightIds.map((id) => byId[id]), ...works.filter((w) => !highlightIds.includes(w.id))];

  /* ---------- Showreel strip under the hero ---------- */
  const reelSeconds = highlightIds.reduce((sum, id) => sum + toSeconds(byId[id].length), 0);
  $$('[data-reel-total]').forEach((node) => { node.textContent = clock(reelSeconds); });

  $('#reel-list').innerHTML = highlightIds.map((id, index) => {
    const work = byId[id];
    return `
      <li>
        <button type="button" data-play-showreel="${index}" aria-label="Play the showreel from ${esc(work.title)}">
          <span class="reel-img"><img src="${esc(work.poster)}" alt="" loading="lazy"></span>
          <span class="reel-meta"><b>0${index + 1}</b><span>${esc(work.title)}</span><time>${esc(work.length)}</time></span>
        </button>
      </li>`;
  }).join('');

  /* ---------- Highlight sections ---------- */
  function highlightSection(work, index) {
    const classes = ['film', work.light && 'is-light', index % 2 === 1 && 'is-flipped'].filter(Boolean).join(' ');
    const meta = [work.genre, work.length, work.model && `made with ${work.model}`].filter(Boolean).join(', ');
    const quote = work.quote && work.quote.length
      ? `<blockquote>${work.quote.map((line) => `<p>${esc(line)}</p>`).join('')}</blockquote>`
      : '';
    const aside = work.aside
      ? `<p class="film-aside">${esc(work.aside)} <a href="${esc(work.asideUrl)}" target="_blank" rel="noopener noreferrer">See the post</a></p>`
      : '';

    return `
      <article class="${classes}" id="${esc(work.id)}" style="--field:${esc(work.field)}">
        <header class="film-head">
          <h2><span class="film-no">0${index + 1}</span>${esc(work.title)}</h2>
          <p class="film-meta">${esc(meta)}</p>
        </header>
        <div class="film-grid">
          <button type="button" class="film-frame" data-play-work="${esc(work.id)}" data-lineup="highlights" aria-label="Watch ${esc(work.title)} with sound">
            <img src="${esc(work.poster)}" alt="Still from ${esc(work.title)}" loading="lazy">
            <video muted loop playsinline preload="none" data-src="${esc(work.preview)}" aria-hidden="true" tabindex="-1"></video>
          </button>
          <div class="film-side">
            <p class="film-logline">${esc(work.logline)}</p>
            ${quote}
            <p class="film-direction">${esc(work.craft || '')}</p>
            ${aside}
            <button type="button" class="film-watch" data-play-work="${esc(work.id)}" data-lineup="highlights">${playIcon} Watch with sound</button>
          </div>
        </div>
      </article>`;
  }
  $('#highlights').innerHTML = highlightIds.map((id, i) => highlightSection(byId[id], i)).join('');

  /* ---------- Library ---------- */
  const counts = Object.fromEntries(data.categories.map((c) => [c.key, works.filter((w) => w.category === c.key).length]));
  const filters = [{ key: 'all', label: 'All', count: works.length }, ...data.categories.map((c) => ({ key: c.key, label: c.label, count: counts[c.key] }))];

  $('#filters').innerHTML = filters.map((f, i) => `
    <button type="button" role="tab" aria-selected="${i === 0}" data-filter="${f.key}">${esc(f.label)}<sup>${f.count}</sup></button>`).join('');

  $('#library-grid').innerHTML = libraryOrder.map((work, index) => {
    const isHighlight = highlightIds.includes(work.id);
    return `
      <article class="tile${work.vertical ? ' is-vertical' : ''}" data-id="${esc(work.id)}" data-cat="${esc(work.category)}">
        <button type="button" class="tile-frame" data-play-work="${esc(work.id)}" data-lineup="library" aria-label="Watch ${esc(work.title)}">
          ${work.vertical ? `<img class="tile-backdrop" src="${esc(work.poster)}" alt="" aria-hidden="true" loading="lazy">` : ''}
          <img class="tile-poster" src="${esc(work.poster)}" alt="Still from ${esc(work.title)}" loading="lazy">
          <video muted loop playsinline preload="none" data-src="${esc(work.preview)}" aria-hidden="true" tabindex="-1"></video>
        </button>
        <div class="tile-meta">
          <span class="tile-no">${String(index + 1).padStart(2, '0')}</span>
          <h3>${esc(work.title)}</h3>
          <time>${esc(work.length)}</time>
        </div>
        <p class="tile-tags">${esc(categoryLabel[work.category])}, ${esc(work.genre)}${isHighlight ? ' <span class="tile-flag">Highlight</span>' : ''}</p>
      </article>`;
  }).join('');

  const tiles = $$('.tile');
  let activeFilter = 'all';

  function applyFilter(key) {
    activeFilter = key;
    $$('#filters button').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.filter === key)));
    let shown = 0;
    tiles.forEach((tile) => {
      const match = key === 'all' || tile.dataset.cat === key;
      tile.hidden = !match;
      if (match) shown += 1;
      else stopPreview($('.tile-frame', tile));
    });
    $('#library-count').textContent = key === 'all' ? `${shown} pieces` : `${shown} of ${works.length} pieces`;
  }

  $('#filters').addEventListener('click', (event) => {
    const button = event.target.closest('[data-filter]');
    if (button) applyFilter(button.dataset.filter);
  });

  /* ---------- Silent previews ---------- */
  const player = $('#player');
  const heroVideo = $('#hero-video');
  const heroPause = $('#hero-pause');
  let heroWanted = autoplayAllowed;
  const onScreen = new Set();

  function startPreview(frame) {
    const video = $('video', frame);
    if (!video.src) video.src = video.dataset.src;
    play(video);
  }
  function stopPreview(frame) {
    const video = $('video', frame);
    video.pause();
    frame.classList.remove('is-playing');
  }
  $$('.film-frame video, .tile-frame video').forEach((video) => {
    video.addEventListener('playing', () => video.parentElement.classList.add('is-playing'));
  });

  // Highlight frames always follow the scroll. Library tiles do on touch screens, and follow the pointer elsewhere.
  const scrollFrames = $$('.film-frame').concat(hoverCapable ? [] : $$('.tile-frame'));

  function syncLoops() {
    const blocked = player.open || document.hidden;
    if (!blocked && heroWanted && onScreen.has(heroVideo)) play(heroVideo);
    else heroVideo.pause();
    heroPause.textContent = heroWanted ? 'Pause the loop' : 'Play the loop';

    scrollFrames.forEach((frame) => {
      if (!blocked && autoplayAllowed && onScreen.has(frame)) startPreview(frame);
      else stopPreview(frame);
    });
    if (blocked) $$('.tile-frame').forEach(stopPreview);
  }

  const loopObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.intersectionRatio >= 0.5) onScreen.add(entry.target);
      else onScreen.delete(entry.target);
    });
    syncLoops();
  }, { threshold: [0, 0.5] });

  loopObserver.observe(heroVideo);
  scrollFrames.forEach((frame) => loopObserver.observe(frame));
  document.addEventListener('visibilitychange', syncLoops);

  if (hoverCapable && autoplayAllowed) {
    $$('.tile-frame').forEach((frame) => {
      frame.addEventListener('mouseenter', () => startPreview(frame));
      frame.addEventListener('mouseleave', () => stopPreview(frame));
      frame.addEventListener('focus', () => startPreview(frame));
      frame.addEventListener('blur', () => stopPreview(frame));
    });
  }

  heroPause.addEventListener('click', () => {
    heroWanted = !heroWanted;
    syncLoops();
  });
  applyFilter('all');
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
  let lineup = [];
  let lineupName = '';
  let autoNext = false;
  let position = 0;
  let opener = null;

  function show(index, startAt = 0) {
    position = (index + lineup.length) % lineup.length;
    const work = byId[lineup[position]];
    const meta = [work.genre, work.length, work.model].filter(Boolean).join(', ');
    const set = (selector, text) => {
      const node = $(selector);
      node.textContent = text || '';
      node.hidden = !text;
    };

    $('#player-count').textContent = `${position + 1} of ${lineup.length}${lineupName ? `, ${lineupName}` : ''}`;
    $('#player-title').textContent = work.title;
    set('#player-meta', meta);
    set('#player-desc', work.logline);
    set('#player-craft', work.craft);
    set('#player-audio', work.audio);

    playerChapters.hidden = !work.chapters;
    playerChapters.innerHTML = (work.chapters || [])
      .map((c) => `<button type="button" data-seek="${c.seconds}">${c.time} ${esc(c.label)}</button>`)
      .join('');

    [['#player-prev', position - 1], ['#player-next', position + 1]].forEach(([selector, i]) => {
      $(`${selector} strong`).textContent = byId[lineup[(i + lineup.length) % lineup.length]].title;
    });
    $('#player-prev').hidden = $('#player-next').hidden = lineup.length < 2;

    playerVideo.pause();
    playerVideo.poster = work.poster;
    playerVideo.muted = false;
    // The media fragment starts chapter links at the right second without a seek race.
    playerVideo.src = startAt ? `${work.video}#t=${startAt}` : work.video;
    play(playerVideo);
  }

  function openPlayer(ids, index, options = {}) {
    lineup = ids;
    lineupName = options.name || '';
    autoNext = Boolean(options.autoNext);
    if (!player.open) {
      opener = document.activeElement;
      player.showModal();
      document.documentElement.classList.add('is-locked');
      syncLoops();
      syncStage();
    }
    show(index, options.startAt || 0);
    player.scrollTop = 0;
  }

  player.addEventListener('close', () => {
    if (player.open) return; // reopened before this event ran
    playerVideo.pause();
    playerVideo.removeAttribute('src');
    playerVideo.load();
    document.documentElement.classList.remove('is-locked');
    if (opener && opener.focus) opener.focus({ preventScroll: true });
    syncLoops();
    syncStage();
  });

  playerVideo.addEventListener('ended', () => {
    if (autoNext && position < lineup.length - 1) show(position + 1);
  });

  playerVideo.addEventListener('timeupdate', () => {
    if (playerChapters.hidden) return;
    const chapters = byId[lineup[position]].chapters || [];
    const now = playerVideo.currentTime + 0.5;
    const passed = chapters.filter((c) => c.seconds <= now).pop();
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
    } else if (event.key === 'ArrowLeft' && event.target !== playerVideo && lineup.length > 1) {
      event.preventDefault();
      show(position - 1);
    } else if (event.key === 'ArrowRight' && event.target !== playerVideo && lineup.length > 1) {
      event.preventDefault();
      show(position + 1);
    }
  });

  document.addEventListener('click', (event) => {
    const reel = event.target.closest('[data-play-showreel]');
    if (reel) {
      openPlayer(highlightIds, Number(reel.dataset.playShowreel) || 0, { name: 'Showreel', autoNext: true });
      return;
    }
    const item = event.target.closest('[data-play-work]');
    if (!item) return;
    const id = item.dataset.playWork;
    if (item.dataset.lineup === 'library') {
      const visible = tiles.filter((tile) => !tile.hidden).map((tile) => tile.dataset.id);
      const name = activeFilter === 'all' ? 'All work' : categoryLabel[activeFilter];
      openPlayer(visible, Math.max(0, visible.indexOf(id)), { name });
    } else {
      openPlayer(highlightIds, highlightIds.indexOf(id), { name: 'Highlights' });
    }
  });

  /* ---------- Header: mark the section you are in ---------- */
  const navLinks = $$('.bar nav a');
  const sections = ['highlights', 'library', 'control', 'work', 'contact'].map((id) => document.getElementById(id));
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
