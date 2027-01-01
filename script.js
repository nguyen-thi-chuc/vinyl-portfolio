/* =========================================================================
   CHÚC RECORDS · VNU1001 — PHÒNG NGHE ĐĨA THAN (VINYL RECORD STUDIO JS)
   ========================================================================= */

(function () {
  'use strict';

  const PORTFOLIO_LIVE_URL = 'https://nguyen-thi-chuc.github.io/vinyl-portfolio/';
  const THEME_STORAGE_KEY = 'vinyl_studio_theme_v2';
  const PDFJS_WORKER_SRC = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
  const VIEW_ORDER = ['ban-dia', 'booklet', 'tracklist', 'outro'];

  const prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Inline SVG Icons (0 rare Unicode characters, 0 square boxes)
  const SVG_SPARKLE = '<svg class="inline-ui-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z"></path></svg>';
  const SVG_RESET = '<svg class="inline-ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-2.64-6.36"></path><polyline points="21 3 21 9 15 9"></polyline></svg>';
  const SVG_RESTORE = '<svg class="inline-ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 2.64-6.36"></path><polyline points="3 3 3 9 9 9"></polyline></svg>';
  const SVG_COPY = '<svg class="inline-ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>';
  const SVG_CUT = '<svg class="inline-ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="6" cy="6" r="3"></circle><circle cx="6" cy="18" r="3"></circle><line x1="20" y1="4" x2="8.12" y2="15.88"></line><line x1="14.47" y1="14.48" x2="20" y2="20"></line><line x1="8.12" y1="8.12" x2="12" y2="12"></line></svg>';
  const SVG_TRASH = '<svg class="inline-ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path><path d="M10 11v6"></path><path d="M14 11v6"></path></svg>';
  const SVG_WARN = '<svg class="inline-ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>';
  const SVG_FOLDER = '<svg class="inline-ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path></svg>';
  const SVG_FILE = '<svg class="inline-ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline></svg>';

  // DOM References
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const viewTargets = Array.from(document.querySelectorAll('[data-view-target]'));
  const pageViews = Array.from(document.querySelectorAll('.page-view[data-view]'));
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  const printButtons = Array.from(document.querySelectorAll('.js-print-btn'));

  // Turntable & Hero (Page 1)
  const heroStage = document.getElementById('heroStage');
  const heroTocCol = document.getElementById('heroTocCol');
  const tocItems = Array.from(document.querySelectorAll('.toc-item'));
  const turntableDeck = document.getElementById('turntableDeck');
  const studioSpotlight = document.getElementById('studioSpotlight');
  const needleRipple = document.getElementById('needleRipple');
  const ambientWaveCanvas = document.getElementById('ambient-wave-canvas');
  const deckPlayBtn = document.getElementById('deckPlayBtn');
  const deckPlayLabel = document.getElementById('deckPlayLabel');
  const rpmReadout = document.getElementById('rpmReadout');
  const rpmBtns = Array.from(document.querySelectorAll('[data-rpm-val]'));

  // Booklet (Page 2)
  const avatarSleeve3d = document.getElementById('avatarSleeve3d');
  const sleeve3dFlipper = document.getElementById('sleeve3dFlipper');
  const sleeve3dGlare = document.getElementById('sleeve3dGlare');
  const sleeveQuickFlipBtn = document.getElementById('sleeveQuickFlipBtn');
  const linerTabBtns = Array.from(document.querySelectorAll('[data-liner-tab]'));
  const linerPanels = Array.from(document.querySelectorAll('[data-liner-panel]'));

  // Tracklist Split-Screen Player (Page 3)
  const trackRows = Array.from(document.querySelectorAll('.track-row[data-track-index]'));
  const nowSpinningStage = document.getElementById('nowSpinningStage');
  const stageVinylSpin = document.getElementById('stageVinylSpin');
  const stageTrackBadge = document.getElementById('stageTrackBadge');
  const stageTrackTitle = document.getElementById('stageTrackTitle');
  const stageTabsBar = document.getElementById('stageTabsBar');
  const stageTabBtns = stageTabsBar ? Array.from(stageTabsBar.querySelectorAll('[data-stage-tab]')) : [];
  const stageBody = document.getElementById('stageBody');
  const trackPrevBtn = document.getElementById('trackPrevBtn');
  const trackNextBtn = document.getElementById('trackNextBtn');
  const trackFullscreenBtn = document.getElementById('trackFullscreenBtn');
  const trackFullscreenLabel = document.getElementById('trackFullscreenLabel');
  const printOnlySummary = document.getElementById('printOnlySummary');

  // Outro (Page 4)
  const radarNodes = Array.from(document.querySelectorAll('.radar-node'));
  const radarLabels = Array.from(document.querySelectorAll('.radar-axis-label'));
  const faderItems = Array.from(document.querySelectorAll('.fader-item[data-skill-axis]'));
  const radarTipBadge = document.getElementById('radarTipBadge');
  const radarTipTitle = document.getElementById('radarTipTitle');
  const radarTipDesc = document.getElementById('radarTipDesc');
  const cube3dStage = document.getElementById('cube3dStage');
  const knowledgeCube = document.getElementById('knowledgeCube');
  const cubeFaceBtns = Array.from(document.querySelectorAll('[data-cube-face]'));
  const jumpTrackBtns = Array.from(document.querySelectorAll('[data-jump-track]'));
  const theEndBtn = document.getElementById('theEndBtn');
  const theEndMessage = document.getElementById('theEndMessage');

  // Now Playing Bar
  const npStatusLabel = document.getElementById('npStatusLabel');
  const npTitle = document.getElementById('npTitle');
  const npPrevBtn = document.getElementById('npPrevBtn');
  const npNextBtn = document.getElementById('npNextBtn');
  const npPrevLabel = document.getElementById('npPrevLabel');
  const npNextLabel = document.getElementById('npNextLabel');
  const npWaveBtn = document.getElementById('npWaveBtn');
  const npStageDots = Array.from(document.querySelectorAll('.np-stage-dot'));

  // Cat Mascot & QR & Canvases
  const catMascot = document.getElementById('catMascot');
  const catTrigger = document.getElementById('catTrigger');
  const catHopper = document.getElementById('catHopper');
  const catSpeechBubble = document.getElementById('catSpeechBubble');
  const catSpeechText = document.getElementById('catSpeechText');
  const catPupilLeft = document.getElementById('catPupilLeft');
  const catPupilRight = document.getElementById('catPupilRight');

  const qrButtons = Array.from(document.querySelectorAll('.js-qr-btn'));
  const qrModal = document.getElementById('qrModal');
  const qrModalClose = document.getElementById('qrModalClose');
  const qrCodeMount = document.getElementById('qrCodeMount');
  const copyPortfolioLinkBtn = document.getElementById('copyPortfolioLinkBtn');
  const copyLinkBtnText = document.getElementById('copyLinkBtnText');

  const cursorCanvas = document.getElementById('cursor-sparkle-canvas');
  const confettiCanvas = document.getElementById('confetti-burst-canvas');

  let currentView = 'ban-dia';
  let activeTrackIdx = 0;
  let activeStageTab = 'overview';
  let isPlaying = false;
  let currentRpm = 33;
  let hasInitializedTrack = false;
  let isFullscreenTrack = false;
  let isInteractingWithSleeve3d = false;
  let activePdfSession = null;
  let pdfResizeTimer = null;
  let catBubbleTimer = null;

  const viewsByName = {};
  pageViews.forEach(function (v) { viewsByName[v.getAttribute('data-view')] = v; });

  function escapeHtml(str) {
    return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function copyTextToClipboard(text, onDone) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(text).then(onDone).catch(function () { fallbackCopy(text, onDone); });
    } else {
      fallbackCopy(text, onDone);
    }
  }

  function fallbackCopy(text, onDone) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta);
    if (typeof onDone === 'function') onDone();
  }

  /* =======================================================================
     1. THEME (WARM VINYL RECORD STORE / MIDNIGHT LISTENING ROOM)
     ======================================================================= */
  function applyTheme(themeName, persist) {
    const isNight = themeName === 'night';
    if (isNight) document.documentElement.setAttribute('data-theme', 'night');
    else document.documentElement.removeAttribute('data-theme');
    if (themeToggleBtn) {
      themeToggleBtn.setAttribute('aria-pressed', String(isNight));
      themeToggleBtn.setAttribute('title', isNight ? 'Warm Vinyl Record Store (Sáng)' : 'Midnight Listening Room (Tối)');
    }
    if (persist) {
      try { window.localStorage.setItem(THEME_STORAGE_KEY, isNight ? 'night' : 'light'); } catch (e) {}
    }
  }

  if (themeToggleBtn) {
    applyTheme(document.documentElement.getAttribute('data-theme') === 'night' ? 'night' : 'light', false);
    themeToggleBtn.addEventListener('click', function () {
      const next = document.documentElement.getAttribute('data-theme') === 'night' ? 'light' : 'night';
      applyTheme(next, true);
      triggerCatHop();
    });
  }

  /* =======================================================================
     2. GLOBAL PLAY/PAUSE STATE + HERO SLIDE-LEFT REVEAL + 33⅓/45 RPM
     ======================================================================= */
  function setGlobalPlaying(playing) {
    isPlaying = Boolean(playing);
    document.body.classList.toggle('is-playing', isPlaying);

    if (turntableDeck) turntableDeck.setAttribute('data-playing', String(isPlaying));
    if (deckPlayBtn) deckPlayBtn.setAttribute('aria-pressed', String(isPlaying));
    if (deckPlayLabel) deckPlayLabel.textContent = isPlaying ? 'TẠM DỪNG' : 'PHÁT ALBUM';
    if (npWaveBtn) npWaveBtn.setAttribute('aria-pressed', String(isPlaying));
    if (npStatusLabel) npStatusLabel.textContent = isPlaying ? 'NOW SPINNING' : 'PAUSED';

    if (isPlaying && needleRipple && !prefersReducedMotion) {
      window.setTimeout(function () {
        if (!isPlaying || !needleRipple) return;
        needleRipple.classList.remove('is-firing');
        void needleRipple.offsetWidth;
        needleRipple.classList.add('is-firing');
      }, 320);
    }

    if (isPlaying && heroStage && heroStage.getAttribute('data-revealed') !== 'true') {
      heroStage.setAttribute('data-revealed', 'true');
      if (heroTocCol) heroTocCol.setAttribute('aria-hidden', 'false');
      tocItems.forEach(function (item) { item.setAttribute('tabindex', '0'); });
    }
  }

  // Hero 3D Mouse Parallax (Turntable + Studio Spotlight)
  if (!prefersReducedMotion && heroStage && turntableDeck) {
    window.addEventListener('pointermove', function (ev) {
      if (ev.pointerType === 'touch' || currentView !== 'ban-dia') return;
      const nx = (ev.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      const ny = (ev.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
      turntableDeck.style.setProperty('--deck-rx', (-ny * 3.5).toFixed(2) + 'deg');
      turntableDeck.style.setProperty('--deck-ry', (nx * 4.2).toFixed(2) + 'deg');
      if (studioSpotlight) {
        studioSpotlight.style.setProperty('--spot-x', (nx * 26).toFixed(1) + 'px');
        studioSpotlight.style.setProperty('--spot-y', (ny * 20).toFixed(1) + 'px');
      }
    }, { passive: true });
  }

  if (deckPlayBtn) {
    deckPlayBtn.addEventListener('click', function () {
      setGlobalPlaying(!isPlaying);
      triggerCatHop();
    });
  }

  rpmBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const val = btn.getAttribute('data-rpm-val') || '33';
      currentRpm = parseInt(val, 10) || 33;
      rpmBtns.forEach(function (b) { b.classList.toggle('is-active', b === btn); });
      if (turntableDeck) turntableDeck.setAttribute('data-rpm', val);
      if (rpmReadout) rpmReadout.textContent = val === '45' ? '45 RPM' : '33⅓ RPM';
    });
  });

  if (npWaveBtn) {
    npWaveBtn.addEventListener('click', function () {
      setGlobalPlaying(!isPlaying);
    });
  }

  setGlobalPlaying(false);

  /* =======================================================================
     3. SPA NAVIGATION & NOW PLAYING STATUS SYNC
     ======================================================================= */
  function setMobileMenu(isOpen) {
    if (!navToggle || !mainNav) return;
    navToggle.setAttribute('aria-expanded', String(isOpen));
    mainNav.classList.toggle('open', isOpen);
  }

  if (navToggle && mainNav) {
    navToggle.addEventListener('click', function () {
      setMobileMenu(navToggle.getAttribute('aria-expanded') !== 'true');
    });
    document.addEventListener('click', function (ev) {
      if (mainNav.classList.contains('open') && !mainNav.contains(ev.target) && !navToggle.contains(ev.target)) {
        setMobileMenu(false);
      }
    });
  }

  function updateNowPlayingLabel() {
    if (npTitle) {
      if (currentView === 'ban-dia') {
        npTitle.textContent = 'Bàn Đĩa · Chúc Records VNU1001';
      } else if (currentView === 'booklet') {
        npTitle.textContent = 'Booklet · Hồ sơ Nguyễn Thị Chúc (MSV 25031436)';
      } else if (currentView === 'tracklist') {
        const tr = TRACKS_META[activeTrackIdx];
        npTitle.textContent = 'Track 0' + (activeTrackIdx + 1) + ' · ' + (tr ? tr.shortTitle : '');
      } else {
        npTitle.textContent = 'Outro · Nhật ký Tổng kết & Bàn trộn Năng lực';
      }
    }
    if (npPrevLabel) npPrevLabel.textContent = currentView === 'tracklist' ? 'Track trước' : 'Phần trước';
    if (npNextLabel) npNextLabel.textContent = currentView === 'tracklist' ? 'Track tiếp' : 'Phần tiếp';
  }

  function switchView(targetName, updateHash) {
    if (!viewsByName[targetName]) return;
    if (isFullscreenTrack) toggleTrackFullscreen(false);
    setMobileMenu(false);
    hideCatSpeech();

    currentView = targetName;
    pageViews.forEach(function (v) { v.classList.toggle('is-active', v.getAttribute('data-view') === targetName); });
    navLinks.forEach(function (link) {
      const match = link.getAttribute('data-view-target') === targetName;
      link.classList.toggle('active', match);
      if (match) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
    npStageDots.forEach(function (dot) {
      dot.classList.toggle('is-active', dot.getAttribute('data-view-target') === targetName);
    });

    updateNowPlayingLabel();
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (updateHash) {
      try { window.history.replaceState(null, '', '#' + targetName); } catch (e) {}
    }
    syncCatVisibility();
  }

  viewTargets.forEach(function (el) {
    el.addEventListener('click', function (ev) {
      const target = el.getAttribute('data-view-target');
      if (!target || !viewsByName[target]) return;
      ev.preventDefault();
      switchView(target, true);
    });
  });

  if (npPrevBtn) {
    npPrevBtn.addEventListener('click', function () {
      if (currentView === 'tracklist') {
        const prevTrack = (activeTrackIdx - 1 + TRACKS_META.length) % TRACKS_META.length;
        selectTrack(prevTrack, true);
        return;
      }
      const idx = VIEW_ORDER.indexOf(currentView);
      const prev = VIEW_ORDER[(idx - 1 + VIEW_ORDER.length) % VIEW_ORDER.length];
      switchView(prev, true);
    });
  }
  if (npNextBtn) {
    npNextBtn.addEventListener('click', function () {
      if (currentView === 'tracklist') {
        const nextTrack = (activeTrackIdx + 1) % TRACKS_META.length;
        selectTrack(nextTrack, true);
        return;
      }
      const idx = VIEW_ORDER.indexOf(currentView);
      const next = VIEW_ORDER[(idx + 1) % VIEW_ORDER.length];
      switchView(next, true);
    });
  }

  /* =======================================================================
     4. BOOKLET: LINER NOTES 2 TAB CON + THẺ BÌA ĐĨA 3D XOAY 360°
     ======================================================================= */
  linerTabBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const target = btn.getAttribute('data-liner-tab');
      linerTabBtns.forEach(function (b) {
        const match = b === btn;
        b.classList.toggle('is-active', match);
        b.setAttribute('aria-selected', String(match));
      });
      linerPanels.forEach(function (p) {
        const match = p.getAttribute('data-liner-panel') === target;
        p.hidden = !match;
        p.classList.toggle('is-active', match);
      });
    });
  });

  if (avatarSleeve3d && sleeve3dFlipper) {
    const s3d = {
      rotX: 0, rotY: 0, velX: 0, velY: 0,
      isDragging: false, pointerId: null, lastX: 0, lastY: 0, movedDist: 0,
      animatingFlip: false, targetX: 0, targetY: 0, rafId: 0
    };

    function applySleeveTransform() {
      sleeve3dFlipper.style.transform =
        'rotateX(' + s3d.rotX.toFixed(2) + 'deg) rotateY(' + s3d.rotY.toFixed(2) + 'deg)';
      const normY = ((s3d.rotY % 360) + 360) % 360;
      avatarSleeve3d.setAttribute('aria-pressed', String(normY > 90 && normY < 270));
      if (sleeve3dGlare) {
        const angle = 115 + Math.sin((s3d.rotY * Math.PI) / 180) * 55 + Math.sin((s3d.rotX * Math.PI) / 180) * 25;
        const op = Math.min(0.85, 0.22 + (Math.abs(s3d.velX) + Math.abs(s3d.velY)) * 0.06 + (s3d.isDragging ? 0.24 : 0));
        sleeve3dGlare.style.setProperty('--s3d-glare-angle', angle.toFixed(1) + 'deg');
        sleeve3dGlare.style.setProperty('--s3d-glare-o', op.toFixed(2));
      }
    }

    function stepSleeveMotion() {
      if (s3d.isDragging) { s3d.rafId = 0; return; }
      if (s3d.animatingFlip) {
        const dx = s3d.targetX - s3d.rotX;
        const dy = s3d.targetY - s3d.rotY;
        s3d.rotX += dx * 0.16;
        s3d.rotY += dy * 0.16;
        applySleeveTransform();
        if (Math.abs(dx) < 0.2 && Math.abs(dy) < 0.2) {
          s3d.rotX = s3d.targetX; s3d.rotY = s3d.targetY; s3d.animatingFlip = false;
          applySleeveTransform(); s3d.rafId = 0; return;
        }
        s3d.rafId = window.requestAnimationFrame(stepSleeveMotion);
        return;
      }
      s3d.rotX += s3d.velX; s3d.rotY += s3d.velY;
      s3d.velX *= 0.92; s3d.velY *= 0.92;
      applySleeveTransform();
      if (Math.abs(s3d.velX) > 0.08 || Math.abs(s3d.velY) > 0.08) {
        s3d.rafId = window.requestAnimationFrame(stepSleeveMotion);
      } else { s3d.rafId = 0; }
    }

    function startSleeveRaf() { if (!s3d.rafId) s3d.rafId = window.requestAnimationFrame(stepSleeveMotion); }

    function flipSleeve180() {
      const normY = ((s3d.rotY % 360) + 360) % 360;
      const isBack = normY > 90 && normY < 270;
      const nearestFull = Math.round(s3d.rotY / 360) * 360;
      s3d.targetX = 0; s3d.targetY = isBack ? nearestFull : nearestFull + 180;
      s3d.velX = 0; s3d.velY = 0;
      if (prefersReducedMotion) { s3d.rotX = 0; s3d.rotY = s3d.targetY; applySleeveTransform(); }
      else { s3d.animatingFlip = true; startSleeveRaf(); }
    }

    avatarSleeve3d.addEventListener('mouseenter', function () { isInteractingWithSleeve3d = true; syncCatVisibility(); });
    avatarSleeve3d.addEventListener('mouseleave', function () { if (!s3d.isDragging) { isInteractingWithSleeve3d = false; syncCatVisibility(); } });
    avatarSleeve3d.addEventListener('pointerdown', function (ev) {
      if (ev.button !== undefined && ev.button !== 0) return;
      isInteractingWithSleeve3d = true; syncCatVisibility();
      s3d.isDragging = true; s3d.animatingFlip = false; s3d.velX = 0; s3d.velY = 0;
      s3d.pointerId = ev.pointerId; s3d.lastX = ev.clientX; s3d.lastY = ev.clientY; s3d.movedDist = 0;
      avatarSleeve3d.classList.add('is-dragging');
      if (avatarSleeve3d.setPointerCapture) { try { avatarSleeve3d.setPointerCapture(ev.pointerId); } catch (e) {} }
    });
    avatarSleeve3d.addEventListener('pointermove', function (ev) {
      if (!s3d.isDragging || ev.pointerId !== s3d.pointerId) return;
      const dx = ev.clientX - s3d.lastX; const dy = ev.clientY - s3d.lastY;
      s3d.lastX = ev.clientX; s3d.lastY = ev.clientY; s3d.movedDist += Math.hypot(dx, dy);
      const dRotY = dx * 0.56; const dRotX = -dy * 0.48;
      s3d.rotY += dRotY; s3d.rotX += dRotX; s3d.velY = dRotY * 0.72; s3d.velX = dRotX * 0.72;
      applySleeveTransform();
    });
    function endSleeveDrag(ev) {
      if (!s3d.isDragging) return;
      if (ev && s3d.pointerId !== null && ev.pointerId !== s3d.pointerId) return;
      s3d.isDragging = false; avatarSleeve3d.classList.remove('is-dragging');
      isInteractingWithSleeve3d = false; syncCatVisibility();
      if (avatarSleeve3d.releasePointerCapture && s3d.pointerId !== null) { try { avatarSleeve3d.releasePointerCapture(s3d.pointerId); } catch (e) {} }
      s3d.pointerId = null;
      if (s3d.movedDist < 6) flipSleeve180();
      else if (!prefersReducedMotion) startSleeveRaf();
    }
    avatarSleeve3d.addEventListener('pointerup', endSleeveDrag);
    avatarSleeve3d.addEventListener('pointercancel', endSleeveDrag);
    avatarSleeve3d.addEventListener('keydown', function (ev) {
      if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); flipSleeve180(); }
    });
    if (sleeveQuickFlipBtn) sleeveQuickFlipBtn.addEventListener('click', flipSleeve180);
  }

  /* =======================================================================
     5. DỮ LIỆU 06 TRACK + 6 MINI-LAB TƯƠNG TÁC + PDF.JS VIEWER
     ======================================================================= */
  const TRACKS_META = [
    { num: '01', section: 'MỤC 1.4', file: 'BAI1.pdf', size: '2.92 MB', path: 'assets/assignments/BAI1/BAI1.pdf', shortTitle: 'Thao tác tệp tin & thư mục', title: 'THAO TÁC CƠ BẢN VỚI TỆP TIN VÀ THƯ MỤC', summary: 'Thực hành 12 bước Windows File Explorer: tạo thư mục, đổi tên, Copy/Cut, xóa tạm, xóa vĩnh viễn và khôi phục từ Recycle Bin.' },
    { num: '02', section: 'MỤC 2.4', file: 'BAI2.pdf', size: '104.7 KB', path: 'assets/assignments/BAI2/BAI2.pdf', shortTitle: 'Tìm kiếm & đánh giá học thuật', title: 'TÌM KIẾM VÀ ĐÁNH GIÁ THÔNG TIN HỌC THUẬT', summary: 'Tìm kiếm bằng toán tử nâng cao trên Google Scholar/ACM/ASEE, chấm điểm 11 nguồn Zettelkasten (7.5–9.5/10) và trích dẫn chuẩn Harvard.' },
    { num: '03', section: 'MỤC 3.4', file: 'BAI3.pdf', size: '364.2 KB', path: 'assets/assignments/BAI3/BAI3.pdf', shortTitle: 'Viết Prompt hiệu quả', title: 'VIẾT PROMPT HIỆU QUẢ CHO CÁC TÁC VỤ HỌC TẬP', summary: 'Thực nghiệm 3 tác vụ học tập qua 3 cấp độ Prompt (Cơ bản -> Cải tiến -> Nâng cao) và đúc kết 5 nguyên tắc viết Prompt cốt lõi.' },
    { num: '04', section: 'MỤC 4.4', file: 'BAI4.pdf', size: '455.2 KB', path: 'assets/assignments/BAI4/BAI4.pdf', shortTitle: 'Hợp tác trực tuyến dự án nhóm', title: 'SỬ DỤNG CÔNG CỤ HỢP TÁC TRỰC TUYẾN CHO DỰ ÁN NHÓM', summary: 'Phối hợp đồng bộ Google Docs, Google Meet và cây thư mục 4 cấp trên Google Drive cho dự án Trello của Nhóm 26.' },
    { num: '05', section: 'MỤC 5.4', file: 'BAI5.pdf', size: '13.34 MB', path: 'assets/assignments/BAI5/BAI5.pdf', shortTitle: 'AI tạo sinh sáng tạo nội dung', title: 'SỬ DỤNG AI TẠO SINH ĐỂ HỖ TRỢ SÁNG TẠO NỘI DUNG', summary: 'Kết hợp ChatGPT, Google Gemini và Canva AI với 60% biên tập cá nhân để hoàn thiện bộ 10 slide kỹ năng mềm cho sinh viên KHXH&NV.' },
    { num: '06', section: 'MỤC 6.4', file: 'BAI6.pdf', size: '287.9 KB', path: 'assets/assignments/BAI6/BAI6.pdf', shortTitle: 'Sử dụng AI có trách nhiệm', title: 'SỬ DỤNG AI CÓ TRÁCH NHIỆM TRONG HỌC TẬP VÀ NGHIÊN CỨU', summary: 'Nghiên cứu chính sách AI ĐHQGHN & Thông tư 49/2026/TT-BGDĐT, ghi nhật ký 3 Prompt minh bạch và xây dựng bộ 6 nguyên tắc đạo đức AI.' }
  ];

  const ZETTEL_SOURCES = [
    { id: 1, title: 'How to Take Smart Notes', type: 'Sách chuyên khảo', author: 'Sönke Ahrens (TS Giáo dục học)', venue: 'Tự xuất bản, ISBN', year: '2022', score: 9.0, tier: 'high', harvard: 'Ahrens, S. (2022) How to Take Smart Notes: One Simple Technique to Boost Writing, Learning and Thinking. 2nd edn. Hamburg: Independently published.' },
    { id: 2, title: 'Enhancing research practices: digital technologies in the social sciences and practical tools for doctoral students', type: 'Bài báo khoa học', author: 'M.W. Romaniuk và cs. (ĐH APS, Ba Lan)', venue: 'Tạp chí IJET (có bình duyệt, DOI)', year: '2025', score: 9.5, tier: 'high', harvard: "Romaniuk, M.W., Mika, P., Apanasewicz, J. and Duda-Maciejewska, E. (2025) 'Enhancing research practices: digital technologies in the social sciences and practical tools for doctoral students', International Journal of Electronics and Telecommunications, 71(1), pp. 181–188. Available at: https://doi.org/10.24425/tjet.2025.153560 (Accessed: 23 October 2026)." },
    { id: 3, title: 'Tips for Creating a Functional Personal Knowledge Management System in Academia', type: 'Bài báo khoa học', author: 'Rebecca M. Reck (GS ĐH Illinois, Mỹ)', venue: 'Kỷ yếu hội thảo ASEE 2023 (ORCID)', year: '6/2023', score: 8.5, tier: 'good', harvard: "Reck, R.M. (2023) 'Tips for Creating a Functional Personal Knowledge Management System in Academia', in 2023 ASEE Annual Conference & Exposition. Baltimore, Maryland: ASEE Conferences. Available at: https://peer.asee.org/tips-for-creating-a-functional-personal-knowledge-management-system-in-academia (Accessed: 23 October 2026)." },
    { id: 4, title: 'The rating Brain of Bureaucrats and Luhrmann\'s Zettelkasten: two versions of the "Machine Man" in the age of digitalization', type: 'Bài báo khoa học', author: 'S. Korolev, I. Lyalina (NCV KHXH&NV)', venue: 'SHS Web of Conferences (DOI)', year: '5/2021', score: 8.5, tier: 'good', harvard: "Korolev, S. and Lyalina, I. (2021) 'The rating Brain of Bureaucrats and Luhrmann's Zettelkasten: two versions of the \"Machine Man\" in the age of digitalization', in SHS Web of Conferences, 106, p. 04008. Available at: https://doi.org/10.1051/shsconf/202110604008 (Accessed: 23 October 2026)." },
    { id: 5, title: 'What is zettelkasten and how to write "papers" using zettelkasten?', type: 'Bài báo khoa học', author: 'Arindam Basu (ĐH Canterbury, New Zealand)', venue: 'Qeios (Bình duyệt mở, DOI)', year: '6/2020', score: 8.0, tier: 'good', harvard: "Basu, A. (2020) 'What is zettelkasten and how to write \"papers\" using zettelkasten?', Qeios, Article, 14 June. Available at: https://doi.org/10.32388/CQ6A0I (Accessed: 23 October 2026)." },
    { id: 6, title: 'Digital Zettelkasten: Principles, Methods, & Examples', type: 'Sách hướng dẫn kỹ thuật', author: 'David Kadavy', venue: 'Kadavy, Inc.', year: '2021', score: 7.5, tier: 'fair', harvard: 'Kadavy, D. (2021) Digital Zettelkasten: Principles, Methods, & Examples. s.l.: Kadavy, Inc.' },
    { id: 7, title: 'Employing the Zettelkasten Note-taking Method to Foster Socio-Technical Thinking in Engineering Educational Spaces', type: 'Bài báo khoa học', author: 'C. LaSalle và cs. (ĐH Illinois & Duquesne, Mỹ)', venue: 'Kỷ yếu ASEE 2026', year: '6/2026', score: 9.0, tier: 'high', harvard: "LaSalle, C., Lawson-Bulten, E., Witmer, A.-P. and Reed, B. (2026) 'Employing the Zettelkasten Note-taking Method to Foster Socio-Technical Thinking in Engineering Educational Spaces', in 2026 ASEE Annual Conference & Exposition. Charlotte, North Carolina: ASEE Conferences. Available at: https://peer.asee.org/employing-the-zettelkasten-note-taking-method-to-foster-socio-technical-thinking-in-engineering-educational-spaces (Accessed: 23 October 2026)." },
    { id: 8, title: 'Own the Context, Rent the Model: Design Principles for a Local, Auditable Research Assistant', type: 'Preprint / Nghiên cứu', author: 'F.S. Neuberger (Viện DJI, Đức)', venue: 'SSRN Electronic Journal (PlumX)', year: '8/2026', score: 8.5, tier: 'good', harvard: "Neuberger, F.S. (2026b) 'Own the Context, Rent the Model: Design Principles for a Local, Auditable Research Assistant for Literature Synthesis and Statistical Analysis', SSRN Electronic Journal, 5 August. Available at: https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7171998 (Accessed: 23 October 2026)." },
    { id: 9, title: 'Permanently Under Construction: Hypertextual Friction in an AI-Augmented Zettelkasten', type: 'Bài báo khoa học', author: 'David E. Millard (ĐH Southampton, Anh)', venue: "ACM HT '26 (DOI)", year: '9/2026', score: 9.5, tier: 'high', harvard: "Millard, D.E. (2026) 'Permanently Under Construction: Hypertextual Friction in an AI-Augmented Zettelkasten', in HT '26: Proceedings of the 37th ACM Conference on Hypertext and Social Media, pp. 383–393. Available at: https://doi.org/10.1145/3800935.3830837 (Accessed: 23 October 2026)." },
    { id: 10, title: 'The AI Zettelkasten: An Intermediate Memory for the Literature of a Sociological Subfield', type: 'Báo cáo nghiên cứu', author: 'Franz Neuberger (Viện DJI, Đức)', venue: 'Working Paper DJI / ResearchGate', year: '8/2026', score: 8.0, tier: 'good', harvard: 'Neuberger, F. (2026a) The AI Zettelkasten: An Intermediate Memory for the Literature of a Sociological Subfield (A Field Report and How-To). Working Paper. Munich: German Youth Institute (DJI). Available at: https://www.researchgate.net/publication/411356580 (Accessed: 23 October 2026).' },
    { id: 11, title: 'A personal knowledge system for responsible learning with artificial intelligence in tourism and hospitality education', type: 'Bài báo khoa học', author: 'C. Whiting, H. Zhu (ĐH York St John, Anh)', venue: 'J. of Teaching in Travel & Tourism (T&F, DOI)', year: '5/2026', score: 9.5, tier: 'high', harvard: "Whiting, C. and Zhu, H. (2026) 'A personal knowledge system for responsible learning with artificial intelligence in tourism and hospitality education', Journal of Teaching in Travel & Tourism, pp. 1–9. Available at: https://doi.org/10.1080/15313220.2026.2675273 (Accessed: 23 October 2026)." }
  ];

  const PROMPT_TASKS = [
    {
      label: '1. Tóm tắt The AI Zettelkasten',
      context: 'Bài báo dài 18.622 token của Franz Neuberger (2026) về quản trị tri thức cá nhân kết hợp AI.',
      levels: [
        { name: 'Cơ bản', badge: 'Vòng 1 · Câu lệnh mở', prompt: 'Tóm tắt bài báo "The AI Zettelkasten" của Franz Neuberger.', techniques: ['Chưa gán vai trò', 'Chưa giới hạn độ dài', 'Chưa định dạng đầu ra'], eval: 'Đầu ra dài khoảng 950 từ chia thành 7 mục nhỏ. AI nêu được 5 nguyên tắc cốt lõi và số liệu cơ bản (530 bản tóm tắt, 498 PDF, 5.497 wiki-links) nhưng diễn giải còn lan man, khó quét nhanh trọng tâm nghiên cứu.' },
        { name: 'Cải tiến', badge: 'Vòng 2 · Phân cấu trúc', prompt: 'Hãy tóm tắt bài báo "The AI Zettelkasten" của Franz Neuberger và chia thành 3 phần rõ ràng: mục tiêu nghiên cứu, quy trình thực hiện và hạn chế.', techniques: ['Chỉ định 3 phần rõ ràng', 'Thu hẹp nội dung trọng tâm'], eval: 'Độ dài rút xuống khoảng 650 từ, bám sát 3 mục yêu cầu và làm rõ mô hình bộ nhớ trung gian với 5 bước trên Obsidian + Claude Code. Tuy nhiên văn bản vẫn thiên về liệt kê và chưa trích xuất các chỉ số kinh tế token.' },
        { name: 'Nâng cao', badge: 'Vòng 3 · Role + CoT + Bảng <350 từ', prompt: 'Đóng vai là một trợ lý nghiên cứu khoa học cấp cao chuyên về Quản trị Tri thức Cá nhân (PKM)... Bước 1: Xác định vấn đề cốt lõi... Bước 2: Tóm lược "The Workflow" nhấn mạnh tương tác Người – AI... Bước 3: Kết luận khả thi (Token Economics) & hạn chế... Trình bày dạng bảng 2 cột (Tiêu chí | Nội dung chính), văn phong học thuật, tối đa 350 từ.', techniques: ['Role Prompting', 'Chain-of-Thought (3 bước)', 'Output Constraints (<350 từ, bảng 2 cột)'], eval: 'Tối ưu nhất (~290 từ, bảng 2 cột cô đọng). AI trích xuất chính xác chỉ số Token Economics (nén từ 18.622 xuống 2.164 token — gấp 9,1 lần; chi phí 0,20–1,60 USD/bài) và kết quả kiểm toán lỗi (tỷ lệ bịa đặt giảm từ 6,8% xuống 2,4%, vẫn còn 10,4% nhận định sai).' }
      ]
    },
    {
      label: '2. Giải thích khái niệm LLM',
      context: 'Giải thích Mô hình ngôn ngữ lớn (Large Language Model) trực quan cho sinh viên Quản lý thông tin.',
      levels: [
        { name: 'Cơ bản', badge: 'Vòng 1 · Hỏi định nghĩa thuần', prompt: 'Giải thích Mô hình ngôn ngữ lớn (LLM) là gì.', techniques: ['Câu hỏi khái quát', 'Chưa định vị người đọc'], eval: 'Đầu ra dài khoảng 150 từ, liệt kê đúng các đại diện như ChatGPT, Gemini, Claude và nhắc tới hiện tượng ảo giác (hallucination), nhưng cách diễn đạt còn khô khan, thiên về định nghĩa kỹ thuật chung.' },
        { name: 'Cải tiến', badge: 'Vòng 2 · Xác định đối tượng', prompt: 'Hãy giải thích khái niệm Mô hình ngôn ngữ lớn (LLM) cho một sinh viên đại học không học chuyên ngành IT. Hãy sử dụng từ ngữ đơn giản và đưa ra một ví dụ minh họa về cách nó hoạt động.', techniques: ['Audience Framing (sinh viên không chuyên IT)', 'Yêu cầu ví dụ minh họa'], eval: 'Bố cục 3 phần dễ tiếp cận hơn, song ví dụ về chủ đề "chuyển đổi số" mới dừng ở bề mặt hỏi – đáp giao tiếp, chưa giúp người đọc hiểu bản chất dự đoán từ tiếp theo bên trong mô hình.' },
        { name: 'Nâng cao', badge: 'Vòng 3 · Role + Few-shot + Ẩn dụ', prompt: 'Đóng vai giáo sư môn "Nhập môn Trí tuệ nhân tạo"... giải thích LLM cho sinh viên Quản lý thông tin bằng phép ẩn dụ tương đồng... Ví dụ mẫu: Điện toán đám mây như thuê kho chứa đồ... Cấu trúc: phép ẩn dụ chính + cơ chế dự đoán từ theo xác suất thống kê + 2 ứng dụng thực tế ngành Quản lý thông tin.', techniques: ['Role Prompting', 'Few-shot & Analogy', 'Gắn 2 nghiệp vụ Quản lý thông tin'], eval: 'Trực quan và sâu sắc: ví LLM như "người đọc hàng triệu cuốn sách để đoán chữ", minh họa xác suất thống kê qua câu "Hôm nay trời rất..." ("đẹp"/"nóng" so với "quyển sách") và liên hệ trực tiếp 2 ứng dụng ngành Quản lý thông tin (phân loại/lập chỉ mục & tìm kiếm bằng ngôn ngữ tự nhiên).' }
      ]
    },
    {
      label: '3. Đề ôn tập CNXHKH',
      context: 'Tạo đề ôn tập chương "Sứ mệnh lịch sử của giai cấp công nhân" môn Chủ nghĩa xã hội khoa học.',
      levels: [
        { name: 'Cơ bản', badge: 'Vòng 1 · Yêu cầu chung', prompt: 'Tạo danh sách 5 câu hỏi trắc nghiệm môn Chủ nghĩa xã hội khoa học.', techniques: ['Không khoanh vùng chương', 'Không yêu cầu đáp án/giải thích'], eval: 'Câu hỏi trải dàn toàn môn ở mức độ nhận biết đơn giản, không có đáp án chuẩn kèm giải thích nên ít giá trị tự ôn luyện chuyên sâu.' },
        { name: 'Cải tiến', badge: 'Vòng 2 · Khoanh vùng chương', prompt: 'Hãy tạo 5 câu hỏi trắc nghiệm môn Chủ nghĩa xã hội khoa học, tập trung chương "Sứ mệnh lịch sử của giai cấp công nhân". Cung cấp 4 đáp án và chỉ rõ đáp án đúng.', techniques: ['Giới hạn đúng chương', 'Yêu cầu 4 đáp án & đáp án đúng'], eval: 'Bám sát trọng tâm chương và có đáp án giải thích, nhưng các phương án nhiễu còn lộ liễu, người học dễ loại trừ bằng cảm tính thay vì hiểu bản chất lý luận.' },
        { name: 'Nâng cao', badge: 'Vòng 3 · Role + CoT + Tách đề/đáp án', prompt: 'Đóng vai giảng viên đại học kỳ cựu môn Lý luận chính trị... Bước 1: 3 câu trắc nghiệm mức "Thông hiểu" với 3 phương án nhiễu độ lừa cao... Bước 2: 1 câu tự luận mở mức "Vận dụng cao" về giai cấp công nhân Việt Nam hiện nay... Bước 3: Định dạng 2 phần tách biệt ĐỀ BÀI và ĐÁP ÁN (giải thích đúng & phân tích lỗi sai 3 phương án còn lại).', techniques: ['Role Prompting', 'Chain-of-Thought', 'Phân mức Bloom (Thông hiểu & Vận dụng cao)'], eval: 'Đạt chuẩn đề thi đại học: phương án nhiễu sắc bén giúp kiểm tra đúng độ hiểu sâu, câu tự luận gắn thực tiễn giai cấp công nhân Việt Nam hiện nay và phần ĐÁP ÁN tách riêng giải thích rõ cả phương án đúng lẫn lỗi sai của 3 phương án còn lại.' }
      ]
    }
  ];

  const BAI5_EDITS = [
    { title: '1. Trang bìa & Chuẩn hóa font tiếng Việt', share: '20% đóng góp cá nhân', before: 'Canva AI tạo trang bìa nhồi nhét nhiều đoạn chữ thừa, dùng font quốc tế bị lỗi dấu tiếng Việt và bảng màu lạnh chưa đồng nhất.', after: 'Em rút gọn toàn bộ chữ thừa trên trang bìa để làm nổi bật tiêu đề "Phát triển kĩ năng mềm cho sinh viên KHXH&NV", đổi sang bộ font hỗ trợ đầy đủ tiếng Việt và phân cấp rõ tiêu đề – nội dung.' },
    { title: '2. Biên tập nội dung gắn thực tế KHXH&NV', share: '20% đóng góp cá nhân', before: 'Dàn ý ban đầu từ ChatGPT còn thiên về lý thuyết chung, nhiều câu chữ rập khuôn và thiếu ví dụ sát với sinh viên khối ngành Khoa học Xã hội và Nhân văn.', after: 'Em lược bỏ câu chữ chung chung, viết lại ngắn gọn theo đúng thế mạnh Ngôn ngữ – Thấu cảm – Văn hóa – Tư duy, bổ sung công cụ thực tế (Trello, Google Workspace, Notion) và lộ trình hành động 4 bước.' },
    { title: '3. Tích hợp ảnh Gemini & Cân đối bố cục', share: '20% đóng góp cá nhân', before: 'Đồ họa tự chèn của Canva AI bị lệch tông, một số ảnh Gemini vẫn còn viền nền sáng cần hòa trộn lại lên nền giấy kem ấm.', after: 'Em xóa toàn bộ hình mặc định lạc tông của Canva AI, thay bằng bộ hình minh họa vector đồng bộ tạo từ Google Gemini, xử lý nền và căn chỉnh khoảng trắng – tỷ lệ chữ/hình thoáng mắt trên cả 10 slide.' }
  ];

  const BAI6_PRINCIPLES = [
    { num: '01', title: 'Tư duy độc lập', ref: 'Liên hệ Mục 3.3 · Chống lệ thuộc', desc: 'Em luôn tự phác thảo luận điểm, dàn ý và góc nhìn cá nhân trước khi đặt câu hỏi cho AI; chỉ dùng AI như công cụ phản biện để tránh thui chột kỹ năng đọc hiểu và viết độc lập.' },
    { num: '02', title: 'Kiểm chứng thông tin', ref: 'Liên hệ Mục 3.2 · Tránh ảo giác', desc: 'Mọi số liệu, văn bản pháp quy hay nguồn tài liệu AI gợi ý đều được em đối chiếu trực tiếp với cơ sở dữ liệu học thuật uy tín và cổng thông tin chính thống để loại bỏ ảo giác trích dẫn.' },
    { num: '03', title: 'Minh bạch và trích dẫn', ref: 'Liên hệ Mục 3.1 · Thông tư 49/2026', desc: 'Ghi nhật ký câu lệnh Prompt, khai báo rõ công cụ AI và mục đích sử dụng trong tuyên bố minh bạch để giữ vững ranh giới giữa hỗ trợ học tập hợp lý và gian lận học thuật.' },
    { num: '04', title: 'Bảo mật dữ liệu', ref: 'Liên hệ Phần 1 · Chính sách ĐHQGHN', desc: 'Tuyệt đối không tải lên hay nhập thông tin cá nhân nhạy cảm, dữ liệu nghiên cứu chưa công bố hoặc tài liệu nội bộ lên các công cụ AI công cộng.' },
    { num: '05', title: 'Tôn trọng bản quyền', ref: 'Liên hệ Mục 3.2 · Sở hữu trí tuệ', desc: 'Không sao chép nguyên văn đầu ra của AI để nộp bài; luôn diễn giải lại bằng lập luận của bản thân, tôn trọng quyền tác giả và dẫn nguồn tài liệu sơ cấp chuẩn mực.' },
    { num: '06', title: 'Chịu trách nhiệm cuối cùng', ref: 'Cam kết cá nhân · Liêm chính', desc: 'AI không thể đứng tên tác giả hay gánh trách nhiệm học thuật. Em là người kiểm duyệt cuối cùng và chịu trách nhiệm toàn diện về tính xác thực, đạo đức của mọi sản phẩm nộp.' }
  ];

  const ASSIGNMENTS_DATA = [
    /* TRACK 01 */
    {
      overviewHtml:
        '<div class="m-overview-grid">' +
          '<div class="m-card"><span class="m-card-eyebrow">MỤC TIÊU BÀI TẬP</span><h4>LÀM CHỦ QUẢN LÝ TỆP TIN &amp; THƯ MỤC</h4><p>Rèn luyện thành thạo 12 thao tác nền tảng trên <strong>Windows 11 File Explorer</strong>: khởi tạo thư mục ngoài ổ đĩa hệ thống, tạo – đổi tên tệp chuẩn hóa, phân biệt bản chất giữa <em>Copy</em> và <em>Cut</em>, xử lý xóa tạm thời, xóa vĩnh viễn và khôi phục dữ liệu từ Thùng rác (Recycle Bin).</p></div>' +
          '<div class="m-card"><span class="m-card-eyebrow">BỐI CẢNH &amp; CHỦ ĐỀ THỰC HIỆN</span><h4>THỰC HÀNH TRỰC TIẾP TRÊN Ổ ĐĨA D:</h4><p>Em thực hành xây dựng cấu trúc <code>D:\\ThucHanh_NguyenThiChuc\\TaiLieu</code>, thao tác tuần tự trên hai tệp văn bản <code>GhiChuQuanTrong.txt</code> và <code>DiChuyen.txt</code>, đồng thời ghi lại đầy đủ ảnh chụp minh chứng từng bước cho học phần <strong>VNU1001 K70 13</strong>.</p></div>' +
        '</div>' +
        '<div class="m-reflection-box"><h4 class="inline-icon-wrap">' + SVG_SPARKLE + '<span>BÀI HỌC RÚT RA &amp; TỰ PHẢN TƯ CÁ NHÂN</span></h4><p>Qua bài thực hành đầu tiên, em nhận ra việc tổ chức tệp tin ngoài ổ đĩa hệ thống (ổ D:) và đặt tên không dấu liền mạch (<code>ThucHanh_NguyenThiChuc</code>) không chỉ giúp tìm kiếm nhanh mà còn bảo vệ dữ liệu học tập an toàn khi máy tính gặp sự cố hệ điều hành. Đặc biệt, thao tác thử nghiệm <code>Delete</code> so với <code>Shift + Delete</code> giúp em hình thành thói quen kiểm tra kỹ trước khi xóa vĩnh viễn tài liệu quan trọng.</p><div class="m-tags-row"><span class="m-chip">Windows 11 File Explorer</span><span class="m-chip">Quy tắc đặt tên tệp</span><span class="m-chip">Copy vs Cut</span><span class="m-chip">Delete vs Shift+Delete</span></div></div>',
      detailsHtml:
        '<div class="m-section-block"><h4><span class="step-num">1</span> 12 BƯỚC THỰC HÀNH CHUẨN TRÊN WINDOWS 11 FILE EXPLORER</h4><ol class="m-step-grid">' +
          '<li class="m-step-item"><span class="m-step-num">01</span><span>Mở <strong>File Explorer</strong> bằng tổ hợp phím <code>Windows + E</code> hoặc biểu tượng thư mục trên thanh tác vụ.</span></li>' +
          '<li class="m-step-item"><span class="m-step-num">02</span><span>Vào <code>This PC</code> &rarr; chọn ổ đĩa dữ liệu không phải ổ hệ thống (<code>New Volume (D:)</code>).</span></li>' +
          '<li class="m-step-item"><span class="m-step-num">03</span><span>Tạo thư mục mới (<code>New &rarr; Folder</code>) đặt tên <code>ThucHanh_NguyenThiChuc</code>.</span></li>' +
          '<li class="m-step-item"><span class="m-step-num">04</span><span>Nhấp đúp mở vào bên trong <code>D:\\ThucHanh_NguyenThiChuc</code>.</span></li>' +
          '<li class="m-step-item"><span class="m-step-num">05</span><span>Tạo tệp văn bản mới (<code>New &rarr; Text Document</code>) đặt tên <code>GhiChu.txt</code>.</span></li>' +
          '<li class="m-step-item"><span class="m-step-num">06</span><span>Đổi tên (<code>F2</code> / Rename) tệp <code>GhiChu.txt</code> thành <code>GhiChuQuanTrong.txt</code>.</span></li>' +
          '<li class="m-step-item"><span class="m-step-num">07</span><span>Tạo thư mục con <code>TaiLieu</code> ngay bên trong <code>ThucHanh_NguyenThiChuc</code>.</span></li>' +
          '<li class="m-step-item"><span class="m-step-num">08</span><span><strong>Copy</strong> (<code>Ctrl+C</code>) và <strong>Paste</strong> (<code>Ctrl+V</code>) <code>GhiChuQuanTrong.txt</code> vào <code>TaiLieu</code> (giữ nguyên bản gốc).</span></li>' +
          '<li class="m-step-item"><span class="m-step-num">09</span><span>Tạo tệp <code>DiChuyen.txt</code> ở thư mục gốc, dùng <strong>Cut</strong> (<code>Ctrl+X</code>) &amp; <strong>Paste</strong> chuyển hẳn vào <code>TaiLieu</code>.</span></li>' +
          '<li class="m-step-item"><span class="m-step-num">10</span><span>Xóa thường (<code>Delete</code>) tệp <code>GhiChuQuanTrong.txt</code> trong <code>TaiLieu</code> &rarr; tệp chuyển vào <strong>Recycle Bin</strong>.</span></li>' +
          '<li class="m-step-item"><span class="m-step-num">11</span><span>Xóa vĩnh viễn (<code>Shift + Delete</code>) <code>DiChuyen.txt</code> &rarr; xác nhận cảnh báo, xóa hẳn không qua Thùng rác.</span></li>' +
          '<li class="m-step-item"><span class="m-step-num">12</span><span>Mở <strong>Recycle Bin</strong>, nhấp chuột phải vào <code>GhiChuQuanTrong.txt</code> chọn <strong>Restore</strong> &rarr; tệp trở về đúng <code>TaiLieu</code>.</span></li>' +
        '</ol></div>' +
        '<div class="m-section-block"><h4><span class="step-num">2</span> PHÂN BIỆT 2 CẶP THAO TÁC CỐT LÕI</h4><div class="m-table-wrap"><table class="m-table"><thead><tr><th>Cặp thao tác</th><th>Phím tắt</th><th>Tác động thực tế</th><th>Ứng dụng quản lý học liệu</th></tr></thead><tbody>' +
          '<tr><td><strong>Copy vs Cut</strong></td><td><code>Ctrl+C</code> / <code>Ctrl+X</code></td><td>Copy nhân bản tệp ở cả 2 nơi; Cut chuyển hẳn tệp sang thư mục đích và xóa ở nguồn.</td><td>Dùng Copy khi sao lưu dự phòng; dùng Cut khi sắp xếp lại tài liệu môn học.</td></tr>' +
          '<tr><td><strong>Delete vs Shift + Delete</strong></td><td><code>Del</code> / <code>Shift+Del</code></td><td>Delete đưa tệp vào Recycle Bin (có thể Restore); Shift+Delete xóa vĩnh viễn ngay lập tức.</td><td>Ưu tiên xóa thường để an toàn; chỉ dùng Shift+Delete cho tệp rác dung lượng lớn đã kiểm tra kỹ.</td></tr>' +
        '</tbody></table></div></div>',
      labHtml:
        '<div class="minilab-shell"><div class="minilab-header"><div><span class="minilab-badge">PHÒNG THU THỬ · TRACK 01</span><h4 class="minilab-title">MÔ PHỎNG WINDOWS 11 FILE EXPLORER</h4><p class="minilab-sub">Bấm các nút thao tác bên dưới để kiểm chứng trực tiếp sự khác biệt giữa Copy, Cut, Xóa thường, Shift + Delete và Restore.</p></div><button type="button" class="win-act-btn inline-icon-wrap" data-w1-act="reset">' + SVG_RESET + '<span>Làm lại từ đầu</span></button></div>' +
        '<p class="minilab-guide-tip"><strong>Gợi ý:</strong> Hãy bấm <strong>&ldquo;Copy vào TaiLieu&rdquo;</strong> hoặc <strong>&ldquo;Cut DiChuyen.txt&rdquo;</strong> trước để kích hoạt các nút Xóa / Khôi phục.</p>' +
        '<div class="win-window"><div class="win-titlebar"><span class="inline-icon-wrap">' + SVG_FOLDER + '<span>File Explorer &mdash; D:\\ThucHanh_NguyenThiChuc</span></span><span class="win-dots"><i></i><i></i><i></i></span></div>' +
        '<div class="win-addressbar">This PC &rsaquo; New Volume (D:) &rsaquo; ThucHanh_NguyenThiChuc &rsaquo; TaiLieu</div>' +
        '<div class="win-toolbar"><button type="button" class="win-act-btn inline-icon-wrap" data-w1-act="copy">' + SVG_COPY + '<span>Copy vào TaiLieu</span></button><button type="button" class="win-act-btn inline-icon-wrap" data-w1-act="cut">' + SVG_CUT + '<span>Cut DiChuyen.txt</span></button><button type="button" class="win-act-btn inline-icon-wrap" data-w1-act="del">' + SVG_TRASH + '<span>Xóa vào Thùng rác</span></button><button type="button" class="win-act-btn inline-icon-wrap" data-w1-act="shiftdel">' + SVG_WARN + '<span>Shift + Delete</span></button><button type="button" class="win-act-btn inline-icon-wrap" data-w1-act="restore">' + SVG_RESTORE + '<span>Khôi phục (Restore)</span></button></div>' +
        '<div class="win-panes"><div class="win-pane"><div class="win-pane-head">D:\\ThucHanh_NguyenThiChuc</div><div data-w1-pane="root"></div></div><div class="win-pane"><div class="win-pane-head">...\\TaiLieu (Thư mục con)</div><div data-w1-pane="tailieu"></div></div><div class="win-pane"><div class="win-pane-head">Recycle Bin (Thùng rác)</div><div data-w1-pane="recycle"></div></div></div>' +
        '<div class="win-log-bar" data-w1-log>Trạng thái ban đầu: Em đã tạo sẵn GhiChuQuanTrong.txt, DiChuyen.txt và thư mục con TaiLieu. Hãy bấm thử từng thao tác!</div></div></div>',
      bindLab: function (container) {
        const state = { root: ['GhiChuQuanTrong.txt', 'DiChuyen.txt'], tailieu: [], recycle: [], log: 'Trạng thái ban đầu: Em đã tạo sẵn GhiChuQuanTrong.txt, DiChuyen.txt và thư mục con TaiLieu. Hãy bấm thử từng thao tác!' };
        function renderFiles(list, emptyText) {
          if (list.length === 0) return '<span class="win-empty">' + emptyText + '</span>';
          return list.map(function (name) { return '<div class="win-file-chip"><span class="inline-icon-wrap">' + SVG_FILE + '<span>' + escapeHtml(name) + '</span></span><span>TXT</span></div>'; }).join('');
        }
        function update() {
          container.querySelector('[data-w1-pane="root"]').innerHTML = renderFiles(state.root, '(Trống)');
          container.querySelector('[data-w1-pane="tailieu"]').innerHTML = renderFiles(state.tailieu, '(Chưa có tệp nào)');
          container.querySelector('[data-w1-pane="recycle"]').innerHTML = renderFiles(state.recycle, '(Thùng rác trống)');
          container.querySelector('[data-w1-log]').textContent = state.log;
          container.querySelector('[data-w1-act="copy"]').disabled = state.tailieu.indexOf('GhiChuQuanTrong.txt') !== -1;
          container.querySelector('[data-w1-act="cut"]').disabled = state.root.indexOf('DiChuyen.txt') === -1;
          container.querySelector('[data-w1-act="del"]').disabled = state.tailieu.indexOf('GhiChuQuanTrong.txt') === -1;
          container.querySelector('[data-w1-act="shiftdel"]').disabled = state.tailieu.indexOf('DiChuyen.txt') === -1;
          container.querySelector('[data-w1-act="restore"]').disabled = state.recycle.indexOf('GhiChuQuanTrong.txt') === -1;
        }
        container.addEventListener('click', function (ev) {
          const btn = ev.target.closest('[data-w1-act]');
          if (!btn || btn.disabled) return;
          const act = btn.getAttribute('data-w1-act');
          if (act === 'copy') { state.tailieu.push('GhiChuQuanTrong.txt'); state.log = 'Copy (Ctrl+C -> Ctrl+V): Đã sao chép GhiChuQuanTrong.txt vào TaiLieu. Bản gốc trong thư mục cha vẫn được giữ nguyên!'; }
          else if (act === 'cut') { state.root.splice(state.root.indexOf('DiChuyen.txt'), 1); state.tailieu.push('DiChuyen.txt'); state.log = 'Cut (Ctrl+X -> Ctrl+V): Đã di chuyển hẳn DiChuyen.txt sang TaiLieu (tệp biến mất khỏi thư mục gốc).'; }
          else if (act === 'del') { state.tailieu.splice(state.tailieu.indexOf('GhiChuQuanTrong.txt'), 1); state.recycle.push('GhiChuQuanTrong.txt'); state.log = 'Delete: Đã xóa tạm GhiChuQuanTrong.txt khỏi TaiLieu và chuyển vào Recycle Bin (vẫn có thể khôi phục).'; }
          else if (act === 'shiftdel') { state.tailieu.splice(state.tailieu.indexOf('DiChuyen.txt'), 1); state.log = 'Shift + Delete: Đã xóa VĨNH VIỄN DiChuyen.txt khỏi hệ thống — không đi qua Recycle Bin nên không thể Restore!'; }
          else if (act === 'restore') { state.recycle.splice(state.recycle.indexOf('GhiChuQuanTrong.txt'), 1); state.tailieu.push('GhiChuQuanTrong.txt'); state.log = 'Restore: Đã khôi phục thành công GhiChuQuanTrong.txt từ Recycle Bin trở lại đúng D:\\ThucHanh_NguyenThiChuc\\TaiLieu!'; }
          else if (act === 'reset') { state.root = ['GhiChuQuanTrong.txt', 'DiChuyen.txt']; state.tailieu = []; state.recycle = []; state.log = 'Đã đặt lại mô phỏng về trạng thái ban đầu.'; }
          update();
        });
        update();
      }
    },

    /* TRACK 02 */
    {
      overviewHtml:
        '<div class="m-overview-grid">' +
          '<div class="m-card"><span class="m-card-eyebrow">MỤC TIÊU BÀI TẬP</span><h4>TÌM KIẾM &amp; THẨM ĐỊNH NGUỒN HỌC THUẬT</h4><p>Thành thạo chiến lược tìm kiếm tài liệu khoa học bằng toán tử Boolean và cụm từ chính xác, chấm điểm độ tin cậy nguồn tin theo tiêu chí học thuật và lập danh mục tài liệu tham khảo chuẩn <strong>Harvard</strong>.</p></div>' +
          '<div class="m-card"><span class="m-card-eyebrow">CHỦ ĐỀ NGHIÊN CỨU</span><h4>PHƯƠNG PHÁP ZETTELKASTEN CHO SINH VIÊN QLTT</h4><p>Đề tài: <em>&ldquo;Áp dụng phương pháp ghi chú mạng lưới Zettelkasten nhằm khắc phục tình trạng phân mảnh kiến thức của sinh viên ngành Quản lý thông tin, Trường ĐH KHXH&amp;NV – ĐHQGHN&rdquo;</em> (giai đoạn tài liệu <strong>2020–2026</strong>).</p></div>' +
        '</div>' +
        '<div class="m-reflection-box"><h4 class="inline-icon-wrap">' + SVG_SPARKLE + '<span>BÀI HỌC RÚT RA &amp; TỰ PHẢN TƯ CÁ NHÂN</span></h4><p>Quá trình sàng lọc 11 nguồn tài liệu quốc tế giúp em hiểu rõ sự khác biệt giữa bài báo có phản biện kín (peer-reviewed có DOI trên ACM, IJET, Taylor &amp; Francis) với nguồn preprint (SSRN, Qeios) hay sách hướng dẫn thực hành. Em rèn được kỹ năng đánh giá nguồn tin bằng chứng cứ khách quan thay vì tin vào thứ hạng tìm kiếm mặc định.</p><div class="m-tags-row"><span class="m-chip">Google Scholar</span><span class="m-chip">ACM · ASEE · SSRN</span><span class="m-chip">11 nguồn học thuật (7.5–9.5/10)</span><span class="m-chip">Trích dẫn chuẩn Harvard</span></div></div>',
      detailsHtml:
        '<div class="m-section-block"><h4><span class="step-num">1</span> CHIẾN LƯỢC TỪ KHÓA &amp; 5 NHÓM NGUỒN HỌC THUẬT</h4><p style="font-size:0.86rem;margin-bottom:10px;">Từ khóa &amp; toán tử chính: <code>"Zettelkasten"</code>, <code>"Digital Zettelkasten" AND "Personal Knowledge Management"</code>, <code>"AI Zettelkasten"</code> (ưu tiên tiếng Anh giai đoạn 2020–2026).</p><div class="m-insight-grid">' +
          '<div class="m-insight-card"><strong>CSDL &amp; Tạp chí chuyên ngành</strong><p>Google Scholar, <em>International Journal of Electronics and Telecommunications (IJET)</em>, <em>Journal of Teaching in Travel &amp; Tourism (T&amp;F)</em>.</p></div>' +
          '<div class="m-insight-card"><strong>Kỷ yếu hội thảo quốc tế</strong><p>ACM Digital Library (HT \'26), ASEE Annual Conference (2023 &amp; 2026), SHS Web of Conferences.</p></div>' +
          '<div class="m-insight-card"><strong>Sách chuyên khảo &amp; Nguồn mở</strong><p>Sách của Sönke Ahrens &amp; David Kadavy; nguồn học thuật mở SSRN, Qeios và ResearchGate (Viện DJI Đức).</p></div>' +
        '</div></div>' +
        '<div class="m-section-block"><h4><span class="step-num">2</span> ĐÁNH GIÁ 3 NHÓM ĐỘ TIN CẬY TRONG 11 TÀI LIỆU</h4><div class="m-insight-grid">' +
          '<div class="m-insight-card"><strong>Nhóm Rất cao (9.0–9.5/10 · 5 nguồn)</strong><p>Phản biện kín khắt khe, tác giả là GS/TS đại học lớn, cập nhật 2025–2026 (Romaniuk, Millard, Whiting &amp; Zhu, Ahrens, LaSalle). Hạn chế: một số bài hẹp bối cảnh ngành.</p></div>' +
          '<div class="m-insight-card"><strong>Nhóm Cao &amp; Khá tốt (8.0–8.5/10 · 5 nguồn)</strong><p>Dữ liệu rất mới về AI + Zettelkasten từ Viện DJI (Đức), ĐH Illinois, ĐH Canterbury. Hạn chế: preprint/bình duyệt mở chưa qua kiểm duyệt tạp chí lần cuối.</p></div>' +
          '<div class="m-insight-card"><strong>Nhóm Khá (7.5/10 · 1 nguồn)</strong><p>Sách hướng dẫn kỹ thuật của David Kadavy trực quan, dễ áp dụng thiết lập phần mềm; hạn chế là thiên về kinh nghiệm cá nhân và thiếu khảo sát thực nghiệm rộng.</p></div>' +
        '</div></div>',
      labHtml:
        '<div class="minilab-shell"><div class="minilab-header"><div><span class="minilab-badge">PHÒNG THU THỬ · TRACK 02</span><h4 class="minilab-title">TRA CỨU &amp; LỌC 11 NGUỒN ZETTELKASTEN + TRÍCH DẪN HARVARD</h4><p class="minilab-sub">Chọn bộ lọc mức độ tin cậy bên dưới và bấm <strong>Xem trích dẫn</strong> ở từng dòng để xổ ngay trích dẫn chuẩn Harvard kèm nút sao chép.</p></div></div>' +
        '<div class="zettel-filter-bar"><button type="button" class="zettel-filter-btn is-active" data-z-filter="all">Tất cả (11)</button><button type="button" class="zettel-filter-btn" data-z-filter="high">Rất cao 9.0&ndash;9.5 (5)</button><button type="button" class="zettel-filter-btn" data-z-filter="good">Cao &amp; Khá tốt 8.0&ndash;8.5 (5)</button><button type="button" class="zettel-filter-btn" data-z-filter="fair">Khá 7.5 (1)</button></div>' +
        '<div class="m-table-wrap"><table class="m-table zettel-table"><thead><tr><th>#</th><th>Tên tài liệu</th><th>Tác giả &amp; Nguồn / DOI</th><th>Năm</th><th>Điểm</th><th>Harvard</th></tr></thead><tbody data-z-tbody></tbody></table></div></div>',
      bindLab: function (container) {
        let currentFilter = 'all';
        let selectedCiteId = null;
        function renderRows() {
          const tbody = container.querySelector('[data-z-tbody]');
          if (!tbody) return;
          const filtered = ZETTEL_SOURCES.filter(function (s) { return currentFilter === 'all' || s.tier === currentFilter; });
          tbody.innerHTML = filtered.map(function (s) {
            const scoreCls = s.tier === 'high' ? 'score-high' : s.tier === 'good' ? 'score-good' : 'score-fair';
            const isOpen = selectedCiteId === s.id;
            const mainRow =
              '<tr class="' + (isOpen ? 'zettel-row-active' : '') + '">' +
                '<td><strong>' + s.id + '</strong></td>' +
                '<td><strong>' + escapeHtml(s.title) + '</strong><br><span style="font-size:0.74rem;color:var(--ink-muted);">' + escapeHtml(s.type) + '</span></td>' +
                '<td>' + escapeHtml(s.author) + '<br><span style="font-size:0.74rem;color:var(--ink-muted);">' + escapeHtml(s.venue) + '</span></td>' +
                '<td style="white-space:nowrap;">' + escapeHtml(s.year) + '</td>' +
                '<td><span class="zettel-score-pill ' + scoreCls + '">' + s.score.toFixed(1) + '/10</span></td>' +
                '<td><button type="button" class="zettel-cite-btn' + (isOpen ? ' is-open' : '') + '" data-z-cite="' + s.id + '">' + (isOpen ? 'Ẩn trích dẫn' : 'Xem trích dẫn') + '</button></td>' +
              '</tr>';
            if (!isOpen) return mainRow;
            return mainRow +
              '<tr class="zettel-cite-row"><td colspan="6"><div class="zettel-cite-inline">' +
                '<div class="zettel-cite-inline-head"><strong>TRÍCH DẪN CHUẨN HARVARD &middot; TÀI LIỆU #' + s.id + '</strong><button type="button" class="zettel-copy-btn" data-z-copy="' + s.id + '">Sao chép trích dẫn</button></div>' +
                '<div class="zettel-cite-inline-text">[' + s.id + '] ' + escapeHtml(s.harvard) + '</div>' +
              '</div></td></tr>';
          }).join('');
        }
        container.addEventListener('click', function (ev) {
          const filterBtn = ev.target.closest('[data-z-filter]');
          if (filterBtn) {
            currentFilter = filterBtn.getAttribute('data-z-filter') || 'all';
            Array.from(container.querySelectorAll('[data-z-filter]')).forEach(function (b) { b.classList.toggle('is-active', b === filterBtn); });
            renderRows(); return;
          }
          const copyBtn = ev.target.closest('[data-z-copy]');
          if (copyBtn) {
            const copyId = parseInt(copyBtn.getAttribute('data-z-copy') || '0', 10);
            const found = ZETTEL_SOURCES.find(function (s) { return s.id === copyId; });
            if (found) {
              copyTextToClipboard(found.harvard, function () {
                copyBtn.textContent = 'Đã sao chép';
                copyBtn.classList.add('is-copied');
                window.setTimeout(function () { copyBtn.textContent = 'Sao chép trích dẫn'; copyBtn.classList.remove('is-copied'); }, 1800);
              });
            }
            return;
          }
          const citeBtn = ev.target.closest('[data-z-cite]');
          if (citeBtn) {
            const id = parseInt(citeBtn.getAttribute('data-z-cite') || '0', 10);
            selectedCiteId = selectedCiteId === id ? null : id;
            renderRows();
          }
        });
        renderRows();
      }
    },

    /* TRACK 03 */
    {
      overviewHtml:
        '<div class="m-overview-grid">' +
          '<div class="m-card"><span class="m-card-eyebrow">MỤC TIÊU BÀI TẬP</span><h4>TINH CHỈNH PROMPT QUA 3 CẤP ĐỘ</h4><p>Thực nghiệm quy trình cải tiến câu lệnh Prompt lặp lại qua 3 phiên bản (<strong>Cơ bản &rarr; Cải tiến &rarr; Nâng cao</strong>) trên ChatGPT, phân tích nguyên nhân nâng cao chất lượng đầu ra và đúc kết bộ nguyên tắc viết Prompt cá nhân.</p></div>' +
          '<div class="m-card"><span class="m-card-eyebrow">3 TÁC VỤ THỰC NGHIỆM</span><h4>TÓM TẮT · GIẢI THÍCH · RA ĐỀ ÔN TẬP</h4><p>Em áp dụng thực tế cho 3 bài toán học tập đại học: (1) Tóm tắt bài báo <em>The AI Zettelkasten</em> (18.622 token); (2) Giải thích khái niệm <em>LLM</em> cho sinh viên Quản lý thông tin; (3) Thiết kế bộ câu hỏi ôn tập môn <em>Chủ nghĩa xã hội khoa học</em>.</p></div>' +
        '</div>' +
        '<div class="m-reflection-box"><h4 class="inline-icon-wrap">' + SVG_SPARKLE + '<span>BÀI HỌC RÚT RA &amp; TỰ PHẢN TƯ CÁ NHÂN</span></h4><p>Bài thực hành giúp em thay đổi hoàn toàn cách giao tiếp với AI: chất lượng câu trả lời phụ thuộc trực tiếp vào độ rõ của vai trò, đối tượng đọc, tư duy từng bước (Chain-of-Thought) và ràng buộc định dạng. Đồng thời, số liệu kiểm toán từ bài báo <em>The AI Zettelkasten</em> (2,4% bịa đặt, 10,4% nhận định sai) nhắc nhở em luôn giữ vai trò <strong>Human-in-the-loop</strong> để kiểm chứng chéo.</p><div class="m-tags-row"><span class="m-chip">Role &amp; Audience</span><span class="m-chip">Chain-of-Thought</span><span class="m-chip">Few-shot &amp; Analogy</span><span class="m-chip">Output Constraints</span></div></div>',
      detailsHtml:
        '<div class="m-section-block"><h4><span class="step-num">1</span> 3 LÝ DO PROMPT NÂNG CAO VƯỢT TRỘI</h4><div class="m-insight-grid">' +
          '<div class="m-insight-card"><strong>1. Thu hẹp không gian ngữ nghĩa</strong><p>Gán vai trò (Role) và định vị người đọc (Audience Framing) giúp AI chọn đúng giọng văn học thuật, thuật ngữ ngành và mức độ chuyên sâu.</p></div>' +
          '<div class="m-insight-card"><strong>2. Kiểm soát chiều sâu lập luận</strong><p>Kết hợp Chain-of-Thought (chia 3 bước tư duy) và Few-shot/Analogy buộc mô hình xử lý logic từng tầng thay vì trả lời hời hợt.</p></div>' +
          '<div class="m-insight-card"><strong>3. Ràng buộc định dạng &amp; Phản biện</strong><p>Đặt giới hạn từ (&lt;350 từ), bảng 2 cột hoặc tách đề – đáp án giúp kết quả sắc nét, đồng thời luôn kiểm chứng trước giới hạn sai số của AI.</p></div>' +
        '</div></div>' +
        '<div class="m-section-block"><h4><span class="step-num">2</span> BỘ 5 NGUYÊN TẮC VIẾT PROMPT CỐT LÕI CỦA EM</h4><ol class="m-step-grid">' +
          '<li class="m-step-item"><span class="m-step-num">01</span><span><strong>R-A (Role &amp; Audience):</strong> Xác định rõ AI đóng vai chuyên gia nào và đang viết cho đối tượng nào.</span></li>' +
          '<li class="m-step-item"><span class="m-step-num">02</span><span><strong>CoT (Chain-of-Thought):</strong> Chia tác vụ phức tạp thành từng bước tuần tự (Bước 1 &rarr; Bước 2 &rarr; Bước 3).</span></li>' +
          '<li class="m-step-item"><span class="m-step-num">03</span><span><strong>Few-shot &amp; Analogy:</strong> Cung cấp ví dụ mẫu hoặc phép ẩn dụ tương đồng để định hướng phong cách diễn đạt.</span></li>' +
          '<li class="m-step-item"><span class="m-step-num">04</span><span><strong>F-C (Format &amp; Constraints):</strong> Ràng buộc cấu trúc trình bày (bảng, tách đề/đáp án, giới hạn số từ).</span></li>' +
          '<li class="m-step-item"><span class="m-step-num">05</span><span><strong>Human-in-the-loop:</strong> Tinh chỉnh lặp qua 3 vòng và kiểm chứng chéo mọi con số, trích dẫn do AI xuất ra.</span></li>' +
        '</ol></div>',
      labHtml:
        '<div class="minilab-shell"><div class="minilab-header"><div><span class="minilab-badge">PHÒNG THU THỬ · TRACK 03</span><h4 class="minilab-title">SO SÁNH TIẾN HÓA PROMPT 3 CẤP ĐỘ &times; 3 TÁC VỤ</h4><p class="minilab-sub">Chọn tác vụ học tập và bấm chuyển giữa <strong>Cơ bản &rarr; Cải tiến &rarr; Nâng cao</strong> để đối chiếu nguyên văn Prompt và đánh giá kết quả từ ChatGPT.</p></div></div>' +
        '<div class="prompt-task-bar" data-p3-tasks></div><div class="prompt-level-bar" data-p3-levels></div><div data-p3-stage></div></div>',
      bindLab: function (container) {
        let taskIdx = 0; let levelIdx = 2;
        function render() {
          const task = PROMPT_TASKS[taskIdx]; const lvl = task.levels[levelIdx];
          container.querySelector('[data-p3-tasks]').innerHTML = PROMPT_TASKS.map(function (t, i) { return '<button type="button" class="prompt-switch-btn' + (i === taskIdx ? ' is-active' : '') + '" data-p3-task="' + i + '">' + escapeHtml(t.label) + '</button>'; }).join('');
          container.querySelector('[data-p3-levels]').innerHTML = task.levels.map(function (l, i) { return '<button type="button" class="prompt-level-btn' + (i === levelIdx ? ' is-active' : '') + '" data-p3-level="' + i + '">Cấp ' + (i + 1) + ': ' + escapeHtml(l.name) + '</button>'; }).join('');
          container.querySelector('[data-p3-stage]').innerHTML =
            '<p style="font-size:0.82rem;color:var(--ink-muted);margin-bottom:9px;"><strong>Bối cảnh:</strong> ' + escapeHtml(task.context) + '</p>' +
            '<div class="prompt-stage-grid">' +
              '<div class="prompt-code-card"><span class="m-card-eyebrow">' + escapeHtml(lvl.badge) + '</span><h4 style="font-size:0.78rem;margin:0 0 6px;">CÂU LỆNH PROMPT ĐÃ DÙNG</h4><div class="prompt-quote">&ldquo;' + escapeHtml(lvl.prompt) + '&rdquo;</div><div class="m-tags-row">' + lvl.techniques.map(function (tech) { return '<span class="m-chip">' + escapeHtml(tech) + '</span>'; }).join('') + '</div></div>' +
              '<div class="prompt-eval-card"><span class="m-card-eyebrow">ĐÁNH GIÁ ĐẦU RA CHATGPT</span><h4 style="font-size:0.78rem;margin:0 0 7px;">CHẤT LƯỢNG &amp; ĐIỂM CẢI THIỆN</h4><p style="font-size:0.84rem;line-height:1.58;margin:0;">' + escapeHtml(lvl.eval) + '</p></div>' +
            '</div>';
        }
        container.addEventListener('click', function (ev) {
          const tBtn = ev.target.closest('[data-p3-task]');
          if (tBtn) { taskIdx = parseInt(tBtn.getAttribute('data-p3-task') || '0', 10); render(); return; }
          const lBtn = ev.target.closest('[data-p3-level]');
          if (lBtn) { levelIdx = parseInt(lBtn.getAttribute('data-p3-level') || '0', 10); render(); }
        });
        render();
      }
    },

    /* TRACK 04 */
    {
      overviewHtml:
        '<div class="m-overview-grid">' +
          '<div class="m-card"><span class="m-card-eyebrow">MỤC TIÊU BÀI TẬP</span><h4>VẬN DỤNG ĐỒNG BỘ CÔNG CỤ HỢP TÁC SỐ</h4><p>Phối hợp nhịp nhàng hệ sinh thái <strong>Google Workspace</strong> (Docs, Meet, Drive) để đồng biên tập tài liệu, điều phối họp nhóm trực tuyến và xây dựng cây thư mục 4 cấp chuẩn hóa cho dự án nhóm.</p></div>' +
          '<div class="m-card"><span class="m-card-eyebrow">DỰ ÁN NHÓM THỰC TẾ</span><h4>QUẢN LÝ DỰ ÁN NHỎ TRÊN TRELLO (NHÓM 26)</h4><p>Cùng 5 thành viên trong Nhóm 26 triển khai chủ đề <em>&ldquo;Thiết lập và quản lý một dự án nhỏ trên Trello&rdquo;</em> trong 4 mốc tiến độ rõ ràng từ <strong>09/11/2026</strong> đến <strong>12/11/2026</strong>.</p></div>' +
        '</div>' +
        '<div class="m-reflection-box"><h4 class="inline-icon-wrap">' + SVG_SPARKLE + '<span>BÀI HỌC RÚT RA &amp; TỰ PHẢN TƯ CÁ NHÂN</span></h4><p>Làm việc nhóm trực tuyến chỉ thực sự hiệu quả khi đi kèm kỷ luật quy ước chung: khóa khung định dạng trên Google Docs và gom ý kiến qua Comments, áp dụng quy tắc Giơ tay khi họp Google Meet, và chuẩn hóa tên thư mục bằng dấu <code>*</code> kèm lịch học trên Google Drive để tránh thất lạc tài liệu của cả 6 học phần.</p><div class="m-tags-row"><span class="m-chip">Google Docs (Comments)</span><span class="m-chip">Google Meet</span><span class="m-chip">Google Drive (4 cấp)</span><span class="m-chip">Trello · Nhóm 26</span></div></div>',
      detailsHtml:
        '<div class="m-section-block"><h4><span class="step-num">1</span> ĐÁNH GIÁ BỘ 3 CÔNG CỤ HỢP TÁC GOOGLE WORKSPACE</h4><div class="m-table-wrap"><table class="m-table"><thead><tr><th>Công cụ</th><th>Ưu điểm nổi bật</th><th>Hạn chế gặp phải</th><th>Giải pháp khắc phục của em</th></tr></thead><tbody>' +
          '<tr><td><strong>Google Docs</strong></td><td>Cộng tác thời gian thực, gắn câu hỏi bằng Comments, tự động lưu lịch sử.</td><td>Nhiều thành viên gõ trực tiếp cùng lúc dễ làm nhảy bullets và lệch cỡ chữ.</td><td>Khóa khung gốc (Times New Roman 13), yêu cầu góp ý qua Nhận xét bên lề phải trước khi hợp nhất.</td></tr>' +
          '<tr><td><strong>Google Meet</strong></td><td>Truy cập nhanh, trình chiếu slide Canva sắc nét, có nút Giơ tay &amp; Thả tim.</td><td>Không tự lưu thảo luận miệng; thành viên mới dễ e ngại bật mic hoặc ngắt lời.</td><td>Mở song song Google Docs để chốt biên bản trực tiếp; dùng quy tắc Giơ tay &amp; biểu quyết cảm xúc.</td></tr>' +
          '<tr><td><strong>Google Drive</strong></td><td>Đồng bộ tức thời với Docs, phân cấp thư mục sâu và phân quyền truy cập chi tiết.</td><td>Thiếu quy tắc đặt tên sẽ sắp xếp A–Z lộn xộn, khó tìm bài giảng 6 môn.</td><td>Đặt dấu <code>*</code> đầu thư mục trọng tâm, ghi <code>[Tên môn] ([Thứ-Tiết] | [Phòng])</code> và <code>BUỔI 1–8</code>.</td></tr>' +
        '</tbody></table></div></div>',
      labHtml:
        '<div class="minilab-shell"><div class="minilab-header"><div><span class="minilab-badge">PHÒNG THU THỬ · TRACK 04</span><h4 class="minilab-title">CÂY THƯ MỤC GOOGLE DRIVE 4 CẤP &amp; 4 MỐC TIẾN ĐỘ NHÓM 26</h4><p class="minilab-sub">Bấm vào từng thư mục bên trái để đóng/mở cấu trúc 4 cấp thực tế trên Google Drive, kết hợp theo dõi bảng 4 mốc triển khai (09/11 &rarr; 12/11/2026).</p></div><button type="button" class="win-act-btn" data-d4-toggle-all="open">Mở hết thư mục</button></div>' +
        '<div class="drive-lab-grid"><div class="drive-tree-panel"><div class="drive-tree-node"><button type="button" class="drive-node-toggle" aria-expanded="true" data-d4-node><span class="drive-caret">&#9656;</span><span>Cấp 1: ĐẠI HỌC</span></button><div class="drive-children"><div class="drive-tree-node"><button type="button" class="drive-node-toggle" aria-expanded="true" data-d4-node><span class="drive-caret">&#9656;</span><span>Cấp 2: *MÔN HK 1 - 2026 (NĂM 2)</span></button><div class="drive-children">' +
          '<div class="drive-tree-node"><button type="button" class="drive-node-toggle" aria-expanded="true" data-d4-node><span class="drive-caret">&#9656;</span><span>CNXHKH (T4 7-9 | G105)</span></button><div class="drive-children"><div class="drive-leaf">BUỔI 1 &rarr; BUỔI 8 (Ghi chú bài giảng kèm ngày học)</div><div class="drive-leaf">ĐỀ CƯƠNG ÔN TẬP</div></div></div>' +
          '<div class="drive-tree-node"><button type="button" class="drive-node-toggle" aria-expanded="false" data-d4-node><span class="drive-caret">&#9656;</span><span>HỆ THỐNG TỔ CHỨC TRI THỨC</span></button><div class="drive-children" hidden><div class="drive-leaf">BUỔI 1 &rarr; BUỔI 8 &amp; ĐỀ CƯƠNG ÔN TẬP</div></div></div>' +
          '<div class="drive-tree-node"><button type="button" class="drive-node-toggle" aria-expanded="false" data-d4-node><span class="drive-caret">&#9656;</span><span>MARKETING SỐ</span></button><div class="drive-children" hidden><div class="drive-leaf">BUỔI 1 &rarr; BUỔI 8 &amp; TÀI LIỆU NHÓM</div></div></div>' +
          '<div class="drive-tree-node"><button type="button" class="drive-node-toggle" aria-expanded="false" data-d4-node><span class="drive-caret">&#9656;</span><span>NHẬP MÔN CÔNG NGHỆ SỐ (VNU1001)</span></button><div class="drive-children" hidden><div class="drive-leaf">06 BÀI THỰC HÀNH &amp; HỒ SƠ PORTFOLIO</div></div></div>' +
          '<div class="drive-tree-node"><button type="button" class="drive-node-toggle" aria-expanded="false" data-d4-node><span class="drive-caret">&#9656;</span><span>PYTHON (T6 1-3 | E30...)</span></button><div class="drive-children" hidden><div class="drive-leaf">BUỔI 1 &rarr; BUỔI 8 &amp; BÀI TẬP CODE</div></div></div>' +
          '<div class="drive-tree-node"><button type="button" class="drive-node-toggle" aria-expanded="false" data-d4-node><span class="drive-caret">&#9656;</span><span>TRUYỀN THÔNG ĐẠI CHÚNG</span></button><div class="drive-children" hidden><div class="drive-leaf">BUỔI 1 &rarr; BUỔI 8 &amp; ĐỀ CƯƠNG ÔN TẬP</div></div></div>' +
        '</div></div></div></div></div>' +
        '<div class="m-table-wrap"><table class="m-table"><thead><tr><th>Mốc thời gian</th><th>Hoạt động &amp; Kết quả (Nhóm 26)</th></tr></thead><tbody>' +
          '<tr><td><strong>09/11/2026</strong><br><span style="font-size:0.72rem;color:var(--ink-muted);">20h00</span></td><td>Soạn đề cương thảo luận trên <strong>Google Docs</strong> (khung 5 mục &amp; 4 câu hỏi, mở quyền Comments).</td></tr>' +
          '<tr><td><strong>10/11/2026</strong><br><span style="font-size:0.72rem;color:var(--ink-muted);">21h00</span></td><td>Phản hồi &amp; tổng hợp toàn bộ Comments &rarr; Chốt tên dự án &amp; 5 danh sách (Lists) Trello.</td></tr>' +
          '<tr><td><strong>11/11/2026</strong><br><span style="font-size:0.72rem;color:var(--ink-muted);">14h00</span></td><td>Chủ trì họp &amp; chia sẻ slide Canva trên <strong>Google Meet</strong>, điều phối Giơ tay &rarr; Thống nhất 100%.</td></tr>' +
          '<tr><td><strong>12/11/2026</strong><br><span style="font-size:0.72rem;color:var(--ink-muted);">14h00</span></td><td>Tổ chức cây thư mục 4 cấp trên <strong>Google Drive</strong>, chuẩn hóa tên &amp; phân quyền bảo mật.</td></tr>' +
        '</tbody></table></div></div></div>',
      bindLab: function (container) {
        container.addEventListener('click', function (ev) {
          const toggleAllBtn = ev.target.closest('[data-d4-toggle-all]');
          if (toggleAllBtn) {
            const shouldOpen = toggleAllBtn.getAttribute('data-d4-toggle-all') === 'open';
            Array.from(container.querySelectorAll('[data-d4-node]')).forEach(function (nodeBtn) {
              nodeBtn.setAttribute('aria-expanded', String(shouldOpen));
              const childBox = nodeBtn.nextElementSibling;
              if (childBox && childBox.classList.contains('drive-children')) childBox.hidden = !shouldOpen;
            });
            toggleAllBtn.setAttribute('data-d4-toggle-all', shouldOpen ? 'close' : 'open');
            toggleAllBtn.textContent = shouldOpen ? 'Thu gọn cây thư mục' : 'Mở hết thư mục';
            return;
          }
          const nodeBtn = ev.target.closest('[data-d4-node]');
          if (!nodeBtn) return;
          const expanded = nodeBtn.getAttribute('aria-expanded') === 'true';
          nodeBtn.setAttribute('aria-expanded', String(!expanded));
          const childBox = nodeBtn.nextElementSibling;
          if (childBox && childBox.classList.contains('drive-children')) childBox.hidden = expanded;
        });
      }
    },

    /* TRACK 05 */
    {
      overviewHtml:
        '<div class="m-overview-grid">' +
          '<div class="m-card"><span class="m-card-eyebrow">MỤC TIÊU BÀI TẬP</span><h4>KẾT HỢP AI TẠO SINH &amp; SÁNG TẠO CÁ NHÂN (&gt;50%)</h4><p>Điều phối đồng thời 3 công cụ AI tạo sinh (<strong>ChatGPT</strong>, <strong>Google Gemini</strong>, <strong>Canva AI</strong>) với tỷ trọng <strong>60% biên tập thủ công của cá nhân</strong> để hoàn thiện sản phẩm thuyết trình số thẩm mỹ và có chiều sâu học thuật.</p></div>' +
          '<div class="m-card"><span class="m-card-eyebrow">SẢN PHẨM ĐA PHƯƠNG TIỆN</span><h4>BỘ 10 SLIDE KỸ NĂNG MỀM SINH VIÊN KHXH&amp;NV</h4><p>Chủ đề: <em>&ldquo;Phát triển kỹ năng mềm cho sinh viên khối ngành Khoa học Xã hội và Nhân văn trong kỷ nguyên số&rdquo;</em> — bảng màu kem ấm, cam san hô &amp; xanh lá xô thơm, thiết kế hoàn thiện trên Canva.</p></div>' +
        '</div>' +
        '<div class="m-reflection-box"><h4 class="inline-icon-wrap">' + SVG_SPARKLE + '<span>BÀI HỌC RÚT RA &amp; TỰ PHẢN TƯ CÁ NHÂN</span></h4><p>Mỗi công cụ AI chỉ mạnh ở một khâu riêng biệt và không thể tự tạo ra sản phẩm hoàn chỉnh nếu thiếu bàn tay điều phối của con người. AI giúp em chuyển quy trình từ tuyến tính tốn thời gian sang mô hình cộng tác lặp (<em>Prompt định hướng &rarr; Đánh giá phản biện &rarr; Biên tập cá nhân hóa</em>), dành nhiều thời gian hơn cho bản sắc và sự thấu cảm của sinh viên KHXH&amp;NV.</p><div class="m-tags-row"><span class="m-chip">ChatGPT (Dàn ý 10 slide)</span><span class="m-chip">Google Gemini (Vector đồng bộ)</span><span class="m-chip">Canva AI (Khung bố cục)</span><span class="m-chip">40% AI · 60% Cá nhân</span></div></div>',
      detailsHtml:
        '<div class="m-section-block"><h4><span class="step-num">1</span> SO SÁNH HIỆU QUẢ 3 CÔNG CỤ AI TẠO SINH ĐÃ SỬ DỤNG</h4><div class="m-table-wrap"><table class="m-table"><thead><tr><th>Công cụ</th><th>Vai trò</th><th>Điểm mạnh nổi bật</th><th>Hạn chế thực tế gặp phải</th></tr></thead><tbody>' +
          '<tr><td><strong>ChatGPT</strong></td><td>Tạo dàn ý &amp; nội dung</td><td>Lập cấu trúc 10 slide chặt chẽ, văn phong tiếng Việt tự nhiên, tự gợi ý thời lượng 9 phút và ý tưởng ảnh.</td><td>Nội dung còn lý thuyết chung, thiếu ví dụ đặc thù KHXH&amp;NV; màu đề xuất (xanh navy) chưa ấm áp.</td></tr>' +
          '<tr><td><strong>Google Gemini</strong></td><td>Tạo hình minh họa</td><td>Hiểu prompt tiếng Việt tốt; tạo bộ ảnh vector phẳng đồng bộ bảng màu ấm, đúng sinh viên Việt Nam, không lỗi chữ.</td><td>Cần mô tả rất kỹ bố cục &amp; nền trắng; vẫn phải xử lý tách nền hoặc hòa trộn màu lên nền kem.</td></tr>' +
          '<tr><td><strong>Canva AI</strong></td><td>Khởi tạo bố cục slide</td><td>Chuyển nhanh văn bản thành bộ 10 slide hoàn chỉnh trong vài phút, tiết kiệm thời gian dựng khung ban đầu.</td><td>Lỗi font tiếng Việt, trang bìa nhồi nhét nhiều chữ, hình mặc định lạc tông phải chỉnh thủ công phần lớn.</td></tr>' +
        '</tbody></table></div></div>' +
        '<div class="m-section-block"><h4><span class="step-num">2</span> CẤU TRÚC 10 SLIDE HOÀN THIỆN &amp; 3 VẤN ĐỀ ĐẠO ĐỨC SÁNG TẠO SỐ</h4><div class="m-insight-grid">' +
          '<div class="m-insight-card"><strong>Nội dung 10 Slide hoàn thiện</strong><p>Bìa chủ đề &rarr; Thế mạnh SV Nhân văn &rarr; Lý do phát triển &rarr; 5 kỹ năng cốt lõi (Tư duy phản biện, Giao tiếp, Cộng tác số, EQ, Tự học suốt đời) &rarr; Lộ trình 4 bước &rarr; Slide Cảm ơn.</p></div>' +
          '<div class="m-insight-card"><strong>Trung thực &amp; Bản quyền</strong><p>Ghi nhận rõ vai trò hỗ trợ của AI, không nộp nguyên bản thô và thận trọng bản quyền hình ảnh tổng hợp khi công khai.</p></div>' +
          '<div class="m-insight-card"><strong>Chống lệ thuộc nhận thức</strong><p>Không ủy thác hoàn toàn tư duy cho AI để bảo vệ bản sắc, tư duy phản biện và sự thấu cảm cốt lõi của sinh viên KHXH&amp;NV.</p></div>' +
        '</div></div>',
      labHtml:
        '<div class="minilab-shell"><div class="minilab-header"><div><span class="minilab-badge">PHÒNG THU THỬ · TRACK 05</span><h4 class="minilab-title">BIỂU ĐỒ ĐÓNG GÓP 40% AI &ndash; 60% BIÊN TẬP CÁ NHÂN &amp; SLIDE CANVA</h4><p class="minilab-sub">Bấm vào từng hạng mục biên tập thủ công bên dưới để xem chi tiết phần cải thiện từ bản nháp AI sang sản phẩm hoàn thiện.</p></div></div>' +
        '<div class="contrib-visual"><div class="contrib-ring"><div class="contrib-ring-hole"><strong>60% / 40%</strong><span>CÁ NHÂN / AI</span></div></div><div><div style="display:flex;justify-content:space-between;font-size:0.76rem;font-weight:700;gap:8px;flex-wrap:wrap;"><span>40% Khởi tạo AI (ChatGPT · Gemini · Canva AI)</span><span>60% Biên tập cá nhân</span></div><div class="contrib-bar-track"><span class="contrib-seg-ai"></span><span class="contrib-seg-human"></span></div><p style="font-size:0.82rem;color:var(--ink-muted);margin:0;">AI hỗ trợ phá vỡ bế tắc ở khâu khởi tạo, còn em trực tiếp quyết định cấu trúc, chuẩn hóa tiếng Việt, ví dụ ngành học và thẩm mỹ tổng thể trên cả 10 slide.</p></div></div>' +
        '<div class="contrib-pick-grid" data-b5-picks></div><div class="contrib-detail-panel" data-b5-detail></div>' +
        '<div class="canva-cta-row"><div><strong style="display:block;font-size:0.8rem;">SẢN PHẨM THUYẾT TRÌNH CANVA HOÀN THIỆN (10 SLIDE)</strong><span style="font-size:0.78rem;color:var(--ink-muted);">Phát triển kỹ năng mềm cho sinh viên KHXH&amp;NV trong kỷ nguyên số</span></div><a href="https://canva.link/3v4brt3ewmuipx8" target="_blank" rel="noopener" class="canva-cta-btn">MỞ SLIDE CANVA HOÀN THIỆN &#8599;</a></div></div>',
      bindLab: function (container) {
        let activeIdx = 0;
        function render() {
          const item = BAI5_EDITS[activeIdx];
          container.querySelector('[data-b5-picks]').innerHTML = BAI5_EDITS.map(function (ed, i) { return '<button type="button" class="contrib-pick-btn' + (i === activeIdx ? ' is-active' : '') + '" data-b5-idx="' + i + '"><strong>' + escapeHtml(ed.title) + '</strong><span>' + escapeHtml(ed.share) + '</span></button>'; }).join('');
          container.querySelector('[data-b5-detail]').innerHTML = '<p style="margin-bottom:7px;"><strong>Đầu ra thô từ AI:</strong> ' + escapeHtml(item.before) + '</p><p style="margin:0;"><strong>Chỉnh sửa thủ công của em:</strong> ' + escapeHtml(item.after) + '</p>';
        }
        container.addEventListener('click', function (ev) {
          const btn = ev.target.closest('[data-b5-idx]');
          if (!btn) return;
          activeIdx = parseInt(btn.getAttribute('data-b5-idx') || '0', 10);
          render();
        });
        render();
      }
    },

    /* TRACK 06 */
    {
      overviewHtml:
        '<div class="m-overview-grid">' +
          '<div class="m-card"><span class="m-card-eyebrow">MỤC TIÊU BÀI TẬP</span><h4>LIÊM CHÍNH HỌC THUẬT &amp; ĐẠO ĐỨC AI</h4><p>Nghiên cứu khung chính sách AI tại <strong>ĐHQGHN</strong>, <strong>Trường ĐH KHXH&amp;NV</strong> và <strong>Thông tư 49/2026/TT-BGDĐT</strong>; thực hành ghi nhật ký 3 Prompt kèm tuyên bố minh bạch và xây dựng bộ 6 nguyên tắc sử dụng AI có trách nhiệm.</p></div>' +
          '<div class="m-card"><span class="m-card-eyebrow">THỰC HÀNH MINH BẠCH AI</span><h4>NHẬT KÝ CHATGPT CHO ĐỀ TÀI THƯ VIỆN SỐ</h4><p>Áp dụng trực tiếp cho bài luận <em>&ldquo;Ứng dụng AI trong quản trị tri thức số tại thư viện đại học Việt Nam&rdquo;</em> (ngày <strong>09/12/2026</strong>), đối chiếu thực tế tại <strong>VNU-LIC</strong> và Luật Sở hữu trí tuệ Việt Nam.</p></div>' +
        '</div>' +
        '<div class="m-reflection-box"><h4 class="inline-icon-wrap">' + SVG_SPARKLE + '<span>BÀI HỌC RÚT RA &amp; TỰ PHẢN TƯ CÁ NHÂN</span></h4><p>AI không thay thế tư duy mà chỉ mở rộng năng lực khi người học làm chủ được đạo đức và trách nhiệm số. Qua bài học cuối cùng này, em xây dựng cho mình kim chỉ nam gồm 6 nguyên tắc rõ ràng — từ tư duy độc lập, kiểm chứng nguồn tin đến minh bạch khai báo AI — để đồng hành xuyên suốt 4 năm đại học và công việc chuyên môn ngành Quản lý thông tin.</p><div class="m-tags-row"><span class="m-chip">Thông tư 49/2026/TT-BGDĐT</span><span class="m-chip">VNU-USSH &amp; Meta (5/2026)</span><span class="m-chip">Nhật ký 3 Prompt + Khai báo</span><span class="m-chip">6 Nguyên tắc AI cá nhân</span></div></div>',
      detailsHtml:
        '<div class="m-section-block"><h4><span class="step-num">1</span> CHÍNH SÁCH AI BẬC ĐẠI HỌC &amp; NHẬN ĐỊNH CÁ NHÂN</h4><div class="m-insight-grid">' +
          '<div class="m-insight-card"><strong>ĐHQGHN &amp; VNU-USSH</strong><p>Bắt buộc môn VNU1001 từ năm học 2025–2026; tháng 5/2026 USSH phối hợp Meta công bố bộ ba ấn phẩm mở về AI, tập huấn 100% giảng viên theo định hướng <em>&ldquo;AI mở rộng năng lực người học&rdquo;</em>.</p></div>' +
          '<div class="m-insight-card"><strong>Thông tư 49/2026/TT-BGDĐT</strong><p>Hiệu lực từ 15/8/2026, xác lập khung pháp lý về liêm chính học thuật và ranh giới giữa hỗ trợ hợp lý với gian lận khi sử dụng AI trong đào tạo đại học.</p></div>' +
          '<div class="m-insight-card"><strong>Kiến nghị của em</strong><p>Đánh giá chính sách nhân văn và hiện đại; kiến nghị nhà trường ban hành thêm biểu mẫu khai báo sử dụng AI thống nhất cho từng dạng bài luận, tiểu luận và khóa luận.</p></div>' +
        '</div></div>' +
        '<div class="m-section-block"><h4><span class="step-num">2</span> NHẬT KÝ 3 PROMPT &amp; TUYÊN BỐ MINH BẠCH CHATGPT (09/12/2026)</h4><div class="m-table-wrap"><table class="m-table"><thead><tr><th>Bước</th><th>Prompt gửi ChatGPT (OpenAI)</th><th>Kiểm chứng &amp; Biên tập của em</th></tr></thead><tbody>' +
          '<tr><td><strong>Prompt 1</strong><br>Lập dàn ý</td><td>&ldquo;Đề xuất dàn ý 3 phần cho bài luận về ứng dụng AI trong quản trị tri thức số tại thư viện đại học Việt Nam, giọng văn học thuật.&rdquo;</td><td>Rút gọn phần lý do chọn đề tài, bổ sung thực trạng số hóa học liệu tại <strong>VNU-LIC</strong>.</td></tr>' +
          '<tr><td><strong>Prompt 2</strong><br>Ứng dụng</td><td>&ldquo;Liệt kê 3 ứng dụng nổi bật của AI trong xử lý học liệu số tại thư viện kèm ví dụ minh họa cụ thể.&rdquo;</td><td>Kiểm chứng thông tin VNU-LIC trực tiếp trên cổng chính thức; biên tập cô đọng 3 nhóm (OCR+AI, Metadata, NLP/LLM).</td></tr>' +
          '<tr><td><strong>Prompt 3</strong><br>Thách thức</td><td>&ldquo;Phân tích 3 thách thức về bản quyền, bảo mật và chi phí khi triển khai AI tại thư viện đại học Việt Nam, gợi ý giải pháp.&rdquo;</td><td>Đối chiếu với <strong>Luật Sở hữu trí tuệ Việt Nam</strong> và bổ sung giải pháp sử dụng công cụ mã nguồn mở.</td></tr>' +
        '</tbody></table></div></div>',
      labHtml:
        '<div class="minilab-shell"><div class="minilab-header"><div><span class="minilab-badge">PHÒNG THU THỬ · TRACK 06</span><h4 class="minilab-title">6 THẺ LẬT 3D &mdash; BỘ NGUYÊN TẮC SỬ DỤNG AI CÓ TRÁCH NHIỆM</h4><p class="minilab-sub">Bấm vào từng thẻ bên dưới để lật 3D 180&deg; và đọc chi tiết từng nguyên tắc đạo đức AI mà em cam kết thực hiện.</p></div><button type="button" class="win-act-btn inline-icon-wrap" data-b6-flip-all="open">' + SVG_RESET + '<span>Lật tất cả thẻ</span></button></div>' +
        '<div class="ethics-flip-grid" data-b6-grid></div></div>',
      bindLab: function (container) {
        const grid = container.querySelector('[data-b6-grid]');
        if (grid) {
          grid.innerHTML = BAI6_PRINCIPLES.map(function (p) {
            return '<button type="button" class="ethics-flip-card" aria-pressed="false"><div class="ethics-flip-inner"><div class="ethics-face ethics-face-front"><span class="ethics-num">' + p.num + '</span><span class="ethics-front-title">' + escapeHtml(p.title) + '</span><span class="ethics-flip-hint inline-icon-wrap"><span>Bấm để lật xem</span>' + SVG_RESET + '</span></div><div class="ethics-face ethics-face-back"><p class="ethics-back-text">' + escapeHtml(p.desc) + '</p><span class="ethics-back-ref">' + escapeHtml(p.ref) + '</span></div></div></button>';
          }).join('');
        }
        container.addEventListener('click', function (ev) {
          const flipAllBtn = ev.target.closest('[data-b6-flip-all]');
          if (flipAllBtn) {
            const shouldFlip = flipAllBtn.getAttribute('data-b6-flip-all') === 'open';
            Array.from(container.querySelectorAll('.ethics-flip-card')).forEach(function (card) {
              card.classList.toggle('is-flipped', shouldFlip);
              card.setAttribute('aria-pressed', String(shouldFlip));
            });
            flipAllBtn.setAttribute('data-b6-flip-all', shouldFlip ? 'close' : 'open');
            flipAllBtn.innerHTML = (shouldFlip ? SVG_RESTORE : SVG_RESET) + '<span>' + (shouldFlip ? 'Úp lại tất cả thẻ' : 'Lật tất cả thẻ') + '</span>';
            return;
          }
          const card = ev.target.closest('.ethics-flip-card');
          if (!card) return;
          const flipped = card.classList.toggle('is-flipped');
          card.setAttribute('aria-pressed', String(flipped));
        });
      }
    }
  ];

  /* =======================================================================
     6. PDF.JS CANVAS VIEWER CHO TAB 04 (BẢN THU GỐC)
     ======================================================================= */
  function destroyActivePdfSession() {
    if (!activePdfSession) return;
    activePdfSession.cancelled = true;
    if (activePdfSession.loadingTask && typeof activePdfSession.loadingTask.destroy === 'function') {
      try { activePdfSession.loadingTask.destroy(); } catch (e) {}
    }
    if (activePdfSession.pdfDoc && typeof activePdfSession.pdfDoc.destroy === 'function') {
      try { activePdfSession.pdfDoc.destroy(); } catch (e) {}
    }
    activePdfSession = null;
  }

  function activateFallbackIframe(previewBox, reasonText) {
    const stage = previewBox.querySelector('.pdf-canvas-stage');
    const frame = previewBox.querySelector('iframe[data-pdf-src]');
    Array.from(previewBox.querySelectorAll('[data-pdf-zoom]')).forEach(function (b) { b.hidden = true; });
    if (stage) stage.hidden = true;
    if (frame) {
      frame.hidden = false;
      const pdfUrl = frame.getAttribute('data-pdf-src');
      if (pdfUrl && !frame.getAttribute('src')) frame.src = pdfUrl + '#view=FitH';
    }
    const countEl = previewBox.querySelector('.pdf-page-count');
    if (countEl && reasonText) countEl.textContent = reasonText;
  }

  function updatePdfZoomButtons(session) {
    if (!session || !session.previewBox) return;
    const fitBtn = session.previewBox.querySelector('[data-pdf-zoom="fit"]');
    const outBtn = session.previewBox.querySelector('[data-pdf-zoom="out"]');
    const inBtn = session.previewBox.querySelector('[data-pdf-zoom="in"]');
    if (fitBtn) fitBtn.textContent = Math.abs(session.zoomFactor - 1) < 0.01 ? 'Vừa khung' : Math.round(session.zoomFactor * 100) + '%';
    if (outBtn) outBtn.disabled = session.zoomFactor <= 0.65;
    if (inBtn) inBtn.disabled = session.zoomFactor >= 2.15;
  }

  function renderPdfPages(session) {
    if (!session || session.cancelled || !session.pdfDoc) return;
    const renderId = ++session.renderId;
    const pagesContainer = session.pagesContainer;
    const statusEl = session.statusEl;
    const stage = session.stage;
    const totalPages = session.pdfDoc.numPages;

    pagesContainer.innerHTML = '';
    updatePdfZoomButtons(session);
    const availableWidth = Math.max(240, stage.clientWidth - 28);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    if (statusEl) { statusEl.hidden = false; statusEl.textContent = 'Đang hiển thị trang 1 / ' + totalPages + '...'; }

    let chain = Promise.resolve();
    for (let pageNum = 1; pageNum <= totalPages; pageNum += 1) {
      (function (num) {
        chain = chain.then(function () {
          if (session.cancelled || session.renderId !== renderId) return;
          return session.pdfDoc.getPage(num).then(function (page) {
            if (session.cancelled || session.renderId !== renderId) return;
            const unscaled = page.getViewport({ scale: 1 });
            const cssScale = Math.max(0.35, (availableWidth / unscaled.width) * session.zoomFactor);
            const cssViewport = page.getViewport({ scale: cssScale });
            const renderViewport = page.getViewport({ scale: cssScale * dpr });

            const pageWrap = document.createElement('div');
            pageWrap.className = 'pdf-page-wrap';
            const canvas = document.createElement('canvas');
            canvas.className = 'pdf-page-canvas';
            canvas.width = Math.max(1, Math.floor(renderViewport.width));
            canvas.height = Math.max(1, Math.floor(renderViewport.height));
            canvas.style.width = Math.round(cssViewport.width) + 'px';
            canvas.style.height = Math.round(cssViewport.height) + 'px';

            const pageLabel = document.createElement('span');
            pageLabel.className = 'pdf-page-label';
            pageLabel.textContent = 'Trang ' + num + ' / ' + totalPages;
            pageWrap.appendChild(canvas);
            pageWrap.appendChild(pageLabel);
            pagesContainer.appendChild(pageWrap);

            const ctx2d = canvas.getContext('2d', { alpha: false });
            if (!ctx2d) return;
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.fillRect(0, 0, canvas.width, canvas.height);

            return page.render({ canvasContext: ctx2d, viewport: renderViewport }).promise.then(function () {
              if (session.cancelled || session.renderId !== renderId) return;
              if (statusEl) {
                if (num < totalPages) statusEl.textContent = 'Đã hiển thị ' + num + ' / ' + totalPages + ' trang...';
                else statusEl.hidden = true;
              }
            });
          });
        });
      })(pageNum);
    }
    chain.catch(function () {
      if (!session.cancelled && session.renderId === renderId) activateFallbackIframe(session.previewBox, 'Trình xem dự phòng');
    });
  }

  function mountPdfViewer(previewBox) {
    if (!previewBox) return;
    const frame = previewBox.querySelector('iframe[data-pdf-src]');
    const pdfUrl = frame ? frame.getAttribute('data-pdf-src') : '';
    if (!pdfUrl) return;

    const countEl = previewBox.querySelector('.pdf-page-count');
    const stage = previewBox.querySelector('.pdf-canvas-stage');
    const statusEl = previewBox.querySelector('.pdf-status-banner');
    const pagesContainer = previewBox.querySelector('.pdf-pages-container');

    if (!window.pdfjsLib || typeof window.pdfjsLib.getDocument !== 'function') {
      activateFallbackIframe(previewBox, 'Trình xem dự phòng');
      return;
    }
    if (window.pdfjsLib.GlobalWorkerOptions && !window.pdfjsLib.GlobalWorkerOptions.workerSrc) {
      window.pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS_WORKER_SRC;
    }

    const session = { previewBox: previewBox, stage: stage, statusEl: statusEl, pagesContainer: pagesContainer, countEl: countEl, pdfUrl: pdfUrl, zoomFactor: 1.0, renderId: 0, cancelled: false, loadingTask: null, pdfDoc: null };
    activePdfSession = session;

    try {
      const loadingTask = window.pdfjsLib.getDocument({ url: pdfUrl, cMapUrl: 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/cmaps/', cMapPacked: true });
      session.loadingTask = loadingTask;
      loadingTask.promise.then(function (pdfDoc) {
        if (session.cancelled) { if (typeof pdfDoc.destroy === 'function') pdfDoc.destroy(); return; }
        session.pdfDoc = pdfDoc;
        if (countEl) countEl.textContent = pdfDoc.numPages + ' trang';
        renderPdfPages(session);
      }).catch(function () {
        if (!session.cancelled) activateFallbackIframe(previewBox, 'Trình xem dự phòng');
      });
    } catch (err) {
      activateFallbackIframe(previewBox, 'Trình xem dự phòng');
    }
  }

  function buildPdfTabHtml(trackIdx) {
    const meta = TRACKS_META[trackIdx];
    const largeHint = trackIdx === 4
      ? '<p style="font-size:0.78rem;color:var(--ink-muted);margin-bottom:10px;">Lưu ý: Tệp <strong>BAI5.pdf</strong> có dung lượng lớn (13.34 MB), thầy cô có thể bấm <strong>&ldquo;Mở tab mới&rdquo;</strong> để xem nhanh hơn.</p>'
      : '';
    return (
      '<div class="m-section-block">' +
        '<h4><span class="step-num">4</span> KHU VỰC ĐÍNH KÈM SẢN PHẨM (' + meta.file.toUpperCase() + ')</h4>' +
        '<div class="assignment-file-item">' +
          '<div class="file-item-info"><span class="file-type-chip">PDF</span><div class="file-item-text"><strong>' + meta.file + '</strong><span class="file-item-sub">Tài liệu PDF &middot; ' + meta.size + ' &middot; <code>' + meta.path + '</code></span></div></div>' +
          '<div class="file-item-actions"><a href="' + meta.path + '" target="_blank" rel="noopener" class="attach-btn attach-preview-primary">Mở tab mới</a><a href="' + meta.path + '" download="' + meta.file + '" class="attach-btn">Tải xuống PDF</a></div>' +
        '</div>' +
        largeHint +
        '<div class="inline-pdf-preview">' +
          '<div class="inline-preview-bar">' +
            '<div class="pdf-toolbar-left"><span>Trình xem trực tiếp: ' + meta.file + '</span><span class="pdf-page-count">Đang tải...</span></div>' +
            '<div class="pdf-toolbar-controls"><button type="button" class="pdf-tool-btn" data-pdf-zoom="out" aria-label="Thu nhỏ">&minus;</button><button type="button" class="pdf-tool-btn" data-pdf-zoom="fit">Vừa khung</button><button type="button" class="pdf-tool-btn" data-pdf-zoom="in" aria-label="Phóng to">+</button><button type="button" class="inline-preview-close" data-toggle-preview="true">Thu gọn</button></div>' +
          '</div>' +
          '<div class="pdf-canvas-stage"><div class="pdf-status-banner">Đang tải tài liệu PDF...</div><div class="pdf-pages-container"></div></div>' +
          '<iframe class="inline-preview-frame" data-pdf-src="' + meta.path + '" title="Xem trực tiếp ' + meta.file + '" hidden></iframe>' +
        '</div>' +
      '</div>'
    );
  }

  /* =======================================================================
     7. SPLIT-SCREEN TRACKLIST CONTROLLER (PAGE 3)
     ======================================================================= */
  function syncStageTabs(tabName) {
    stageTabBtns.forEach(function (btn) {
      btn.classList.remove('is-active');
      btn.setAttribute('aria-selected', 'false');
    });
    const activeBtn = stageTabBtns.find(function (btn) { return btn.getAttribute('data-stage-tab') === tabName; });
    if (activeBtn) {
      activeBtn.classList.add('is-active');
      activeBtn.setAttribute('aria-selected', 'true');
    }
  }

  function renderStageTab(trackIdx, tabName) {
    const data = ASSIGNMENTS_DATA[trackIdx];
    if (!data || !stageBody) return;
    destroyActivePdfSession();
    activeStageTab = tabName;
    syncStageTabs(tabName);

    const panel = document.createElement('div');
    if (tabName === 'overview') {
      panel.innerHTML = data.overviewHtml;
      stageBody.innerHTML = ''; stageBody.appendChild(panel);
    } else if (tabName === 'details') {
      panel.innerHTML = data.detailsHtml;
      stageBody.innerHTML = ''; stageBody.appendChild(panel);
    } else if (tabName === 'lab') {
      panel.innerHTML = data.labHtml;
      stageBody.innerHTML = ''; stageBody.appendChild(panel);
      if (typeof data.bindLab === 'function') data.bindLab(panel);
    } else if (tabName === 'pdf') {
      panel.innerHTML = buildPdfTabHtml(trackIdx);
      stageBody.innerHTML = ''; stageBody.appendChild(panel);
      const previewBox = stageBody.querySelector('.inline-pdf-preview');
      if (previewBox) window.requestAnimationFrame(function () { mountPdfViewer(previewBox); });
    }
    stageBody.scrollTop = 0;
  }

  function selectTrack(idx, resetToOverview) {
    if (idx < 0 || idx >= TRACKS_META.length) return;
    const shouldAnimateSwap = hasInitializedTrack && !prefersReducedMotion;
    hasInitializedTrack = true;
    activeTrackIdx = idx;
    const meta = TRACKS_META[idx];

    trackRows.forEach(function (row) {
      row.classList.toggle('is-active', parseInt(row.getAttribute('data-track-index') || '-1', 10) === idx);
    });

    if (shouldAnimateSwap && stageVinylSpin) {
      stageVinylSpin.classList.add('is-swapping');
      window.setTimeout(function () {
        stageVinylSpin.innerHTML = '<span>' + meta.num + '</span>';
        stageVinylSpin.classList.remove('is-swapping');
      }, 150);
    } else if (stageVinylSpin) {
      stageVinylSpin.innerHTML = '<span>' + meta.num + '</span>';
    }

    if (stageTrackBadge) stageTrackBadge.textContent = 'TRACK ' + meta.num + ' · ' + meta.section + ' · ' + meta.file.toUpperCase();
    if (stageTrackTitle) stageTrackTitle.textContent = meta.title;
    if (trackPrevBtn) trackPrevBtn.disabled = idx === 0;
    if (trackNextBtn) trackNextBtn.disabled = idx === TRACKS_META.length - 1;

    updateNowPlayingLabel();
    renderStageTab(idx, resetToOverview ? 'overview' : activeStageTab);
    if (shouldAnimateSwap && stageBody) {
      stageBody.classList.remove('is-swapping');
      void stageBody.offsetWidth;
      stageBody.classList.add('is-swapping');
    }
  }

  trackRows.forEach(function (row) {
    row.addEventListener('click', function () {
      const idx = parseInt(row.getAttribute('data-track-index') || '0', 10);
      selectTrack(idx, true);
    });
  });

  if (stageTabsBar) {
    stageTabsBar.addEventListener('click', function (ev) {
      const btn = ev.target.closest('[data-stage-tab]');
      if (!btn) return;
      const nextTab = btn.getAttribute('data-stage-tab');
      if (nextTab && nextTab !== activeStageTab) renderStageTab(activeTrackIdx, nextTab);
    });
  }

  if (trackPrevBtn) {
    trackPrevBtn.addEventListener('click', function () {
      if (activeTrackIdx > 0) {
        if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
        selectTrack(activeTrackIdx - 1, true);
      }
    });
  }
  if (trackNextBtn) {
    trackNextBtn.addEventListener('click', function () {
      if (activeTrackIdx < TRACKS_META.length - 1) {
        if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
        selectTrack(activeTrackIdx + 1, true);
      }
    });
  }

  function toggleTrackFullscreen(forceState) {
    if (!nowSpinningStage) return;
    isFullscreenTrack = typeof forceState === 'boolean' ? forceState : !isFullscreenTrack;
    nowSpinningStage.classList.toggle('is-fullscreen', isFullscreenTrack);
    document.body.classList.toggle('track-fullscreen', isFullscreenTrack);
    if (trackFullscreenBtn) trackFullscreenBtn.setAttribute('aria-expanded', String(isFullscreenTrack));
    if (trackFullscreenLabel) trackFullscreenLabel.textContent = isFullscreenTrack ? 'Thu gọn cửa sổ' : 'Mở toàn màn hình';
    syncCatVisibility();
    if (activePdfSession && activePdfSession.pdfDoc) {
      window.setTimeout(function () { if (activePdfSession && activePdfSession.pdfDoc) renderPdfPages(activePdfSession); }, 120);
    }
  }

  if (trackFullscreenBtn) trackFullscreenBtn.addEventListener('click', function () { toggleTrackFullscreen(); });

  if (stageBody) {
    stageBody.addEventListener('click', function (ev) {
      const zoomBtn = ev.target.closest('[data-pdf-zoom]');
      if (zoomBtn && activePdfSession && activePdfSession.pdfDoc) {
        const mode = zoomBtn.getAttribute('data-pdf-zoom');
        if (mode === 'in') activePdfSession.zoomFactor = Math.min(2.2, +(activePdfSession.zoomFactor + 0.25).toFixed(2));
        else if (mode === 'out') activePdfSession.zoomFactor = Math.max(0.6, +(activePdfSession.zoomFactor - 0.25).toFixed(2));
        else if (mode === 'fit') activePdfSession.zoomFactor = 1.0;
        renderPdfPages(activePdfSession);
        return;
      }
      const toggleBtn = ev.target.closest('[data-toggle-preview]');
      if (toggleBtn) {
        const previewBox = toggleBtn.closest('.inline-pdf-preview');
        if (!previewBox) return;
        const collapsed = previewBox.classList.toggle('is-collapsed');
        toggleBtn.textContent = collapsed ? 'Hiện trình xem PDF' : 'Thu gọn';
      }
    });
  }

  // Nạp sẵn bản tóm tắt 6 bài cho chế độ in PDF A4
  if (printOnlySummary) {
    printOnlySummary.innerHTML =
      '<h2 style="font-family:var(--font-serif);margin-bottom:10px;">06 BÀI TẬP THÀNH PHẦN (VNU1001 K70 13)</h2>' +
      TRACKS_META.map(function (m) {
        return '<div class="studio-card" style="margin-bottom:10px;"><strong>TRACK ' + m.num + ' (' + m.section + ' · ' + m.file + ' · ' + m.size + '): ' + m.title + '</strong><p style="margin-top:4px;font-size:0.9rem;">' + m.summary + '</p></div>';
      }).join('');
  }

  selectTrack(0, true);

  /* =======================================================================
     8. OUTRO: RADAR <-> FADER SYNC, 3D CUBE, TIMELINE JUMP & REPLAY CONFETTI
     ======================================================================= */
  function setActiveRadarAxis(axisIdx) {
    let matchedNode = null;
    radarNodes.forEach(function (n) {
      const match = n.getAttribute('data-axis') === String(axisIdx);
      n.classList.toggle('is-active', match);
      if (match) matchedNode = n;
    });
    radarLabels.forEach(function (l) { l.classList.toggle('is-active', l.getAttribute('data-axis-label') === String(axisIdx)); });
    faderItems.forEach(function (f) { f.classList.toggle('is-radar-linked', f.getAttribute('data-skill-axis') === String(axisIdx)); });
    if (matchedNode) {
      if (radarTipBadge) radarTipBadge.textContent = matchedNode.getAttribute('data-lesson') || '';
      if (radarTipTitle) radarTipTitle.textContent = matchedNode.getAttribute('data-skill') || '';
      if (radarTipDesc) radarTipDesc.textContent = matchedNode.getAttribute('data-desc') || '';
    }
  }

  radarNodes.forEach(function (node) {
    const idx = node.getAttribute('data-axis');
    node.addEventListener('mouseenter', function () { setActiveRadarAxis(idx); });
    node.addEventListener('focus', function () { setActiveRadarAxis(idx); });
    node.addEventListener('click', function () { setActiveRadarAxis(idx); });
  });
  faderItems.forEach(function (item) {
    const idx = item.getAttribute('data-skill-axis');
    item.addEventListener('mouseenter', function () { setActiveRadarAxis(idx); });
    item.addEventListener('click', function () { setActiveRadarAxis(idx); });
  });
  if (radarNodes.length > 0) setActiveRadarAxis('0');

  // Khối Album Tri Thức 3D
  if (cube3dStage && knowledgeCube) {
    const FACE_ROTATIONS = [
      { x: -12, y: 18 }, { x: -10, y: -90 }, { x: -10, y: -180 },
      { x: -10, y: 90 }, { x: -90, y: 0 }, { x: 90, y: 0 }
    ];
    const c3d = { rotX: -12, rotY: 18, targetX: -12, targetY: 18, velX: 0, velY: 0, isDragging: false, snapping: false, pointerId: null, lastX: 0, lastY: 0, rafId: 0 };

    function applyCubeTransform() {
      knowledgeCube.style.transform = 'rotateX(' + c3d.rotX.toFixed(2) + 'deg) rotateY(' + c3d.rotY.toFixed(2) + 'deg)';
    }
    function stepCube() {
      if (c3d.isDragging) { c3d.rafId = 0; return; }
      if (c3d.snapping) {
        const dx = c3d.targetX - c3d.rotX; const dy = c3d.targetY - c3d.rotY;
        c3d.rotX += dx * 0.14; c3d.rotY += dy * 0.14; applyCubeTransform();
        if (Math.abs(dx) < 0.15 && Math.abs(dy) < 0.15) {
          c3d.rotX = c3d.targetX; c3d.rotY = c3d.targetY; c3d.snapping = false; applyCubeTransform(); c3d.rafId = 0; return;
        }
        c3d.rafId = window.requestAnimationFrame(stepCube); return;
      }
      if (Math.abs(c3d.velX) > 0.06 || Math.abs(c3d.velY) > 0.06) {
        c3d.rotX += c3d.velX; c3d.rotY += c3d.velY; c3d.velX *= 0.92; c3d.velY *= 0.92;
        applyCubeTransform(); c3d.rafId = window.requestAnimationFrame(stepCube);
      } else { c3d.rafId = 0; }
    }
    function startCubeRaf() { if (!c3d.rafId) c3d.rafId = window.requestAnimationFrame(stepCube); }
    applyCubeTransform();

    cubeFaceBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const idx = parseInt(btn.getAttribute('data-cube-face') || '0', 10);
        const preset = FACE_ROTATIONS[idx] || FACE_ROTATIONS[0];
        cubeFaceBtns.forEach(function (b) { b.classList.toggle('is-active', b === btn); });
        c3d.targetX = preset.x; c3d.targetY = preset.y; c3d.velX = 0; c3d.velY = 0;
        if (prefersReducedMotion) { c3d.rotX = preset.x; c3d.rotY = preset.y; applyCubeTransform(); }
        else { c3d.snapping = true; startCubeRaf(); }
      });
    });

    cube3dStage.addEventListener('pointerdown', function (ev) {
      if (ev.button !== undefined && ev.button !== 0) return;
      c3d.isDragging = true; c3d.snapping = false; c3d.velX = 0; c3d.velY = 0;
      c3d.pointerId = ev.pointerId; c3d.lastX = ev.clientX; c3d.lastY = ev.clientY;
      cube3dStage.classList.add('is-dragging');
      if (cube3dStage.setPointerCapture) { try { cube3dStage.setPointerCapture(ev.pointerId); } catch (e) {} }
    });
    cube3dStage.addEventListener('pointermove', function (ev) {
      if (!c3d.isDragging || ev.pointerId !== c3d.pointerId) return;
      const dx = ev.clientX - c3d.lastX; const dy = ev.clientY - c3d.lastY;
      c3d.lastX = ev.clientX; c3d.lastY = ev.clientY;
      c3d.rotY += dx * 0.6; c3d.rotX -= dy * 0.55; c3d.velY = dx * 0.45; c3d.velX = -dy * 0.4;
      applyCubeTransform();
    });
    function endCubeDrag(ev) {
      if (!c3d.isDragging) return;
      if (ev && c3d.pointerId !== null && ev.pointerId !== c3d.pointerId) return;
      c3d.isDragging = false; cube3dStage.classList.remove('is-dragging');
      if (cube3dStage.releasePointerCapture && c3d.pointerId !== null) { try { cube3dStage.releasePointerCapture(c3d.pointerId); } catch (e) {} }
      c3d.pointerId = null;
      if (!prefersReducedMotion) startCubeRaf();
    }
    cube3dStage.addEventListener('pointerup', endCubeDrag);
    cube3dStage.addEventListener('pointercancel', endCubeDrag);
  }

  // Bấm mốc lộ trình ở Outro -> nhảy thẳng sang đúng Track ở Trang 3 (TRACKLIST)
  jumpTrackBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const idx = parseInt(btn.getAttribute('data-jump-track') || '0', 10);
      selectTrack(idx, true);
      switchView('tracklist', true);
    });
  });

  // Nút REPLAY ALBUM · THE END -> bắn pháo giấy + nốt nhạc
  if (theEndBtn && confettiCanvas) {
    const particles = [];
    let cRaf = 0;
    function resizeConfetti() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      confettiCanvas.width = Math.floor(window.innerWidth * dpr);
      confettiCanvas.height = Math.floor(window.innerHeight * dpr);
      const ctx = confettiCanvas.getContext('2d');
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resizeConfetti();
    window.addEventListener('resize', resizeConfetti, { passive: true });

    function stepConfetti() {
      const ctx = confettiCanvas.getContext('2d');
      if (!ctx) return;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      for (let i = particles.length - 1; i >= 0; i -= 1) {
        const p = particles[i];
        p.x += p.vx; p.y += p.vy; p.vy += p.gravity; p.vx *= 0.985; p.rot += p.vRot; p.life -= 1;
        if (p.life <= 0) { particles.splice(i, 1); continue; }
        ctx.save();
        ctx.globalAlpha = Math.min(1, p.life / 24);
        ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.fillStyle = p.color;
        if (p.kind === 'ring') {
          p.r += p.vr;
          ctx.beginPath();
          ctx.arc(0, 0, p.r, 0, Math.PI * 2);
          ctx.strokeStyle = p.color;
          ctx.lineWidth = 2.4;
          ctx.stroke();
        } else if (p.kind === 'note') {
          ctx.font = '700 ' + Math.round(p.size * 1.9) + 'px Georgia, serif';
          ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(p.glyph, 0, 0);
        } else {
          ctx.fillRect(-p.size * 0.6, -p.size * 0.35, p.size * 1.2, p.size * 0.7);
        }
        ctx.restore();
      }
      if (particles.length > 0) cRaf = window.requestAnimationFrame(stepConfetti);
      else { ctx.clearRect(0, 0, window.innerWidth, window.innerHeight); cRaf = 0; }
    }

    theEndBtn.addEventListener('click', function () {
      const rect = theEndBtn.getBoundingClientRect();
      if (!prefersReducedMotion) {
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const colors = ['#E11D48', '#FB7185', '#111113', '#A1A1AA', '#F4F4F5'];
        const glyphs = ['♪', '♫', '✦'];
        // 2 vòng sóng âm lan tỏa toàn màn hình
        particles.push({ x: cx, y: cy, vx: 0, vy: 0, gravity: 0, size: 10, rot: 0, vRot: 0, color: '#E11D48', kind: 'ring', r: 16, vr: 14, life: 44 });
        particles.push({ x: cx, y: cy, vx: 0, vy: 0, gravity: 0, size: 10, rot: 0, vRot: 0, color: '#FB7185', kind: 'ring', r: 4, vr: 10, life: 54 });
        for (let i = 0; i < 48; i += 1) {
          const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.7;
          const speed = 4.6 + Math.random() * 6.4;
          particles.push({
            x: cx + (Math.random() - 0.5) * 32,
            y: cy,
            vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed - 1.4,
            gravity: 0.15 + Math.random() * 0.07, size: 7 + Math.random() * 4.5,
            rot: Math.random() * Math.PI * 2, vRot: (Math.random() - 0.5) * 0.16,
            color: colors[i % colors.length], kind: i % 3 === 0 ? 'note' : 'ribbon',
            glyph: glyphs[i % glyphs.length], life: 68 + Math.floor(Math.random() * 28)
          });
        }
        if (!cRaf) cRaf = window.requestAnimationFrame(stepConfetti);
      }
      triggerCatHop();
      if (theEndMessage) theEndMessage.textContent = 'Chúc Records · Album VNU1001 khép lại — Em cảm ơn thầy cô đã lắng nghe!';
    });
  }

  /* =======================================================================
     9A. LIVE AUDIO WAVEFORM CANVAS NỀN (ĐỒNG BỘ isPlaying & 33⅓/45 RPM)
     ======================================================================= */
  if (!prefersReducedMotion && ambientWaveCanvas) {
    const wCtx = ambientWaveCanvas.getContext('2d');
    let wavePhase = 0;
    let currentAmp = 0;

    function resizeWaveCanvas() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      ambientWaveCanvas.width = Math.floor(window.innerWidth * dpr);
      ambientWaveCanvas.height = Math.floor(window.innerHeight * dpr);
      if (wCtx) wCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resizeWaveCanvas();
    window.addEventListener('resize', resizeWaveCanvas, { passive: true });

    function drawAmbientWave() {
      if (wCtx && !document.hidden) {
        const w = window.innerWidth;
        const h = window.innerHeight;
        const targetAmp = isPlaying ? (currentRpm === 45 ? 30 : 19) : 0;
        currentAmp += (targetAmp - currentAmp) * 0.06;
        wavePhase += isPlaying ? (currentRpm === 45 ? 0.075 : 0.042) : 0.006;

        wCtx.clearRect(0, 0, w, h);
        const isNight = document.documentElement.getAttribute('data-theme') === 'night';
        const baseY = h * 0.78;

        // Sóng chính (Đỏ Cherry tinh tế)
        wCtx.beginPath();
        for (let x = 0; x <= w; x += 6) {
          const y = baseY + Math.sin(x * 0.0085 + wavePhase) * currentAmp + Math.sin(x * 0.019 - wavePhase * 1.4) * (currentAmp * 0.42);
          if (x === 0) wCtx.moveTo(x, y);
          else wCtx.lineTo(x, y);
        }
        wCtx.strokeStyle = isNight ? 'rgba(251, 113, 133, 0.28)' : 'rgba(225, 29, 72, 0.22)';
        wCtx.lineWidth = 1.6;
        wCtx.stroke();

        // Sóng phụ hòa âm (Monochrome nhẹ)
        wCtx.beginPath();
        for (let x = 0; x <= w; x += 8) {
          const y = baseY + 14 + Math.cos(x * 0.0065 - wavePhase * 0.85) * (currentAmp * 0.65);
          if (x === 0) wCtx.moveTo(x, y);
          else wCtx.lineTo(x, y);
        }
        wCtx.strokeStyle = isNight ? 'rgba(244, 244, 245, 0.1)' : 'rgba(17, 17, 19, 0.09)';
        wCtx.lineWidth = 1.2;
        wCtx.stroke();
      }
      window.requestAnimationFrame(drawAmbientWave);
    }
    window.requestAnimationFrame(drawAmbientWave);
  }

  /* =======================================================================
     9B. HIỆU ỨNG CON TRỎ ÂM THANH (NỐT NHẠC + VẠCH SÓNG + CLICK ACOUSTIC RIPPLE)
     ======================================================================= */
  if (!prefersReducedMotion && cursorCanvas) {
    const ctx = cursorCanvas.getContext('2d');
    const sparkles = [];
    const ripples = [];
    let lastX = -100;
    let lastY = -100;
    let sRaf = 0;

    function resizeSparkleCanvas() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cursorCanvas.width = Math.floor(window.innerWidth * dpr);
      cursorCanvas.height = Math.floor(window.innerHeight * dpr);
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resizeSparkleCanvas();
    window.addEventListener('resize', resizeSparkleCanvas, { passive: true });

    function getCursorPalette() {
      const isNight = document.documentElement.getAttribute('data-theme') === 'night';
      return isNight
        ? ['#FB7185', '#F43F5E', '#F4F4F5', '#A1A1AA']
        : ['#E11D48', '#BE123C', '#111113', '#52525B'];
    }

    function spawnSparkle(x, y) {
      if (sparkles.length >= 65) sparkles.shift();
      const palette = getCursorPalette();
      const roll = Math.random();
      sparkles.push({
        x: x + (Math.random() - 0.5) * 8,
        y: y + (Math.random() - 0.5) * 8,
        vx: (Math.random() - 0.5) * 0.8,
        vy: -0.35 - Math.random() * 0.55,
        size: 4.2 + Math.random() * 3.5,
        alpha: 0.92,
        decay: 0.024 + Math.random() * 0.012,
        kind: roll < 0.42 ? 'note' : roll < 0.72 ? 'bar' : 'star',
        glyph: Math.random() < 0.5 ? '♪' : '♫',
        color: palette[Math.floor(Math.random() * palette.length)]
      });
    }

    function spawnAcousticRipple(x, y) {
      const isNight = document.documentElement.getAttribute('data-theme') === 'night';
      const accent = isNight ? '#FB7185' : '#E11D48';
      ripples.push({ x: x, y: y, r: 4, vr: 3.4, alpha: 0.72, color: accent });
      ripples.push({ x: x, y: y, r: 1, vr: 2.2, alpha: 0.45, color: isNight ? '#F4F4F5' : '#111113' });
      if (!sRaf) sRaf = window.requestAnimationFrame(stepSparkles);
    }

    function stepSparkles() {
      if (!ctx) return;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      for (let r = ripples.length - 1; r >= 0; r -= 1) {
        const rp = ripples[r];
        rp.r += rp.vr;
        rp.alpha -= 0.025;
        if (rp.alpha <= 0.02) { ripples.splice(r, 1); continue; }
        ctx.save();
        ctx.globalAlpha = rp.alpha;
        ctx.strokeStyle = rp.color;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      for (let i = sparkles.length - 1; i >= 0; i -= 1) {
        const p = sparkles[i];
        p.x += p.vx; p.y += p.vy; p.alpha -= p.decay;
        if (p.alpha <= 0.02) { sparkles.splice(i, 1); continue; }
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        if (p.kind === 'note') {
          ctx.font = '700 ' + Math.round(p.size * 2.1) + 'px "Be Vietnam Pro", sans-serif';
          ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillText(p.glyph, 0, 0);
        } else if (p.kind === 'bar') {
          ctx.fillRect(-1.2, -p.size, 2.4, p.size * 2);
        } else {
          ctx.beginPath();
          const rOut = p.size; const rIn = p.size * 0.3;
          for (let k = 0; k < 8; k += 1) {
            const rad = k % 2 === 0 ? rOut : rIn;
            const a = (k * Math.PI) / 4;
            if (k === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
            else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
          }
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      }

      if (sparkles.length > 0 || ripples.length > 0) sRaf = window.requestAnimationFrame(stepSparkles);
      else sRaf = 0;
    }

    window.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch') return;
      if (Math.hypot(e.clientX - lastX, e.clientY - lastY) >= 16) {
        spawnSparkle(e.clientX, e.clientY);
        lastX = e.clientX;
        lastY = e.clientY;
        if (!sRaf) sRaf = window.requestAnimationFrame(stepSparkles);
      }
    }, { passive: true });

    window.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'touch') return;
      spawnAcousticRipple(e.clientX, e.clientY);
    }, { passive: true });
  }

  /* =======================================================================
     10. MÈO PHÒNG THU ĐEO TAI NGHE + QR MODAL + XUẤT PDF
     ======================================================================= */
  const CAT_DIALOGUES = {
    'ban-dia': 'Bấm Phát Album hoặc gạt tốc độ 33⅓ / 45 RPM để nghe đĩa than của em nhé!',
    booklet: 'Kéo giữ thẻ bìa đĩa 3D để xoay 360 độ, hoặc bấm chuyển 2 tab Liner Notes bên phải.',
    tracklist: 'Chọn từng Track bên trái để nghe ngay 4 tab bên phải, hoặc bấm Mở toàn màn hình.',
    outro: 'Thử rê chuột lên bàn trộn Fader và xoay Khối Album Tri Thức 3D nhé!'
  };

  function syncCatVisibility() {
    if (!catMascot) return;
    const qrOpen = qrModal && !qrModal.hidden;
    const hide = Boolean(isFullscreenTrack || qrOpen || isInteractingWithSleeve3d);
    catMascot.classList.toggle('is-hidden-for-ui', hide);
    if (hide) hideCatSpeech();
  }

  function hideCatSpeech() {
    if (catSpeechBubble) catSpeechBubble.hidden = true;
    window.clearTimeout(catBubbleTimer);
  }

  function triggerCatHop() {
    if (!catHopper || prefersReducedMotion) return;
    catHopper.classList.remove('is-hopping');
    void catHopper.offsetWidth;
    catHopper.classList.add('is-hopping');
  }

  if (catTrigger && catSpeechBubble && catSpeechText) {
    catTrigger.addEventListener('click', function () {
      triggerCatHop();
      catSpeechText.textContent = CAT_DIALOGUES[currentView] || CAT_DIALOGUES['ban-dia'];
      catSpeechBubble.hidden = false;
      window.clearTimeout(catBubbleTimer);
      catBubbleTimer = window.setTimeout(hideCatSpeech, 4500);
    });
  }

  if (!prefersReducedMotion && catMascot && catPupilLeft && catPupilRight) {
    window.addEventListener('pointermove', function (ev) {
      if (ev.pointerType === 'touch' || catMascot.classList.contains('is-hidden-for-ui')) return;
      const rect = catMascot.getBoundingClientRect();
      const angle = Math.atan2(ev.clientY - (rect.top + rect.height / 2), ev.clientX - (rect.left + rect.width / 2));
      const tx = (Math.cos(angle) * 2.2).toFixed(2);
      const ty = (Math.sin(angle) * 2.0).toFixed(2);
      catPupilLeft.setAttribute('transform', 'translate(' + tx + ',' + ty + ')');
      catPupilRight.setAttribute('transform', 'translate(' + tx + ',' + ty + ')');
    }, { passive: true });
  }

  let qrRendered = false;
  let copyResetTimer = null;

  function renderRealQrCode() {
    if (qrRendered || !qrCodeMount) return;
    if (typeof window.qrcode === 'function') {
      try {
        const qr = window.qrcode(0, 'M');
        qr.addData(PORTFOLIO_LIVE_URL);
        qr.make();
        const count = qr.getModuleCount();
        const quiet = 2;
        const size = count + quiet * 2;
        let rects = '';
        for (let r = 0; r < count; r += 1) {
          for (let c = 0; c < count; c += 1) {
            if (qr.isDark(r, c)) rects += '<rect x="' + (c + quiet) + '" y="' + (r + quiet) + '" width="1.02" height="1.02" rx="0.18" fill="#161616" />';
          }
        }
        qrCodeMount.innerHTML = '<svg viewBox="0 0 ' + size + ' ' + size + '" xmlns="http://www.w3.org/2000/svg"><rect width="' + size + '" height="' + size + '" fill="#FFFFFF" />' + rects + '</svg>';
        qrRendered = true;
        return;
      } catch (e) {}
    }
    qrCodeMount.innerHTML = '<img src="https://api.qrserver.com/v1/create-qr-code/?size=220x220&margin=8&color=161616&bgcolor=FFFFFF&data=' + encodeURIComponent(PORTFOLIO_LIVE_URL) + '" alt="Mã QR Portfolio" />';
    qrRendered = true;
  }

  function openQrModal() {
    if (!qrModal) return;
    setMobileMenu(false);
    renderRealQrCode();
    qrModal.hidden = false;
    document.body.classList.add('modal-open');
    syncCatVisibility();
    if (qrModalClose) qrModalClose.focus();
  }

  function closeQrModal() {
    if (!qrModal || qrModal.hidden) return;
    qrModal.hidden = true;
    document.body.classList.remove('modal-open');
    syncCatVisibility();
  }

  qrButtons.forEach(function (btn) { btn.addEventListener('click', openQrModal); });
  if (qrModalClose) qrModalClose.addEventListener('click', closeQrModal);
  if (qrModal) qrModal.addEventListener('click', function (ev) { if (ev.target === qrModal) closeQrModal(); });

  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape') {
      if (qrModal && !qrModal.hidden) closeQrModal();
      else if (isFullscreenTrack) toggleTrackFullscreen(false);
    }
  });

  if (copyPortfolioLinkBtn) {
    copyPortfolioLinkBtn.addEventListener('click', function () {
      copyTextToClipboard(PORTFOLIO_LIVE_URL, function () {
        if (copyLinkBtnText) copyLinkBtnText.textContent = 'Đã sao chép!';
        window.clearTimeout(copyResetTimer);
        copyResetTimer = window.setTimeout(function () {
          if (copyLinkBtnText) copyLinkBtnText.textContent = 'Sao chép link';
        }, 2000);
      });
    });
  }

  printButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      setMobileMenu(false);
      closeQrModal();
      if (isFullscreenTrack) toggleTrackFullscreen(false);
      window.print();
    });
  });

  window.addEventListener('resize', function () {
    if (!activePdfSession || !activePdfSession.pdfDoc) return;
    window.clearTimeout(pdfResizeTimer);
    pdfResizeTimer = window.setTimeout(function () {
      if (activePdfSession && !activePdfSession.cancelled && activePdfSession.pdfDoc) renderPdfPages(activePdfSession);
    }, 220);
  }, { passive: true });

  // Khởi tạo view từ URL hash nếu có
  (function initFromHash() {
    const hash = (window.location.hash || '').replace('#', '').trim();
    if (hash && viewsByName[hash]) switchView(hash, false);
    else updateNowPlayingLabel();
  })();
})();
