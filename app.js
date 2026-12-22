/**
 * ============================================================================
 * MESIN BUKU KENANGAN INTERAKTIF 3D
 * ============================================================================
 * Membaca seluruh konten dari window.BOOK_CONFIG (config.js).
 */
(() => {
  const cfg = window.BOOK_CONFIG;
  if (!cfg) return;

  // --- Elemen DOM ---
  const lockScreen = document.getElementById("lock-screen");
  const lockCard = lockScreen.querySelector(".lock-card");
  const lockTitle = document.getElementById("lock-title");
  const lockSubtitle = document.getElementById("lock-subtitle");
  const pinDotsEl = document.getElementById("pin-dots");
  const lockFeedback = document.getElementById("lock-feedback");
  const lockHint = document.getElementById("lock-hint");
  const btnHintToggle = document.getElementById("btn-hint-toggle");
  const btnBackspace = document.getElementById("btn-backspace");

  const book3d = document.getElementById("book-3d");
  const bookMobile = document.getElementById("book-mobile");
  const bookViewport = document.getElementById("book-viewport");
  const pageIndicator = document.getElementById("page-indicator");
  const progressDots = document.getElementById("progress-dots");
  const btnPrevSide = document.getElementById("nav-prev-side");
  const btnNextSide = document.getElementById("nav-next-side");
  const btnFirst = document.getElementById("btn-first");
  const btnPrev = document.getElementById("btn-prev");
  const btnNext = document.getElementById("btn-next");
  const btnLast = document.getElementById("btn-last");

  const btnThumbs = document.getElementById("btn-thumbnails");
  const thumbsDrawer = document.getElementById("thumbs-drawer");
  const thumbsGrid = document.getElementById("thumbs-grid");
  const btnCloseDrawer = document.getElementById("btn-close-drawer");
  const btnZoom = document.getElementById("btn-zoom");
  const btnSound = document.getElementById("btn-sound");
  const btnFullscreen = document.getElementById("btn-fullscreen");
  const btnRelock = document.getElementById("btn-relock");

  const miniPlayer = document.getElementById("mini-player");
  const miniTrackLabel = document.getElementById("mini-track-label");
  const miniPlayIcon = document.getElementById("mini-play-icon");
  const bgAudio = document.getElementById("bg-audio");

  const lightboxModal = document.getElementById("lightbox-modal");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxDate = document.getElementById("lightbox-date");
  const lightboxLocation = document.getElementById("lightbox-location");
  const lightboxStory = document.getElementById("lightbox-story");
  const lightboxClose = document.getElementById("lightbox-close");
  const lightboxPrev = document.getElementById("lightbox-prev");
  const lightboxNext = document.getElementById("lightbox-next");

  const letterModal = document.getElementById("letter-modal");
  const letterClose = document.getElementById("letter-close");

  // --- Status Aplikasi ---
  const TOTAL_FACES = 12;
  const TOTAL_SHEETS = 6;
  let currentSheet = 0; // 0 = sampul depan, 1..5 = bentangan, 6 = sampul belakang
  let mobilePage = 0;   // 0..11
  let isMobileMode = window.innerWidth <= 760;
  let soundEnabled = true;
  let isZoomed = false;

  let enteredPin = "";
  let isUnlocked = !cfg.lockScreen?.enabled;

  // Galeri foto terpusat untuk Lightbox
  const galleryItems = [];
  let currentLightboxIdx = 0;

  // Status Audio & Vinyl
  let activeTrackIdx = 0;
  let isPlayingMusic = false;
  let audioCtx = null;
  let synthTimer = null;
  let synthStep = 0;

  // Daftar judul halaman untuk Drawer & Indikator
  const PAGE_META = [
    { label: "Sampul Depan", short: "Sampul" },
    { label: "Kolase Hati", short: "Hal 2" },
    { label: "Polaroid Kenangan", short: "Hal 3" },
    { label: "Hari Kutemukan Dirimu", short: "Hal 4" },
    { label: "Potongan Momen", short: "Hal 5" },
    { label: "Potret & Filmstrip", short: "Hal 6" },
    { label: "Hal yang Kusuka", short: "Hal 7" },
    { label: "Jejak Lokasi Kita", short: "Hal 8" },
    { label: "Vinyl & Lagu Kita", short: "Hal 9" },
    { label: "Amplop Surat Rahasia", short: "Hal 10" },
    { label: "Untuk Kekasihku", short: "Hal 11" },
    { label: "Sampul Belakang", short: "Penutup" },
  ];

  // ==========================================================================
  // 1. UTILITAS AUDIO (EFEK KERTAS, LONCENG, DAN SYNTH KOTAK MUSIK)
  // ==========================================================================
  function ensureAudioCtx() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playPageFlipSound() {
    if (!soundEnabled) return;
    const ctx = ensureAudioCtx();
    if (!ctx) return;

    // Desis kertas halus berbasis white noise terfilter
    const dur = 0.19;
    const bufferSize = Math.floor(ctx.sampleRate * dur);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.sin((i / bufferSize) * Math.PI);
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(1450, ctx.currentTime);
    filter.Q.value = 1.4;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);

    noise.connect(filter).connect(gain).connect(ctx.destination);
    noise.start();
  }

  function playSoftChime(freqs = [523.25, 659.25, 783.99]) {
    if (!soundEnabled) return;
    const ctx = ensureAudioCtx();
    if (!ctx) return;

    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const t = ctx.currentTime + idx * 0.08;
      osc.type = "sine";
      osc.frequency.setValueAtTime(f, t);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(0.06, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.55);
      osc.connect(gain).connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.6);
    });
  }

  function stopSynthMusic() {
    if (synthTimer) {
      clearInterval(synthTimer);
      synthTimer = null;
    }
  }

  function startSynthMusic(track) {
    stopSynthMusic();
    const ctx = ensureAudioCtx();
    if (!ctx) return;

    const notes = track.moodFreqs?.length
      ? track.moodFreqs
      : [261.63, 329.63, 392.0, 493.88, 392.0, 329.63];

    const playNote = () => {
      if (!isPlayingMusic || !soundEnabled) return;
      const freq = notes[synthStep % notes.length];
      synthStep++;

      const osc = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gain = ctx.createGain();
      const now = ctx.currentTime;

      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, now);
      osc2.type = "sine";
      osc2.frequency.setValueAtTime(freq * 2, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.05, now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.15);

      osc.connect(gain);
      osc2.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc2.start(now);
      osc.stop(now + 1.2);
      osc2.stop(now + 1.2);
    };

    playNote();
    synthTimer = setInterval(playNote, 560);
  }

  function syncMusicUI() {
    const tracks = cfg.vinylPage?.tracks || [];
    const track = tracks[activeTrackIdx];
    if (track) {
      miniTrackLabel.textContent = isPlayingMusic
        ? `${track.title} — ${track.artist}`
        : `Putar: ${track.title}`;
    }
    miniPlayer.classList.toggle("playing", isPlayingMusic);
    miniPlayIcon.textContent = isPlayingMusic ? "❚❚" : "▶";

    // Sinkronkan semua piringan vinyl, tonearm, dan baris lagu (desktop + mobile)
    document.querySelectorAll(".vinyl-disc").forEach((el) => {
      el.classList.toggle("spinning", isPlayingMusic);
    });
    document.querySelectorAll(".tonearm").forEach((el) => {
      el.classList.toggle("engaged", isPlayingMusic);
    });
    document.querySelectorAll(".track-row").forEach((row) => {
      const idx = Number(row.dataset.trackIdx);
      const active = idx === activeTrackIdx;
      row.classList.toggle("active", active);
      const statusEl = row.querySelector(".track-status");
      if (statusEl) {
        statusEl.textContent = active && isPlayingMusic ? "♫ Sedang Diputar" : active ? "Siap" : "Putar";
      }
    });
  }

  function playTrack(idx) {
    const tracks = cfg.vinylPage?.tracks || [];
    if (!tracks.length) return;

    const sameTrack = idx === activeTrackIdx;
    activeTrackIdx = idx;

    if (sameTrack && isPlayingMusic) {
      pauseMusic();
      return;
    }

    isPlayingMusic = true;
    const track = tracks[idx];
    bgAudio.pause();
    stopSynthMusic();

    if (track.audioSrc) {
      bgAudio.src = track.audioSrc;
      bgAudio.loop = true;
      bgAudio.muted = !soundEnabled;
      bgAudio.play().catch(() => {
        // Fallback halus jika browser memblokir atau file belum ada
        startSynthMusic(track);
      });
    } else if (soundEnabled) {
      startSynthMusic(track);
    }

    syncMusicUI();
  }

  function pauseMusic() {
    isPlayingMusic = false;
    bgAudio.pause();
    stopSynthMusic();
    syncMusicUI();
  }

  // ==========================================================================
  // 2. PEMBUAT KONTEN HALAMAN (12 MUKA)
  // ==========================================================================
  function registerPhoto(item) {
    const idx = galleryItems.length;
    galleryItems.push(item);
    return idx;
  }

  function openLightbox(idx) {
    if (!galleryItems[idx]) return;
    currentLightboxIdx = idx;
    const item = galleryItems[idx];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.title || "Foto kenangan";
    lightboxTitle.textContent = item.title || "Kenangan Indah";
    lightboxDate.textContent = item.date || "";
    lightboxLocation.textContent = item.location || "";
    lightboxStory.textContent = item.story || "";
    lightboxModal.classList.remove("hidden");
  }

  function buildCoverFace(data, isBack = false) {
    const el = document.createElement("div");
    el.className = isBack ? "page-inner cover-surface cover-back" : "page-inner cover-surface";
    el.innerHTML = `
      <div class="cover-frame"></div>
      <div class="cover-script cover-script-top">${data.topScript}</div>
      <div class="cover-photo-wrap">
        <span class="cover-sparkle" aria-hidden="true">✦</span>
        <img src="${data.photo}" alt="Foto sampul" />
        <div class="wax-seal cover-wax">${data.waxInitials}</div>
      </div>
      <div class="cover-script cover-script-bottom">${data.bottomScript}</div>
      ${!isBack ? `<p class="cover-caption">${data.photoCaption}</p><span class="cover-cta">${data.footerHint}</span>` : ""}
    `;
    return el;
  }

  function buildHeartPage() {
    const d = cfg.heartPage;
    const el = document.createElement("div");
    el.className = "page-inner parchment-page";

    const stage = document.createElement("div");
    stage.className = "heart-stage";
    stage.innerHTML = `
      <div class="heart-center-copy">
        <h2>${d.centerText}</h2>
        <p>${d.subText}</p>
      </div>
      <span class="page-corner-hint" style="color:#5b4236">← Hal 2</span>
    `;

    // 12 titik kurva hati simetris di dalam kanvas 440x600
    const count = Math.max(12, d.photos.length);
    for (let i = 0; i < count; i++) {
      const t = (i / count) * Math.PI * 2;
      // Persamaan parametrik hati klasik
      const hx = 16 * Math.pow(Math.sin(t), 3);
      const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
      const xPct = 50 + hx * 2.45;
      const yPct = 47.5 + hy * 2.3;

      const photo = d.photos[i % d.photos.length];
      const galIdx = registerPhoto(photo);

      const thumb = document.createElement("button");
      thumb.type = "button";
      thumb.className = "heart-thumb";
      thumb.style.left = `${xPct.toFixed(1)}%`;
      thumb.style.top = `${yPct.toFixed(1)}%`;
      thumb.style.setProperty("--rot", `${((i % 2 === 0 ? -1 : 1) * ((i * 5) % 11 + 2))}deg`);
      thumb.title = `${photo.title} (Klik untuk perbesar)`;
      thumb.innerHTML = `<img src="${photo.src}" alt="${photo.title}" />`;
      thumb.addEventListener("click", (e) => {
        e.stopPropagation();
        openLightbox(galIdx);
      });
      stage.appendChild(thumb);
    }

    el.appendChild(stage);
    return el;
  }

  function buildPolaroidPage() {
    const d = cfg.polaroidPage;
    const el = document.createElement("div");
    el.className = "page-inner polaroid-page";
    el.innerHTML = `<img class="page-backdrop-img" src="${d.backdropPhoto}" alt="" />`;

    d.polaroids.forEach((p) => {
      const galIdx = registerPhoto({
        src: p.src,
        title: p.caption,
        date: p.date,
        location: p.location,
        story: p.story,
      });

      const card = document.createElement("button");
      card.type = "button";
      card.className = "polaroid-card";
      card.title = "Klik untuk melihat foto & cerita lengkap";
      card.innerHTML = `
        <div class="washi-tape tape-left"></div>
        <div class="washi-tape tape-right"></div>
        <div class="polaroid-img-box">
          <img src="${p.src}" alt="${p.caption}" />
        </div>
        <div class="polaroid-caption-row">
          <span class="polaroid-caption">${p.caption}</span>
          <span class="polaroid-date">${p.date}</span>
        </div>
      `;
      card.addEventListener("click", (e) => {
        e.stopPropagation();
        openLightbox(galIdx);
      });
      el.appendChild(card);
    });

    el.insertAdjacentHTML("beforeend", `<span class="page-corner-hint">Hal 3 →</span>`);
    return el;
  }

  function buildStoryPage() {
    const d = cfg.storyPage;
    const el = document.createElement("div");
    el.className = "page-inner story-page";

    const eyesGalIdx = registerPhoto({
      src: d.eyesPhoto,
      title: "Tatapan Favoritku",
      date: "",
      location: "",
      story: d.eyesCaption,
    });

    const formatParas = (txt) =>
      txt
        .split("\n\n")
        .map((p) => `<p>${p}</p>`)
        .join("");

    el.innerHTML = `
      <div class="story-top">
        <div class="story-heading">
          <h2>${d.titleLine1}</h2>
          <h2 class="indent">${d.titleLine2}</h2>
        </div>
        <div class="eyes-strip" title="Klik untuk melihat detail">
          <img src="${d.eyesPhoto}" alt="Foto tatapan mata" />
        </div>
      </div>
      <div class="story-columns">
        <div class="story-col">${formatParas(d.column1)}</div>
        <div class="story-col">${formatParas(d.column2)}</div>
      </div>
      <span class="page-corner-hint">← Hal 4</span>
    `;

    el.querySelector(".eyes-strip").addEventListener("click", (e) => {
      e.stopPropagation();
      openLightbox(eyesGalIdx);
    });
    el.querySelector(".story-columns").addEventListener("click", (e) => e.stopPropagation());
    return el;
  }

  function buildCutoutPage() {
    const d = cfg.cutoutPage;
    const el = document.createElement("div");
    el.className = "page-inner olive-dots-page";
    el.innerHTML = `<span class="olive-note">${d.topNote}</span>`;

    d.photos.forEach((p) => {
      const galIdx = registerPhoto(p);
      const card = document.createElement("div");
      card.className = "cutout-card";
      card.title = "Klik untuk memperbesar kenangan";
      card.innerHTML = `
        <div class="washi-tape tape-left"></div>
        <img src="${p.src}" alt="${p.title}" />
        <span class="cutout-tag">${p.title}</span>
      `;
      card.addEventListener("click", (e) => {
        e.stopPropagation();
        openLightbox(galIdx);
      });
      el.appendChild(card);
    });

    el.insertAdjacentHTML("beforeend", `<span class="page-corner-hint" style="background:rgba(0,0,0,0.45);padding:2px 7px;border-radius:6px;">Hal 5 →</span>`);
    return el;
  }

  function buildPortraitPage() {
    const d = cfg.portraitPage;
    const el = document.createElement("div");
    el.className = "page-inner striped-portrait-page";

    const mainGalIdx = registerPhoto(d.mainPhoto);
    const mainWrap = document.createElement("div");
    mainWrap.className = "portrait-main-wrap";
    mainWrap.title = "Klik untuk perbesar potret";
    mainWrap.innerHTML = `
      <span class="star-deco star-1">★</span>
      <span class="star-deco star-2">✦</span>
      <img src="${d.mainPhoto.src}" alt="${d.mainPhoto.title}" />
      <span class="portrait-label">${d.mainPhoto.title}</span>
    `;
    mainWrap.addEventListener("click", (e) => {
      e.stopPropagation();
      openLightbox(mainGalIdx);
    });

    const miniCol = document.createElement("div");
    miniCol.className = "mini-strip-col";
    d.miniPhotos.forEach((m) => {
      const idx = registerPhoto(m);
      const f = document.createElement("div");
      f.className = "mini-frame";
      f.title = `${m.title} — Klik untuk perbesar`;
      f.innerHTML = `<img src="${m.src}" alt="${m.title}" />`;
      f.addEventListener("click", (e) => {
        e.stopPropagation();
        openLightbox(idx);
      });
      miniCol.appendChild(f);
    });

    el.appendChild(mainWrap);
    el.appendChild(miniCol);
    el.insertAdjacentHTML("beforeend", `<span class="page-corner-hint" style="background:rgba(0,0,0,0.55);padding:2px 7px;border-radius:6px;">← Hal 6</span>`);
    return el;
  }

  function buildPoemPage() {
    const d = cfg.poemPage;
    const el = document.createElement("div");
    el.className = "page-inner cocoa-dots-page";

    const listItems = d.items.map((item) => `<li><span>${item}</span></li>`).join("");
    el.innerHTML = `
      <div class="poem-sheet">
        <h2 class="poem-title">${d.title}</h2>
        <ul class="poem-list">${listItems}</ul>
        <p class="poem-sign">${d.footerSign}</p>
      </div>
      <span class="page-corner-hint" style="background:rgba(0,0,0,0.55);padding:2px 7px;border-radius:6px;">Hal 7 →</span>
    `;
    el.querySelector(".poem-list").addEventListener("click", (e) => e.stopPropagation());
    return el;
  }

  function buildPlacesPage() {
    const d = cfg.placesPage;
    const el = document.createElement("div");
    el.className = "page-inner places-page";
    el.innerHTML = `
      <img class="page-backdrop-img" src="${d.backdropPhoto}" alt="" style="filter:grayscale(100%) brightness(0.7);" />
      <div class="places-banner">${d.title}</div>
      <span class="page-corner-hint" style="background:rgba(0,0,0,0.55);padding:2px 7px;border-radius:6px;">← Hal 8</span>
    `;

    d.pins.forEach((pin) => {
      const idx = registerPhoto({
        src: pin.src,
        title: pin.label,
        date: pin.date,
        location: pin.label,
        story: pin.story,
      });
      const marker = document.createElement("div");
      marker.className = "map-pin";
      marker.style.top = pin.top;
      marker.style.left = pin.left;
      marker.title = `Klik pin "${pin.label}" untuk baca cerita`;
      marker.innerHTML = `
        <div class="pin-bubble"><img src="${pin.src}" alt="${pin.label}" /></div>
        <span class="pin-label">📍 ${pin.label}</span>
      `;
      marker.addEventListener("click", (e) => {
        e.stopPropagation();
        openLightbox(idx);
      });
      el.appendChild(marker);
    });

    return el;
  }

  function buildVinylPage() {
    const d = cfg.vinylPage;
    const el = document.createElement("div");
    el.className = "page-inner vinyl-page";

    const coversHTML = d.vinylCovers
      .slice(0, 4)
      .map((src) => `<img src="${src}" alt="Sampul lagu" />`)
      .join("");

    const tracksHTML = d.tracks
      .map(
        (t, i) => `
        <button type="button" class="track-row" data-track-idx="${i}" title="${t.note || "Klik untuk memutar"}">
          <span class="track-num">${t.num}</span>
          <div class="track-info">
            <div class="track-name">${t.title}</div>
            <div class="track-artist">${t.artist}</div>
          </div>
          <span class="track-status">Putar</span>
        </button>
      `
      )
      .join("");

    el.innerHTML = `
      <div class="vinyl-header">
        <span class="prefix">${d.titlePrefix}</span>
        <span class="highlight">${d.titleHighlight}</span>
      </div>
      <div class="turntable">
        <div class="vinyl-disc ${isPlayingMusic ? "spinning" : ""}" title="Klik piringan untuk Putar / Jeda">
          <div class="vinyl-covers-ring">${coversHTML}</div>
          <div class="vinyl-spindle"></div>
        </div>
        <div class="tonearm ${isPlayingMusic ? "engaged" : ""}">
          <div class="tonearm-base"></div>
          <div class="tonearm-rod"></div>
          <div class="tonearm-head"></div>
        </div>
      </div>
      <div class="tracklist">${tracksHTML}</div>
      <span class="page-corner-hint" style="color:#5c1616">Hal 9 →</span>
    `;

    el.querySelector(".vinyl-disc").addEventListener("click", (e) => {
      e.stopPropagation();
      if (isPlayingMusic) pauseMusic();
      else playTrack(activeTrackIdx);
    });

    el.querySelectorAll(".track-row").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        playTrack(Number(btn.dataset.trackIdx));
      });
    });

    return el;
  }

  function openLetterModal() {
    const d = cfg.envelopePage;
    document.getElementById("modal-letter-salutation").textContent = d.letterSalutation;
    document.getElementById("modal-letter-body").textContent = d.letterBody;
    document.getElementById("modal-letter-closing").textContent = d.letterClosing;
    document.getElementById("modal-letter-signature").textContent = d.letterSignature;
    letterModal.classList.remove("hidden");
  }

  function buildEnvelopePage() {
    const d = cfg.envelopePage;
    const el = document.createElement("div");
    el.className = "page-inner envelope-page";

    el.innerHTML = `
      <div class="envelope-wrap" title="Klik untuk membuka segel surat">
        <div class="env-back"></div>
        <div class="env-letter-preview">
          <strong>${d.letterSalutation}</strong><br />
          ${d.letterBody.slice(0, 120)}...
        </div>
        <div class="env-pocket"></div>
        <div class="env-flap"></div>
        <div class="env-wax-heart">${d.sealText}</div>
      </div>
      <div class="env-prompt">💌 ${d.promptText}</div>
      <span class="page-corner-hint" style="background:rgba(0,0,0,0.55);padding:2px 7px;border-radius:6px;">← Hal 10</span>
    `;

    const env = el.querySelector(".envelope-wrap");
    env.addEventListener("click", (e) => {
      e.stopPropagation();
      if (!env.classList.contains("opened")) {
        env.classList.add("opened");
        playSoftChime([440, 554.37, 659.25]);
        setTimeout(openLetterModal, 420);
      } else {
        openLetterModal();
      }
    });

    return el;
  }

  function buildFinalLetterPage() {
    const d = cfg.finalLetterPage;
    const el = document.createElement("div");
    el.className = "page-inner final-letter-page";
    el.innerHTML = `
      <h2 class="final-letter-title">${d.title}</h2>
      <div class="scalloped-card">
        <div class="scalloped-body">${d.body}</div>
        <div class="scalloped-sign">${d.signature}</div>
      </div>
      <div class="wainscot-border"></div>
      <span class="page-corner-hint" style="bottom:60px;color:#fff">Hal 11 →</span>
    `;
    el.querySelector(".scalloped-card").addEventListener("click", (e) => e.stopPropagation());
    return el;
  }

  function createPageFace(faceIndex) {
    switch (faceIndex) {
      case 0: return buildCoverFace(cfg.frontCover, false);
      case 1: return buildHeartPage();
      case 2: return buildPolaroidPage();
      case 3: return buildStoryPage();
      case 4: return buildCutoutPage();
      case 5: return buildPortraitPage();
      case 6: return buildPoemPage();
      case 7: return buildPlacesPage();
      case 8: return buildVinylPage();
      case 9: return buildEnvelopePage();
      case 10: return buildFinalLetterPage();
      case 11: return buildCoverFace(cfg.backCover, true);
      default: return document.createElement("div");
    }
  }

  // ==========================================================================
  // 3. RENDER BUKU 3D DESKTOP & MOBILE
  // ==========================================================================
  const sheetEls = [];

  function initDesktopBook() {
    book3d.innerHTML = "";
    sheetEls.length = 0;

    for (let s = 0; s < TOTAL_SHEETS; s++) {
      const sheet = document.createElement("div");
      sheet.className = "sheet";
      sheet.dataset.sheet = s;

      const front = document.createElement("div");
      front.className = "sheet-face sheet-front";
      front.appendChild(createPageFace(s * 2));
      front.addEventListener("click", () => goToSheet(currentSheet + 1));

      const back = document.createElement("div");
      back.className = "sheet-face sheet-back";
      back.appendChild(createPageFace(s * 2 + 1));
      back.addEventListener("click", () => goToSheet(currentSheet - 1));

      sheet.appendChild(front);
      sheet.appendChild(back);
      book3d.appendChild(sheet);
      sheetEls.push(sheet);
    }
  }

  function updateDesktopSheets() {
    book3d.classList.remove("state-cover", "state-open", "state-back");
    if (currentSheet === 0) book3d.classList.add("state-cover");
    else if (currentSheet === TOTAL_SHEETS) book3d.classList.add("state-back");
    else book3d.classList.add("state-open");

    sheetEls.forEach((sheet, idx) => {
      const flipped = idx < currentSheet;
      sheet.classList.toggle("flipped", flipped);
      sheet.classList.toggle("is-active-left", idx === currentSheet - 1);
      sheet.classList.toggle("is-active-right", idx === currentSheet);
      // Tumpukan z-index akurat: halaman kanan diurut menurun, kiri diurut menaik
      sheet.style.zIndex = flipped ? idx + 1 : TOTAL_SHEETS - idx;
    });
  }

  function renderMobilePage() {
    bookMobile.innerHTML = "";
    const card = document.createElement("div");
    card.className = "mobile-page-card";
    const face = createPageFace(mobilePage);
    card.appendChild(face);
    bookMobile.appendChild(card);

    // Skalakan konten 440x600 agar pas sempurna di kartu mobile
    const scaleX = bookMobile.clientWidth / 440;
    const scaleY = bookMobile.clientHeight / 600;
    const s = Math.min(scaleX, scaleY);
    face.style.transform = `scale(${s})`;
    card.style.width = `${440 * s}px`;
    card.style.height = `${600 * s}px`;
    card.style.margin = "0 auto";
    syncMusicUI();
  }

  function goToSheet(target) {
    const clamped = Math.max(0, Math.min(TOTAL_SHEETS, target));
    if (clamped === currentSheet) return;

    // Angkat lembar yang sedang berbalik sementara di atas semua tumpukan
    const movingIdx = clamped > currentSheet ? currentSheet : currentSheet - 1;
    currentSheet = clamped;
    playPageFlipSound();
    updateDesktopSheets();
    if (sheetEls[movingIdx]) {
      sheetEls[movingIdx].style.zIndex = TOTAL_SHEETS + 10;
      setTimeout(updateDesktopSheets, 430);
    }
    updateNavigationUI();
  }

  function goToMobilePage(target) {
    const clamped = Math.max(0, Math.min(TOTAL_FACES - 1, target));
    if (clamped === mobilePage) return;
    mobilePage = clamped;
    playPageFlipSound();
    renderMobilePage();
    updateNavigationUI();
  }

  function updateNavigationUI() {
    if (isMobileMode) {
      const meta = PAGE_META[mobilePage];
      pageIndicator.textContent = `${meta.label} • ${mobilePage + 1} / ${TOTAL_FACES}`;
      btnPrev.disabled = btnPrevSide.disabled = btnFirst.disabled = mobilePage === 0;
      btnNext.disabled = btnNextSide.disabled = btnLast.disabled = mobilePage === TOTAL_FACES - 1;

      progressDots.querySelectorAll(".progress-dot").forEach((dot, idx) => {
        dot.classList.toggle("active", idx === mobilePage);
      });
    } else {
      let label = "";
      if (currentSheet === 0) label = "Sampul Depan • 1 / 12";
      else if (currentSheet === TOTAL_SHEETS) label = "Sampul Belakang • 12 / 12";
      else label = `Halaman ${currentSheet * 2} – ${currentSheet * 2 + 1} / 12`;

      pageIndicator.textContent = label;
      btnPrev.disabled = btnPrevSide.disabled = btnFirst.disabled = currentSheet === 0;
      btnNext.disabled = btnNextSide.disabled = btnLast.disabled = currentSheet === TOTAL_SHEETS;

      progressDots.querySelectorAll(".progress-dot").forEach((dot, idx) => {
        dot.classList.toggle("active", idx === currentSheet);
      });
    }

    // Tandai item aktif di drawer daftar halaman
    thumbsGrid.querySelectorAll(".thumb-item").forEach((item) => {
      const faceIdx = Number(item.dataset.faceIdx);
      const active = isMobileMode
        ? faceIdx === mobilePage
        : (currentSheet === 0 && faceIdx === 0) ||
          (currentSheet === TOTAL_SHEETS && faceIdx === 11) ||
          (faceIdx === currentSheet * 2 - 1 || faceIdx === currentSheet * 2);
      item.classList.toggle("active", active);
    });
  }

  function buildProgressAndDrawer() {
    progressDots.innerHTML = "";
    const dotCount = isMobileMode ? TOTAL_FACES : TOTAL_SHEETS + 1;
    for (let i = 0; i < dotCount; i++) {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "progress-dot";
      dot.title = isMobileMode ? PAGE_META[i].label : `Lompat ke bagian ${i + 1}`;
      dot.addEventListener("click", () => {
        if (isMobileMode) goToMobilePage(i);
        else goToSheet(i);
      });
      progressDots.appendChild(dot);
    }

    thumbsGrid.innerHTML = "";
    PAGE_META.forEach((m, faceIdx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "thumb-item";
      btn.dataset.faceIdx = faceIdx;
      btn.innerHTML = `<div class="thumb-badge">${m.short}</div><div class="thumb-name">${m.label}</div>`;
      btn.addEventListener("click", () => {
        if (isMobileMode) {
          goToMobilePage(faceIdx);
        } else {
          const targetSheet = faceIdx === 0 ? 0 : Math.ceil(faceIdx / 2);
          goToSheet(targetSheet);
        }
        thumbsDrawer.classList.add("hidden");
      });
      thumbsGrid.appendChild(btn);
    });
  }

  // ==========================================================================
  // 4. SKALA RESPONSIF OTOMATIS
  // ==========================================================================
  function handleResize() {
    const wasMobile = isMobileMode;
    isMobileMode = window.innerWidth <= 760;

    if (isMobileMode) {
      book3d.classList.add("hidden");
      bookMobile.classList.remove("hidden");
      if (!wasMobile) {
        mobilePage = currentSheet === 0 ? 0 : Math.min(11, currentSheet * 2 - 1);
        buildProgressAndDrawer();
      }
      renderMobilePage();
    } else {
      bookMobile.classList.add("hidden");
      book3d.classList.remove("hidden");
      if (wasMobile) {
        currentSheet = mobilePage === 0 ? 0 : Math.ceil(mobilePage / 2);
        buildProgressAndDrawer();
        updateDesktopSheets();
      }
      const availW = Math.max(300, window.innerWidth - 130);
      const availH = Math.max(300, window.innerHeight - 148);
      const scale = Math.min(availW / 880, availH / 600, 1.15);
      document.documentElement.style.setProperty("--book-scale", scale.toFixed(3));
    }
    updateNavigationUI();
  }

  // ==========================================================================
  // 5. KUNCI PIN / TANGGAL SPESIAL
  // ==========================================================================
  function renderPinDots() {
    const expectedLen = (cfg.lockScreen?.pin || "1402").length;
    pinDotsEl.innerHTML = "";
    for (let i = 0; i < expectedLen; i++) {
      const dot = document.createElement("span");
      dot.className = "pin-dot" + (i < enteredPin.length ? " filled" : "");
      pinDotsEl.appendChild(dot);
    }
  }

  function handlePinDigit(digit) {
    if (isUnlocked) return;
    const expectedPin = String(cfg.lockScreen?.pin || "1402");
    if (enteredPin.length >= expectedPin.length) return;

    enteredPin += digit;
    lockFeedback.textContent = "";
    renderPinDots();

    if (enteredPin.length === expectedPin.length) {
      if (enteredPin === expectedPin) {
        isUnlocked = true;
        document.body.classList.remove("is-locked");
        playSoftChime([523.25, 659.25, 783.99, 1046.5]);
        lockScreen.classList.add("hidden");
      } else {
        lockFeedback.textContent = cfg.lockScreen.wrongMessage || "PIN salah ♥";
        lockCard.classList.remove("shake");
        void lockCard.offsetWidth;
        lockCard.classList.add("shake");
        setTimeout(() => {
          enteredPin = "";
          renderPinDots();
        }, 420);
      }
    }
  }

  function initLockScreen() {
    const ls = cfg.lockScreen;
    if (!ls?.enabled) {
      btnRelock.classList.add("hidden");
      document.body.classList.remove("is-locked");
      return;
    }
    document.body.classList.add("is-locked");
    lockTitle.textContent = ls.title;
    lockSubtitle.textContent = ls.subtitle;
    lockHint.textContent = ls.hint;
    lockScreen.classList.remove("hidden");
    renderPinDots();

    lockScreen.querySelectorAll("[data-key]").forEach((btn) => {
      btn.addEventListener("click", () => handlePinDigit(btn.dataset.key));
    });
    btnBackspace.addEventListener("click", () => {
      enteredPin = enteredPin.slice(0, -1);
      renderPinDots();
    });
    btnHintToggle.addEventListener("click", () => {
      lockHint.classList.toggle("hidden");
    });
  }

  // ==========================================================================
  // 6. PARTIKEL DEBU EMAS & KELOPAK HALUS (CANVAS)
  // ==========================================================================
  function initAmbientParticles() {
    const canvas = document.getElementById("ambient-canvas");
    const ctx = canvas.getContext("2d");
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const particles = Array.from({ length: 34 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 2.2 + 0.7,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -(Math.random() * 0.35 + 0.12),
      alpha: Math.random() * 0.45 + 0.15,
    }));

    window.addEventListener("resize", () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    });

    function tick() {
      ctx.clearRect(0, 0, w, h);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(242, 220, 175, ${p.alpha})`;
        ctx.fill();
      }
      requestAnimationFrame(tick);
    }
    tick();
  }

  // ==========================================================================
  // 7. EVENT LISTENER NAVIGASI, SWIPE, KEYBOARD & MODAL
  // ==========================================================================
  function bindEvents() {
    const goPrev = () => (isMobileMode ? goToMobilePage(mobilePage - 1) : goToSheet(currentSheet - 1));
    const goNext = () => (isMobileMode ? goToMobilePage(mobilePage + 1) : goToSheet(currentSheet + 1));

    btnPrev.addEventListener("click", goPrev);
    btnPrevSide.addEventListener("click", goPrev);
    btnNext.addEventListener("click", goNext);
    btnNextSide.addEventListener("click", goNext);
    btnFirst.addEventListener("click", () => (isMobileMode ? goToMobilePage(0) : goToSheet(0)));
    btnLast.addEventListener("click", () => (isMobileMode ? goToMobilePage(TOTAL_FACES - 1) : goToSheet(TOTAL_SHEETS)));

    btnThumbs.addEventListener("click", () => thumbsDrawer.classList.toggle("hidden"));
    btnCloseDrawer.addEventListener("click", () => thumbsDrawer.classList.add("hidden"));

    btnZoom.addEventListener("click", () => {
      isZoomed = !isZoomed;
      bookViewport.classList.toggle("zoomed", isZoomed);
      btnZoom.classList.toggle("active", isZoomed);
    });

    btnSound.addEventListener("click", () => {
      soundEnabled = !soundEnabled;
      btnSound.classList.toggle("active", soundEnabled);
      bgAudio.muted = !soundEnabled;
      if (!soundEnabled) stopSynthMusic();
      else if (isPlayingMusic) {
        const track = cfg.vinylPage?.tracks?.[activeTrackIdx];
        if (track && !track.audioSrc) startSynthMusic(track);
      }
    });

    btnFullscreen.addEventListener("click", () => {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen?.().catch(() => {});
      } else {
        document.exitFullscreen?.().catch(() => {});
      }
    });

    btnRelock.addEventListener("click", () => {
      if (!cfg.lockScreen?.enabled) return;
      isUnlocked = false;
      enteredPin = "";
      lockFeedback.textContent = "";
      renderPinDots();
      document.body.classList.add("is-locked");
      lockScreen.classList.remove("hidden");
    });

    miniPlayer.addEventListener("click", () => {
      if (isPlayingMusic) pauseMusic();
      else playTrack(activeTrackIdx);
    });

    // Lightbox kontrol
    lightboxClose.addEventListener("click", () => lightboxModal.classList.add("hidden"));
    lightboxModal.addEventListener("click", (e) => {
      if (e.target === lightboxModal) lightboxModal.classList.add("hidden");
    });
    lightboxPrev.addEventListener("click", () => {
      openLightbox((currentLightboxIdx - 1 + galleryItems.length) % galleryItems.length);
    });
    lightboxNext.addEventListener("click", () => {
      openLightbox((currentLightboxIdx + 1) % galleryItems.length);
    });

    // Modal Surat
    letterClose.addEventListener("click", () => letterModal.classList.add("hidden"));
    letterModal.addEventListener("click", (e) => {
      if (e.target === letterModal) letterModal.classList.add("hidden");
    });

    // Keyboard Support (PIN + Navigasi Buku + Escape)
    window.addEventListener("keydown", (e) => {
      if (!isUnlocked) {
        if (/^[0-9]$/.test(e.key)) handlePinDigit(e.key);
        else if (e.key === "Backspace") {
          enteredPin = enteredPin.slice(0, -1);
          renderPinDots();
        }
        return;
      }

      if (e.key === "Escape") {
        lightboxModal.classList.add("hidden");
        letterModal.classList.add("hidden");
        thumbsDrawer.classList.add("hidden");
        return;
      }
      if (!lightboxModal.classList.contains("hidden")) {
        if (e.key === "ArrowLeft") lightboxPrev.click();
        if (e.key === "ArrowRight") lightboxNext.click();
        return;
      }
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    });

    // Swipe layar sentuh
    let touchStartX = 0;
    bookViewport.addEventListener("touchstart", (e) => {
      touchStartX = e.changedTouches[0].clientX;
    }, { passive: true });
    bookViewport.addEventListener("touchend", (e) => {
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 48) {
        if (dx < 0) goNext();
        else goPrev();
      }
    }, { passive: true });

    window.addEventListener("resize", handleResize);
  }

  // ==========================================================================
  // INISIALISASI
  // ==========================================================================
  document.title = `${cfg.bookTitle} — ${cfg.bookSubtitle}`;
  document.getElementById("topbar-title").textContent = cfg.bookTitle;
  document.getElementById("topbar-subtitle").textContent = cfg.bookSubtitle;

  initLockScreen();
  initDesktopBook();
  buildProgressAndDrawer();
  handleResize();
  updateDesktopSheets();
  syncMusicUI();
  bindEvents();
  initAmbientParticles();
})();
