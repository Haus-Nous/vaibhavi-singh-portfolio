/* ==========================================================================
   VAIBHAVI SINGH — INTERACTIVE DEMO REEL & BLUEPRINT ENGINE
   ========================================================================== */

(function () {
  'use strict';

  const projects = Array.isArray(window.PORTFOLIO_PROJECTS)
    ? window.PORTFOLIO_PROJECTS.map((p) => ({ ...p }))
    : [];

  if (!projects.length) return;

  // --- State ---
  let activeReelIndex = 0;
  let userSelectedReel = false;
  let activeReelMode = 'video'; // 'video' | 'live' | 'arch'
  let activeDrawerIndex = 0;
  let activeDrawerMode = 'video';
  let activeFilter = 'all';
  let lastTriggerEl = null;

  // --- DOM Elements ---
  const scrollProgress = document.getElementById('scroll-progress');
  const navToggle = document.getElementById('nav-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const reelViewport = document.getElementById('reel-viewport');
  const reelPlaylist = document.getElementById('reel-playlist');
  const reelTitle = document.getElementById('reel-title');
  const reelSubtitle = document.getElementById('reel-subtitle');
  const reelActiveIndex = document.getElementById('reel-active-index');
  const reelActiveStatus = document.getElementById('reel-active-status');
  const reelVideoSummary = document.getElementById('reel-video-summary');
  const reelCountEl = document.getElementById('reel-count');
  const reelLocalUpload = document.getElementById('reel-local-upload');
  const reelOpenBlueprintBtn = document.getElementById('reel-open-blueprint');
  const featuredShowcase = document.getElementById('featured-showcase');
  const systemsCardGrid = document.getElementById('systems-card-grid');

  // Drawer DOM
  const drawerBackdrop = document.getElementById('drawer-backdrop');
  const drawerEl = document.getElementById('blueprint-drawer');
  const drawerAccentStrip = document.getElementById('drawer-accent-strip');
  const drawerIndex = document.getElementById('drawer-index');
  const drawerCategory = document.getElementById('drawer-category');
  const drawerTitle = document.getElementById('drawer-title');
  const drawerSubtitle = document.getElementById('drawer-subtitle');
  const drawerMediaStage = document.getElementById('drawer-media-stage');
  const drawerSummary = document.getElementById('drawer-summary');
  const drawerSpecsGrid = document.getElementById('drawer-specs-grid');
  const drawerHighlights = document.getElementById('drawer-highlights');
  const drawerTags = document.getElementById('drawer-tags');
  const drawerExtLinks = document.getElementById('drawer-ext-links');
  const drawerCloseBtn = document.getElementById('drawer-close-btn');
  const drawerPrevBtn = document.getElementById('drawer-prev-btn');
  const drawerNextBtn = document.getElementById('drawer-next-btn');
  const drawerLocalUpload = document.getElementById('drawer-local-upload');

  const ACCENT_HEX = {
    amber: '#D98E38',
    crimson: '#A8382B',
    sage: '#2D5A43',
    slate: '#27406B'
  };

  // --- Video URL Parser (Local MP4/WebM/Blob, YouTube, Loom, Vimeo) ---
  function resolveVideoEmbed(url) {
    if (!url || typeof url !== 'string' || !url.trim()) return null;
    const clean = url.trim();

    // YouTube watch or youtu.be
    const ytMatch = clean.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([A-Za-z0-9_-]{6,})/);
    if (ytMatch) {
      return {
        type: 'iframe',
        src: `https://www.youtube.com/embed/${ytMatch[1]}?rel=0`
      };
    }

    // Loom share or embed
    const loomMatch = clean.match(/loom\.com\/(?:share|embed)\/([A-Za-z0-9]+)/);
    if (loomMatch) {
      return {
        type: 'iframe',
        src: `https://www.loom.com/embed/${loomMatch[1]}`
      };
    }

    // Vimeo
    const vimeoMatch = clean.match(/vimeo\.com\/(\d+)/);
    if (vimeoMatch) {
      return {
        type: 'iframe',
        src: `https://player.vimeo.com/video/${vimeoMatch[1]}`
      };
    }

    // Direct video file (.mp4, .webm, .mov, blob:, etc.)
    return {
      type: 'video',
      src: clean
    };
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // --- Shared Media Stage Renderer ---
  function renderMediaStageHTML(project, mode, compact) {
    if (mode === 'video') {
      const embed = resolveVideoEmbed(project.videoUrl);
      if (embed && embed.type === 'video') {
        return `
          <video class="media-video-el" controls playsinline preload="metadata" src="${escapeHtml(embed.src)}">
            Your browser does not support embedded demo video playback.
          </video>
        `;
      }
      if (embed && embed.type === 'iframe') {
        return `
          <iframe
            class="media-iframe-el"
            src="${escapeHtml(embed.src)}"
            title="${escapeHtml(project.title)} Demo Video"
            allow="autoplay; fullscreen; picture-in-picture"
            allowfullscreen
          ></iframe>
        `;
      }

      // Interactive System Walkthrough & Demo Drop-In Ready View
      const linesHtml = (project.previewLines || [])
        .map(
          (line) => `
          <div class="wt-line">
            <span class="wt-prompt">${escapeHtml(line.prompt)}</span>
            <span class="wt-tone-${escapeHtml(line.tone)}">${escapeHtml(line.text)}</span>
          </div>`
        )
        .join('');

      const chaptersHtml = compact
        ? ''
        : (project.videoChapters || [])
            .map(
              (ch) => `<span class="wt-chapter-chip">${escapeHtml(ch.time)} · ${escapeHtml(ch.label)}</span>`
            )
            .join('');

      return `
        <div class="walkthrough-stage">
          <div class="wt-head">
            <span class="wt-pill">${escapeHtml(project.title)} · WALKTHROUGH</span>
            <span class="wt-pill">${escapeHtml(project.videoDuration || '01:45')} · READY FOR assets/demos/${escapeHtml(project.id)}.mp4</span>
          </div>
          <div class="wt-terminal">
            ${linesHtml}
          </div>
          <div class="wt-bottom">
            <div class="wt-chapters">${chaptersHtml}</div>
            ${
              compact
                ? ''
                : `<span class="wt-hint">Drop <code>assets/demos/${escapeHtml(project.id)}.mp4</code> or click "+ Preview Local Video"</span>`
            }
          </div>
        </div>
      `;
    }

    if (mode === 'live') {
      if (project.liveUrl) {
        return `
          <iframe
            class="media-iframe-el"
            src="${escapeHtml(project.liveUrl)}"
            title="${escapeHtml(project.title)} Live Application"
            loading="lazy"
          ></iframe>
          <a href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener" class="live-fallback-bar">
            Open Live App in New Tab ↗
          </a>
        `;
      }
      return `
        <div class="walkthrough-stage">
          <div class="wt-head">
            <span class="wt-pill">${escapeHtml(project.title)} · LOCAL / REPO SYSTEM</span>
            <span class="wt-pill">PYTHON / CLI / API</span>
          </div>
          <div class="wt-terminal">
            ${(project.previewLines || [])
              .map(
                (line) => `
                <div class="wt-line">
                  <span class="wt-prompt">${escapeHtml(line.prompt)}</span>
                  <span class="wt-tone-${escapeHtml(line.tone)}">${escapeHtml(line.text)}</span>
                </div>`
              )
              .join('')}
          </div>
          <div class="wt-bottom">
            <span class="wt-hint">This backend/ML system runs locally — inspect Source on GitHub or switch to Architecture.</span>
          </div>
        </div>
      `;
    }

    // mode === 'arch'
    const nodesHtml = (project.architecture?.nodes || [])
      .map(
        (node, idx) => `
        <div class="arch-node-box">
          <span class="arch-node-step">STAGE 0${idx + 1}</span>
          <span class="arch-node-title">${escapeHtml(node.title)}</span>
          <span class="arch-node-detail">${escapeHtml(node.detail)}</span>
        </div>`
      )
      .join('');

    return `
      <div class="arch-stage">
        <div class="wt-head">
          <span class="mono-label">${escapeHtml(project.title)} · SYSTEM ARCHITECTURE</span>
          <span class="mono-tag">${escapeHtml(project.categoryLabel)}</span>
        </div>
        <div class="arch-nodes-row">
          ${nodesHtml}
        </div>
        <div class="arch-invariant-bar">
          INVARIANT: ${escapeHtml(project.architecture?.invariant || '')}
        </div>
      </div>
    `;
  }

  // --- Update Demo Video Counts ---
  function updateVideoCounters() {
    const attachedCount = projects.filter((p) => Boolean(resolveVideoEmbed(p.videoUrl))).length;
    if (reelCountEl) {
      reelCountEl.textContent = String(projects.length);
    }
    if (reelVideoSummary) {
      reelVideoSummary.textContent =
        attachedCount > 0
          ? `${attachedCount} / ${projects.length} DEMO VIDEOS LINKED`
          : `READY FOR MP4 / LOOM (${projects.length} APPS INDEXED)`;
    }
  }

  // --- Render Demo Reel Theater ---
  function renderReel() {
    const project = projects[activeReelIndex];
    if (!project) return;

    const totalStr = String(projects.length).padStart(2, '0');
    if (reelActiveIndex) {
      reelActiveIndex.textContent = `DEMO ${project.index} / ${totalStr}`;
    }
    if (reelActiveStatus) {
      const hasVid = Boolean(resolveVideoEmbed(project.videoUrl));
      reelActiveStatus.textContent = hasVid
        ? 'VIDEO ATTACHED'
        : project.liveUrl
          ? 'LIVE APP + WALKTHROUGH'
          : 'REPO + WALKTHROUGH';
    }
    if (reelTitle) reelTitle.textContent = project.title;
    if (reelSubtitle) reelSubtitle.textContent = project.subtitle;

    // Update mode tab states
    document.querySelectorAll('[data-reel-mode]').forEach((tab) => {
      const isMatch = tab.dataset.reelMode === activeReelMode;
      tab.classList.toggle('active', isMatch);
      tab.setAttribute('aria-selected', String(isMatch));
    });

    if (reelViewport) {
      reelViewport.innerHTML = renderMediaStageHTML(project, activeReelMode, false);
    }

    // Render playlist queue
    if (reelPlaylist) {
      reelPlaylist.innerHTML = projects
        .map((p, idx) => {
          const hasVid = Boolean(resolveVideoEmbed(p.videoUrl));
          const badgeLabel = hasVid ? 'VIDEO' : p.liveUrl ? 'LIVE' : 'SPEC';
          return `
            <button type="button" class="playlist-row ${idx === activeReelIndex ? 'active' : ''}" data-playlist-idx="${idx}">
              <span class="playlist-idx">${escapeHtml(p.index)}</span>
              <span>
                <span class="playlist-name">${escapeHtml(p.title)}</span>
                <span class="playlist-sub">${escapeHtml(p.subtitle)}</span>
              </span>
              <span class="playlist-badge ${hasVid ? 'has-video' : ''}">${badgeLabel}</span>
            </button>
          `;
        })
        .join('');
    }
  }

  // --- Render Featured Staggered Showcase (01–06) ---
  function renderFeaturedShowcase() {
    if (!featuredShowcase) return;
    const items = projects.filter((p) => {
      if (!p.featured) return false;
      return activeFilter === 'all' || p.category === activeFilter;
    });

    if (!items.length) {
      featuredShowcase.innerHTML = '<p class="aside-copy">No featured applications match this filter. View AI &amp; Systems Lab below.</p>';
      return;
    }

    featuredShowcase.innerHTML = items
      .map((project, idx) => {
        const isReversed = idx % 2 === 1;
        const globalIndex = projects.findIndex((p) => p.id === project.id);
        const hasVid = Boolean(resolveVideoEmbed(project.videoUrl));
        const tagsHtml = project.tags.map((t) => `<span class="tech-chip">${escapeHtml(t)}</span>`).join('');

        return `
          <article class="featured-item ${isReversed ? 'is-reversed' : ''}" id="app-${escapeHtml(project.id)}">
            <div class="featured-media-wrap">
              <div class="vertical-title-rail">
                <span class="vertical-title-text">${escapeHtml(project.title)}</span>
                <span class="vertical-year-tag">${escapeHtml(project.year)}</span>
              </div>

              <div class="featured-frame-card">
                <div class="card-top-strip strip-${escapeHtml(project.accent)}"></div>
                <div class="featured-video-box" data-open-drawer="${globalIndex}" data-open-mode="video" role="button" tabindex="0" aria-label="Watch demo and blueprint for ${escapeHtml(project.title)}">
                  ${renderMediaStageHTML(project, 'video', true)}
                </div>

                <span class="overlapping-index" aria-hidden="true">${escapeHtml(project.index)}</span>

                <button type="button" class="star-seal-btn featured-seal-trigger" data-open-drawer="${globalIndex}" data-open-mode="video" aria-label="Watch demo for ${escapeHtml(project.title)}">
                  <svg class="star-seal-svg" viewBox="0 0 120 120" aria-hidden="true">
                    <path d="M60 2 L69 17 L86 9 L87 27 L105 26 L98 43 L116 49 L103 62 L117 75 L100 81 L107 98 L89 97 L88 115 L71 107 L60 118 L49 107 L32 115 L31 97 L13 98 L20 81 L3 75 L17 62 L4 49 L22 43 L15 26 L33 27 L34 9 L51 17 Z" />
                  </svg>
                  <span class="star-seal-text">${hasVid ? 'PLAY<br>VIDEO' : 'WATCH<br>DEMO'}</span>
                </button>
              </div>
            </div>

            <div class="featured-copy-col">
              <div class="featured-kicker">
                <span class="mono-label">${escapeHtml(project.index)}</span>
                <span class="mono-tag">${escapeHtml(project.categoryLabel)}</span>
                ${hasVid ? '<span class="status-pill">VIDEO READY</span>' : ''}
              </div>
              <h3 class="featured-title">${escapeHtml(project.title)}</h3>
              <p class="featured-sub">${escapeHtml(project.subtitle)}</p>
              <p class="featured-desc">${escapeHtml(project.summary)}</p>
              <div class="tag-row">${tagsHtml}</div>
              <div class="featured-actions-row">
                <button type="button" class="action-link-line action-link-primary" data-play-in-reel="${globalIndex}">
                  ▶ Play in Demo Reel
                </button>
                <button type="button" class="action-link-line" data-open-drawer="${globalIndex}" data-open-mode="arch">
                  Open Blueprint ↗
                </button>
                ${
                  project.liveUrl
                    ? `<a href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener" class="action-link-line">Live App ↗</a>`
                    : ''
                }
                <a href="${escapeHtml(project.githubUrl)}" target="_blank" rel="noopener" class="action-link-line">GitHub ↗</a>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  // --- Render AI & Engineering Lab Grid (07–11) ---
  function renderSystemsGrid() {
    if (!systemsCardGrid) return;
    const labItems = projects.filter((p) => {
      if (p.featured) return false;
      return activeFilter === 'all' || p.category === activeFilter;
    });

    systemsCardGrid.innerHTML = labItems
      .map((project) => {
        const globalIndex = projects.findIndex((p) => p.id === project.id);
        const hasVid = Boolean(resolveVideoEmbed(project.videoUrl));
        const bulletsHtml = project.highlights
          .slice(0, 3)
          .map((h) => `<li>${escapeHtml(h)}</li>`)
          .join('');
        const tagsHtml = project.tags.slice(0, 5).map((t) => `<span class="tech-chip">${escapeHtml(t)}</span>`).join('');

        return `
          <article class="lab-card" id="app-${escapeHtml(project.id)}">
            <span class="washi-tape tape-amber lab-card-tape" aria-hidden="true"></span>
            <div>
              <div class="card-top-strip strip-${escapeHtml(project.accent)}"></div>
              <div class="lab-card-body">
                <div class="lab-card-head">
                  <span class="mono-label">${escapeHtml(project.index)}</span>
                  <span class="mono-tag">${escapeHtml(project.categoryLabel)}</span>
                </div>
                <h3 class="lab-card-title">${escapeHtml(project.title)}</h3>
                <p class="lab-card-sub">${escapeHtml(project.subtitle)}</p>

                <div class="lab-preview-mini" data-open-drawer="${globalIndex}" data-open-mode="video" role="button" tabindex="0" aria-label="Open demo and blueprint for ${escapeHtml(project.title)}">
                  ${renderMediaStageHTML(project, 'video', true)}
                </div>

                <ul class="lab-bullets">${bulletsHtml}</ul>
                <div class="tag-row">${tagsHtml}</div>
              </div>
            </div>

            <div class="lab-card-footer">
              <button type="button" class="blueprint-trigger-btn" data-open-drawer="${globalIndex}" data-open-mode="video">
                ${hasVid ? '▶ Play Demo + Blueprint ↗' : 'Watch Demo / Blueprint ↗'}
              </button>
              <a href="${escapeHtml(project.githubUrl)}" target="_blank" rel="noopener" class="mono-label">
                SOURCE ↗
              </a>
            </div>
          </article>
        `;
      })
      .join('');
  }

  // --- Slide-Over Blueprint Drawer ---
  function renderDrawer() {
    const project = projects[activeDrawerIndex];
    if (!project || !drawerEl) return;

    if (drawerAccentStrip) {
      drawerAccentStrip.style.background = ACCENT_HEX[project.accent] || ACCENT_HEX.amber;
    }
    if (drawerIndex) drawerIndex.textContent = `PROJECT ${project.index} · ${project.year}`;
    if (drawerCategory) drawerCategory.textContent = project.categoryLabel;
    if (drawerTitle) drawerTitle.textContent = project.title;
    if (drawerSubtitle) drawerSubtitle.textContent = project.subtitle;
    if (drawerSummary) drawerSummary.textContent = project.summary;

    document.querySelectorAll('[data-drawer-mode]').forEach((tab) => {
      tab.classList.toggle('active', tab.dataset.drawerMode === activeDrawerMode);
    });

    if (drawerMediaStage) {
      drawerMediaStage.innerHTML = renderMediaStageHTML(project, activeDrawerMode, false);
    }

    if (drawerSpecsGrid) {
      drawerSpecsGrid.innerHTML = (project.specs || [])
        .map(
          (s) => `
          <div class="spec-box">
            <span class="spec-box-label">${escapeHtml(s.label)}</span>
            <span class="spec-box-val">${escapeHtml(s.value)}</span>
          </div>`
        )
        .join('');
    }

    if (drawerHighlights) {
      drawerHighlights.innerHTML = (project.highlights || [])
        .map((h) => `<li>${escapeHtml(h)}</li>`)
        .join('');
    }

    if (drawerTags) {
      drawerTags.innerHTML = (project.tags || [])
        .map((t) => `<span class="tech-chip">${escapeHtml(t)}</span>`)
        .join('');
    }

    if (drawerExtLinks) {
      drawerExtLinks.innerHTML = `
        ${
          project.liveUrl
            ? `<a href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener" class="btn-mini btn-mini-dark">Live App ↗</a>`
            : ''
        }
        <a href="${escapeHtml(project.githubUrl)}" target="_blank" rel="noopener" class="btn-mini btn-mini-outline">GitHub Repo ↗</a>
      `;
    }
  }

  function openDrawer(index, mode = 'video', triggerEl = null) {
    activeDrawerIndex = (index + projects.length) % projects.length;
    activeDrawerMode = mode;
    lastTriggerEl = triggerEl || document.activeElement;
    renderDrawer();

    if (drawerBackdrop) drawerBackdrop.hidden = false;
    if (drawerEl) {
      drawerEl.classList.add('open');
      drawerEl.setAttribute('aria-hidden', 'false');
    }
    document.body.style.overflow = 'hidden';
    if (drawerCloseBtn) drawerCloseBtn.focus();
  }

  function closeDrawer() {
    if (drawerEl) {
      drawerEl.classList.remove('open');
      drawerEl.setAttribute('aria-hidden', 'true');
    }
    if (drawerBackdrop) drawerBackdrop.hidden = true;
    document.body.style.overflow = '';
    if (drawerMediaStage) drawerMediaStage.innerHTML = '';
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
    }
  }

  // --- Attach Local Demo Video File for Immediate Preview ---
  function attachLocalVideoToProject(projectIdx, file) {
    if (!file || !projects[projectIdx]) return;
    const blobUrl = URL.createObjectURL(file);
    projects[projectIdx].videoUrl = blobUrl;
    updateVideoCounters();
    renderReel();
    renderFeaturedShowcase();
    renderSystemsGrid();
    if (drawerEl && drawerEl.classList.contains('open') && activeDrawerIndex === projectIdx) {
      activeDrawerMode = 'video';
      renderDrawer();
    }
  }

  // --- Load Optional Video Manifest (assets/demos/manifest.json) ---
  async function loadDemoManifest() {
    try {
      const res = await fetch('assets/demos/manifest.json', { cache: 'no-store' });
      if (!res.ok) return;
      const data = await res.json();
      if (data && data.videos && typeof data.videos === 'object') {
        let changed = false;
        projects.forEach((p) => {
          const val = data.videos[p.id];
          if (typeof val === 'string' && val.trim() && !p.videoUrl) {
            p.videoUrl = val.trim();
            changed = true;
          }
        });
        if (changed) {
          updateVideoCounters();
          renderReel();
          renderFeaturedShowcase();
          renderSystemsGrid();
        }
      }
    } catch (_) {
      // Static file:// openings or missing manifest gracefully fall back to walkthrough mode
    }
  }

  // --- Event Listeners ---
  document.addEventListener('click', (e) => {
    const playlistBtn = e.target.closest('[data-playlist-idx]');
    if (playlistBtn) {
      userSelectedReel = true;
      activeReelIndex = Number(playlistBtn.dataset.playlistIdx) || 0;
      renderReel();
      return;
    }

    const reelTab = e.target.closest('[data-reel-mode]');
    if (reelTab) {
      activeReelMode = reelTab.dataset.reelMode || 'video';
      renderReel();
      return;
    }

    const drawerTab = e.target.closest('[data-drawer-mode]');
    if (drawerTab) {
      activeDrawerMode = drawerTab.dataset.drawerMode || 'video';
      renderDrawer();
      return;
    }

    const filterPill = e.target.closest('[data-filter]');
    if (filterPill) {
      activeFilter = filterPill.dataset.filter || 'all';
      document.querySelectorAll('[data-filter]').forEach((btn) => {
        btn.classList.toggle('active', btn === filterPill);
      });
      renderFeaturedShowcase();
      renderSystemsGrid();
      return;
    }

    const playInReelBtn = e.target.closest('[data-play-in-reel]');
    if (playInReelBtn) {
      userSelectedReel = true;
      activeReelIndex = Number(playInReelBtn.dataset.playInReel) || 0;
      activeReelMode = 'video';
      renderReel();
      document.getElementById('demo-reel')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    if (e.target.closest('video, iframe')) {
      return;
    }

    const openDrawerTrigger = e.target.closest('[data-open-drawer]');
    if (openDrawerTrigger) {
      const idx = Number(openDrawerTrigger.dataset.openDrawer) || 0;
      const mode = openDrawerTrigger.dataset.openMode || 'video';
      openDrawer(idx, mode, openDrawerTrigger);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      const trigger = document.activeElement?.closest('[data-open-drawer]');
      if (trigger && trigger.tagName !== 'BUTTON' && trigger.tagName !== 'A') {
        e.preventDefault();
        openDrawer(Number(trigger.dataset.openDrawer) || 0, trigger.dataset.openMode || 'video', trigger);
      }
    }

    if (drawerEl && drawerEl.classList.contains('open')) {
      if (e.key === 'Escape') closeDrawer();
      if (e.key === 'ArrowLeft') openDrawer(activeDrawerIndex - 1, activeDrawerMode);
      if (e.key === 'ArrowRight') openDrawer(activeDrawerIndex + 1, activeDrawerMode);
    }
  });

  if (reelOpenBlueprintBtn) {
    reelOpenBlueprintBtn.addEventListener('click', () => {
      openDrawer(activeReelIndex, activeReelMode, reelOpenBlueprintBtn);
    });
  }

  if (reelLocalUpload) {
    reelLocalUpload.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (file) {
        activeReelMode = 'video';
        attachLocalVideoToProject(activeReelIndex, file);
      }
    });
  }

  if (drawerLocalUpload) {
    drawerLocalUpload.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (file) {
        activeDrawerMode = 'video';
        attachLocalVideoToProject(activeDrawerIndex, file);
      }
    });
  }

  if (drawerCloseBtn) drawerCloseBtn.addEventListener('click', closeDrawer);
  if (drawerBackdrop) drawerBackdrop.addEventListener('click', closeDrawer);
  if (drawerPrevBtn) {
    drawerPrevBtn.addEventListener('click', () => openDrawer(activeDrawerIndex - 1, activeDrawerMode));
  }
  if (drawerNextBtn) {
    drawerNextBtn.addEventListener('click', () => openDrawer(activeDrawerIndex + 1, activeDrawerMode));
  }

  // Header Reel Buttons
  document.getElementById('open-reel-btn')?.addEventListener('click', () => {
    document.getElementById('demo-reel')?.scrollIntoView({ behavior: 'smooth' });
  });
  document.getElementById('hero-watch-reel')?.addEventListener('click', () => {
    document.getElementById('demo-reel')?.scrollIntoView({ behavior: 'smooth' });
  });

  // Mobile Menu Toggle
  if (navToggle && mobileMenu) {
    navToggle.addEventListener('click', () => {
      const isHidden = mobileMenu.hidden;
      mobileMenu.hidden = !isHidden;
      navToggle.setAttribute('aria-expanded', String(isHidden));
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenu.hidden = true;
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Scroll Progress + Active Nav Highlight
  const navLinks = document.querySelectorAll('#desktop-nav .nav-link, .nav-cell-lead .nav-link');
  const trackedSections = document.querySelectorAll('section[id]');

  function handleScroll() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
    if (scrollProgress) scrollProgress.style.width = `${pct}%`;

    let currentId = '';
    trackedSections.forEach((sec) => {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= 160 && rect.bottom > 160) {
        currentId = sec.id;
      }
    });
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
    });
  }

  window.addEventListener('scroll', handleScroll, { passive: true });

  // --- Initial Render ---
  const firstVideoIdx = projects.findIndex((p) => Boolean(resolveVideoEmbed(p.videoUrl)));
  if (firstVideoIdx !== -1 && !userSelectedReel) {
    activeReelIndex = firstVideoIdx;
  }
  updateVideoCounters();
  renderReel();
  renderFeaturedShowcase();
  renderSystemsGrid();
  handleScroll();
  loadDemoManifest();
})();
