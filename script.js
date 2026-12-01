/**
 * Karias Koh Jing Wei — Portfolio Runtime
 * Reads editable content from ./content.js (window.PORTFOLIO_CONTENT),
 * renders left-to-right case study timelines & public 3D projects,
 * and powers filtering, accessible zero-shift modals, mobile nav, and copy-email.
 */

(function () {
  'use strict';

  const content = window.PORTFOLIO_CONTENT || {};
  const caseStudies = Array.isArray(content.caseStudies) ? content.caseStudies : [];
  const publicProjects = Array.isArray(content.publicProjects) ? content.publicProjects : [];
  const workCopy = content.workSection || {};
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ========================================================================
     DOM Helpers
     ======================================================================== */

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (typeof text === 'string') node.textContent = text;
    return node;
  }

  function bindImageFallback(img) {
    if (!img) return;
    const frame = img.closest('.media-frame');
    const activateFallback = () => {
      img.hidden = true;
      if (frame) frame.classList.add('is-fallback');
    };

    if (img.complete && img.naturalWidth === 0) {
      activateFallback();
    } else {
      img.addEventListener('error', activateFallback, { once: true });
    }
  }

  function buildTagList(tags, ariaLabel) {
    const ul = el('ul', 'tag-list');
    if (ariaLabel) ul.setAttribute('aria-label', ariaLabel);
    (tags || []).forEach((tag) => {
      ul.appendChild(el('li', 'tag', tag));
    });
    return ul;
  }

  function buildPipelineTimeline(stages) {
    const wrap = el('div', 'pipeline-timeline-wrap');
    const list = el('ol', 'pipeline-timeline');
    list.setAttribute('aria-label', 'Pipeline stages from left to right');
    list.style.setProperty('--stage-count', String(Math.max(1, (stages || []).length)));

    (stages || []).forEach((stage, idx) => {
      const li = el('li', 'pipeline-step');

      const track = el('div', 'pipeline-track');
      track.setAttribute('aria-hidden', 'true');
      track.appendChild(el('span', 'pipeline-dot'));
      track.appendChild(
        el('span', 'pipeline-step-num', stage.step || String(idx + 1).padStart(2, '0'))
      );
      track.appendChild(el('span', 'pipeline-line'));

      li.appendChild(track);
      li.appendChild(el('div', 'pipeline-step-title', stage.title || ''));
      if (stage.detail) {
        li.appendChild(el('p', 'pipeline-step-detail', stage.detail));
      }

      list.appendChild(li);
    });

    wrap.appendChild(list);
    return wrap;
  }

  function buildMediaFrame(imageSrc, imageAlt, fallbackTitle, fallbackSubtitle) {
    const frame = el('div', 'media-frame');

    const fallback = el('div', 'media-fallback');
    fallback.appendChild(el('span', 'media-fallback-title', fallbackTitle || ''));
    if (fallbackSubtitle) {
      fallback.appendChild(el('span', 'media-fallback-sub', fallbackSubtitle));
    }
    frame.appendChild(fallback);

    if (imageSrc) {
      const img = el('img', 'project-thumb');
      img.src = imageSrc;
      img.alt = imageAlt || fallbackTitle || '';
      img.decoding = 'async';
      bindImageFallback(img);
      frame.appendChild(img);
    }

    return frame;
  }

  function toEmbedVideoInfo(rawUrl) {
    if (!rawUrl || typeof rawUrl !== 'string') return null;
    const trimmed = rawUrl.trim();
    if (!trimmed) return null;

    try {
      const parsed = new URL(trimmed);
      const host = parsed.hostname.replace(/^www\./, '').toLowerCase();

      if (host === 'youtube.com' || host === 'm.youtube.com') {
        if (parsed.pathname.startsWith('/embed/')) {
          return { embedUrl: trimmed, watchUrl: trimmed, provider: 'YouTube' };
        }
        const videoId = parsed.searchParams.get('v');
        if (videoId) {
          return {
            embedUrl: `https://www.youtube.com/embed/${encodeURIComponent(videoId)}`,
            watchUrl: trimmed,
            provider: 'YouTube',
          };
        }
      }

      if (host === 'youtu.be') {
        const videoId = parsed.pathname.replace(/^\/+/, '').split('/')[0];
        if (videoId) {
          return {
            embedUrl: `https://www.youtube.com/embed/${encodeURIComponent(videoId)}`,
            watchUrl: trimmed,
            provider: 'YouTube',
          };
        }
      }

      if (host === 'vimeo.com' || host === 'player.vimeo.com') {
        const match = parsed.pathname.match(/\/(?:video\/)?(\d+)/);
        if (match && match[1]) {
          return {
            embedUrl: `https://player.vimeo.com/video/${match[1]}`,
            watchUrl: `https://vimeo.com/${match[1]}`,
            provider: 'Vimeo',
          };
        }
      }
    } catch (_err) {
      return null;
    }

    return { embedUrl: trimmed, watchUrl: trimmed, provider: 'Video' };
  }

  function getProjectGalleryItems(project) {
    if (Array.isArray(project.gallery) && project.gallery.length > 0) {
      return project.gallery.map((entry, idx) => {
        if (typeof entry === 'string') {
          return { src: entry, alt: `${project.title} — render ${idx + 1}` };
        }
        return {
          src: entry.src,
          alt: entry.alt || `${project.title} — render ${idx + 1}`,
        };
      });
    }
    if (project.image) {
      return [{ src: project.image, alt: project.imageAlt || project.title || '' }];
    }
    return [];
  }

  function buildMediaGallery(project) {
    const items = getProjectGalleryItems(project);
    const wrapper = el('div', 'modal-carousel');

    if (items.length <= 1) {
      const single = items[0] || {};
      const stage = el('div', 'modal-carousel-stage');
      stage.appendChild(
        buildMediaFrame(
          single.src || project.image,
          single.alt || project.imageAlt,
          project.fallbackTitle || project.title,
          project.fallbackSubtitle
        )
      );
      wrapper.appendChild(stage);
      return { node: wrapper, navigate: null };
    }

    let currentIndex = 0;

    const stage = el('div', 'modal-carousel-stage');
    stage.setAttribute('role', 'region');
    stage.setAttribute('aria-roledescription', 'carousel');
    stage.setAttribute('aria-label', `${project.title} image gallery`);

    const track = el('div', 'modal-carousel-track');
    items.forEach((item) => {
      const slide = el('div', 'modal-carousel-slide');
      slide.appendChild(
        buildMediaFrame(
          item.src,
          item.alt,
          project.fallbackTitle || project.title,
          project.fallbackSubtitle
        )
      );
      track.appendChild(slide);
    });
    stage.appendChild(track);

    function createArrowIcon(direction) {
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('viewBox', '0 0 20 20');
      svg.setAttribute('width', '18');
      svg.setAttribute('height', '18');
      svg.setAttribute('fill', 'none');
      svg.setAttribute('aria-hidden', 'true');
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute(
        'd',
        direction === 'prev' ? 'M12.5 4.5 7 10l5.5 5.5' : 'M7.5 4.5 13 10l-5.5 5.5'
      );
      path.setAttribute('stroke', 'currentColor');
      path.setAttribute('stroke-width', '2');
      path.setAttribute('stroke-linecap', 'round');
      path.setAttribute('stroke-linejoin', 'round');
      svg.appendChild(path);
      return svg;
    }

    const prevBtn = el('button', 'carousel-arrow carousel-arrow--prev');
    prevBtn.type = 'button';
    prevBtn.setAttribute('aria-label', 'Previous image');
    prevBtn.appendChild(createArrowIcon('prev'));

    const nextBtn = el('button', 'carousel-arrow carousel-arrow--next');
    nextBtn.type = 'button';
    nextBtn.setAttribute('aria-label', 'Next image');
    nextBtn.appendChild(createArrowIcon('next'));

    stage.appendChild(prevBtn);
    stage.appendChild(nextBtn);
    wrapper.appendChild(stage);

    const dotsWrap = el('div', 'carousel-dots');
    dotsWrap.setAttribute('role', 'tablist');
    dotsWrap.setAttribute('aria-label', 'Choose image');

    const dotButtons = items.map((_item, idx) => {
      const dot = el('button', 'carousel-dot');
      dot.type = 'button';
      dot.setAttribute('aria-label', `View image ${idx + 1} of ${items.length}`);
      dot.setAttribute('aria-pressed', String(idx === 0));
      dot.addEventListener('click', () => goToSlide(idx));
      dotsWrap.appendChild(dot);
      return dot;
    });
    wrapper.appendChild(dotsWrap);

    function goToSlide(index) {
      currentIndex = Math.max(0, Math.min(items.length - 1, index));
      track.style.transform = `translate3d(-${currentIndex * 100}%, 0, 0)`;
      prevBtn.disabled = currentIndex === 0;
      nextBtn.disabled = currentIndex === items.length - 1;
      dotButtons.forEach((dot, idx) => {
        const active = idx === currentIndex;
        dot.classList.toggle('is-active', active);
        dot.setAttribute('aria-pressed', String(active));
      });
    }

    prevBtn.addEventListener('click', () => goToSlide(currentIndex - 1));
    nextBtn.addEventListener('click', () => goToSlide(currentIndex + 1));

    // Touch swipe support for mobile
    let touchStartX = null;
    stage.addEventListener(
      'touchstart',
      (e) => {
        if (e.touches && e.touches.length === 1) {
          touchStartX = e.touches[0].clientX;
        }
      },
      { passive: true }
    );
    stage.addEventListener(
      'touchend',
      (e) => {
        if (touchStartX === null || !e.changedTouches || !e.changedTouches.length) return;
        const deltaX = e.changedTouches[0].clientX - touchStartX;
        touchStartX = null;
        if (Math.abs(deltaX) > 40) {
          goToSlide(currentIndex + (deltaX < 0 ? 1 : -1));
        }
      },
      { passive: true }
    );

    goToSlide(0);

    return {
      node: wrapper,
      navigate: (delta) => goToSlide(currentIndex + delta),
    };
  }

  /* ========================================================================
     0. Dark / Light Theme Switcher (persisted in localStorage)
     ======================================================================== */

  const themeToggleBtn = document.getElementById('theme-toggle');
  const themeColorMeta = document.querySelector('meta[name="theme-color"]');

  function applyTheme(theme, persist) {
    const resolved = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', resolved);

    if (themeColorMeta) {
      themeColorMeta.setAttribute(
        'content',
        resolved === 'dark' ? '#050506' : '#FFFFFF'
      );
    }

    if (themeToggleBtn) {
      const label = themeToggleBtn.querySelector('.theme-toggle-label');
      const isDark = resolved === 'dark';
      themeToggleBtn.setAttribute('aria-pressed', String(isDark));
      themeToggleBtn.setAttribute(
        'aria-label',
        isDark ? 'Switch to light mode' : 'Switch to dark mode'
      );
      if (label) {
        label.textContent = isDark ? 'Light' : 'Dark';
      }
    }

    if (persist) {
      try {
        localStorage.setItem('portfolio-theme', resolved);
      } catch (_err) {
        // Ignore storage errors in restricted browsing contexts
      }
    }
  }

  const initialTheme =
    document.documentElement.getAttribute('data-theme') === 'dark'
      ? 'dark'
      : 'light';
  applyTheme(initialTheme, false);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      applyTheme(current === 'dark' ? 'light' : 'dark', true);
    });
  }

  /* ========================================================================
     1. Hydrate Hero & Work Headings from ./content.js
     ======================================================================== */

  function syncStaticCopy() {
    if (content.hero) {
      const heroHeading = document.getElementById('hero-heading');
      const heroRole = document.getElementById('hero-role');
      const heroBio = document.getElementById('hero-bio');
      if (heroHeading && content.hero.name) heroHeading.textContent = content.hero.name;
      if (heroRole && content.hero.role) heroRole.textContent = content.hero.role;
      if (heroBio && content.hero.bio) heroBio.textContent = content.hero.bio;
    }

    const mapping = [
      ['work-heading', workCopy.heading],
      ['work-subtitle', workCopy.subtitle],
      ['nda-group-title', workCopy.ndaGroupTitle],
      ['nda-group-note', workCopy.ndaNotice],
      ['public-group-title', workCopy.publicGroupTitle],
      ['public-group-note', workCopy.publicGroupSubtitle],
    ];

    mapping.forEach(([id, value]) => {
      const node = document.getElementById(id);
      if (node && typeof value === 'string') {
        node.textContent = value;
      }
    });
  }

  /* ========================================================================
     2. Render NDA Case Studies & Public 3D Projects from ./content.js
     ======================================================================== */

  const projectLookup = new Map();

  function renderCaseStudies() {
    const container = document.getElementById('nda-projects-list');
    if (!container) return;
    container.innerHTML = '';

    caseStudies.forEach((study) => {
      projectLookup.set(study.id, { type: 'nda', data: study });

      const card = el('article', 'project-card case-study-card');
      card.dataset.projectId = study.id;
      card.dataset.categories = (study.categories || []).join(' ');

      const top = el('div', 'case-study-top');
      const heading = el('div', 'case-study-heading');
      heading.appendChild(el('h4', 'card-title', study.title));
      heading.appendChild(el('p', 'card-org', study.organization));
      top.appendChild(heading);

      const meta = el('div', 'case-study-meta');
      meta.appendChild(el('span', 'badge badge--nda', study.badge || 'NDA-Restricted Visuals'));
      meta.appendChild(el('span', 'card-date', study.date || ''));
      top.appendChild(meta);
      card.appendChild(top);

      if (study.summary) {
        card.appendChild(el('p', 'card-summary', study.summary));
      }

      if (Array.isArray(study.timeline) && study.timeline.length > 0) {
        card.appendChild(buildPipelineTimeline(study.timeline));
      }

      const bottom = el('div', 'case-study-bottom');
      bottom.appendChild(buildTagList(study.tags, 'Technologies used'));

      const cta = el('button', 'card-cta', 'Inspect Case Study \u2192');
      cta.type = 'button';
      cta.dataset.openModal = study.id;
      bottom.appendChild(cta);
      card.appendChild(bottom);

      container.appendChild(card);
    });
  }

  function renderPublicProjects() {
    const container = document.getElementById('public-projects-grid');
    if (!container) return;
    container.innerHTML = '';

    publicProjects.forEach((project) => {
      projectLookup.set(project.id, { type: 'public', data: project });

      const card = el('article', 'project-card project-card--public');
      card.dataset.projectId = project.id;
      card.dataset.categories = (project.categories || []).join(' ');

      card.appendChild(
        buildMediaFrame(
          project.image,
          project.imageAlt,
          project.fallbackTitle || project.title,
          project.fallbackSubtitle
        )
      );

      const body = el('div', 'card-body');

      const galleryCount = getProjectGalleryItems(project).length;
      const hasVideo = Boolean(project.videoUrl || project.youtubeEmbedUrl);
      const mediaBits = [];
      if (galleryCount > 1) mediaBits.push(`${galleryCount} images`);
      if (hasVideo) mediaBits.push('Video');

      const metaRow = el('div', 'card-meta-row');
      metaRow.appendChild(el('span', 'badge badge--public', project.badge || 'Public Project'));
      metaRow.appendChild(
        el(
          'span',
          'card-date',
          mediaBits.length > 0
            ? `${mediaBits.join(' \u00B7 ')} \u00B7 ${project.date || ''}`
            : project.date || ''
        )
      );
      body.appendChild(metaRow);

      const titleBlock = el('div');
      titleBlock.appendChild(el('h4', 'card-title', project.title));
      titleBlock.appendChild(el('p', 'card-org', project.organization));
      body.appendChild(titleBlock);

      if (project.summary) {
        body.appendChild(el('p', 'card-summary', project.summary));
      }

      body.appendChild(buildTagList(project.tags, 'Technologies used'));

      const footer = el('div', 'card-footer');
      const cta = el('button', 'card-cta', 'Inspect Project \u2192');
      cta.type = 'button';
      cta.dataset.openModal = project.id;
      footer.appendChild(cta);

      if (project.artstationUrl) {
        const extLink = el('a', 'card-ext-link', 'ArtStation \u2197');
        extLink.href = project.artstationUrl;
        extLink.target = '_blank';
        extLink.rel = 'noopener noreferrer';
        footer.appendChild(extLink);
      }

      body.appendChild(footer);
      card.appendChild(body);
      container.appendChild(card);
    });
  }

  syncStaticCopy();
  renderCaseStudies();
  renderPublicProjects();

  /* ========================================================================
     3. Category Filter Pills & Live Counts
     ======================================================================== */

  const filterButtons = Array.from(document.querySelectorAll('.filter-pill'));
  const projectCards = Array.from(document.querySelectorAll('.project-card'));
  const workGroups = Array.from(document.querySelectorAll('.work-group'));

  function getCardCategories(card) {
    return (card.dataset.categories || '')
      .trim()
      .split(/\s+/)
      .filter(Boolean);
  }

  function refreshFilterCounts() {
    filterButtons.forEach((button) => {
      const filter = button.dataset.filter;
      const countEl = button.querySelector('.filter-count');
      if (!countEl) return;

      if (filter === 'all') {
        countEl.textContent = String(projectCards.length);
      } else {
        const matches = projectCards.filter((card) =>
          getCardCategories(card).includes(filter)
        ).length;
        countEl.textContent = String(matches);
      }
    });
  }

  function applyCategoryFilter(selectedFilter) {
    filterButtons.forEach((button) => {
      const isActive = button.dataset.filter === selectedFilter;
      button.classList.toggle('is-active', isActive);
      button.setAttribute('aria-pressed', String(isActive));
    });

    projectCards.forEach((card) => {
      const matches =
        selectedFilter === 'all' ||
        getCardCategories(card).includes(selectedFilter);
      card.hidden = !matches;
    });

    workGroups.forEach((group) => {
      const hasVisibleCards = Array.from(
        group.querySelectorAll('.project-card')
      ).some((card) => !card.hidden);
      group.hidden = !hasVisibleCards;
    });
  }

  refreshFilterCounts();

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      applyCategoryFilter(button.dataset.filter || 'all');
    });
  });

  /* ========================================================================
     4. Accessible Case Study Modal (Zero Layout Shift + Focus Trap)
     ======================================================================== */

  const modalBackdrop = document.getElementById('case-study-modal');
  const modalDialog = modalBackdrop ? modalBackdrop.querySelector('.modal-dialog') : null;
  const modalCloseBtn = modalBackdrop ? modalBackdrop.querySelector('.modal-close') : null;
  const modalScrollBody = modalBackdrop ? modalBackdrop.querySelector('.modal-scroll-body') : null;
  const modalBadge = document.getElementById('modal-badge');
  const modalDate = document.getElementById('modal-date');
  const modalTitle = document.getElementById('modal-title');
  const modalOrg = document.getElementById('modal-org');
  const modalVisual = document.getElementById('modal-visual');
  const modalTags = document.getElementById('modal-tags');
  const modalContent = document.getElementById('modal-content');

  let lastFocusedTrigger = null;
  let closeTimerId = null;
  let activeGalleryNav = null;

  const FOCUSABLE_SELECTOR = [
    'a[href]',
    'button:not([disabled])',
    'input:not([disabled])',
    'select:not([disabled])',
    'textarea:not([disabled])',
    '[tabindex]:not([tabindex="-1"])',
  ].join(', ');

  function getFocusableElements(container) {
    return Array.from(container.querySelectorAll(FOCUSABLE_SELECTOR)).filter(
      (node) => !node.hidden && node.offsetParent !== null
    );
  }

  function lockBodyScroll() {
    const scrollbarWidth = Math.max(
      0,
      window.innerWidth - document.documentElement.clientWidth
    );
    document.documentElement.style.setProperty(
      '--scrollbar-comp',
      `${scrollbarWidth}px`
    );
    document.body.classList.add('modal-open');
  }

  function unlockBodyScroll() {
    document.body.classList.remove('modal-open');
    document.documentElement.style.setProperty('--scrollbar-comp', '0px');
  }

  function openProjectModal(projectId, triggerEl) {
    const entry = projectLookup.get(projectId);
    if (!modalBackdrop || !entry) return;

    const item = entry.data;
    const isNda = entry.type === 'nda';

    if (closeTimerId) {
      window.clearTimeout(closeTimerId);
      closeTimerId = null;
    }

    lastFocusedTrigger = triggerEl || document.activeElement;

    if (modalBadge) {
      modalBadge.textContent = item.badge || (isNda ? 'NDA-Restricted Visuals' : 'Public Project');
      modalBadge.className = isNda ? 'badge badge--nda' : 'badge badge--public';
    }

    if (modalDate) modalDate.textContent = item.date || '';
    if (modalTitle) modalTitle.textContent = item.title || '';
    if (modalOrg) modalOrg.textContent = item.organization || '';

    activeGalleryNav = null;

    if (modalVisual) {
      modalVisual.innerHTML = '';
      if (isNda && Array.isArray(item.timeline) && item.timeline.length > 0) {
        modalVisual.appendChild(buildPipelineTimeline(item.timeline));
      } else if (!isNda) {
        const gallery = buildMediaGallery(item);
        modalVisual.appendChild(gallery.node);
        activeGalleryNav = gallery.navigate;
      }
    }

    if (modalTags) {
      modalTags.innerHTML = '';
      (item.tags || []).forEach((tag) => {
        modalTags.appendChild(el('li', 'tag', tag));
      });
    }

    if (modalContent) {
      modalContent.innerHTML = '';

      const videoInfo = !isNda
        ? toEmbedVideoInfo(item.videoUrl || item.youtubeEmbedUrl)
        : null;

      if (videoInfo) {
        const embedSection = el('div', 'modal-section modal-video-section');
        const head = el('div', 'modal-video-head');
        head.appendChild(el('h4', 'modal-section-title', 'Video Walkthrough'));
        const extVideoLink = el(
          'a',
          'modal-video-ext',
          `Open on ${videoInfo.provider} \u2197`
        );
        extVideoLink.href = videoInfo.watchUrl;
        extVideoLink.target = '_blank';
        extVideoLink.rel = 'noopener noreferrer';
        head.appendChild(extVideoLink);
        embedSection.appendChild(head);

        const embedFrame = el('div', 'modal-embed-frame');
        const iframe = document.createElement('iframe');
        iframe.src = videoInfo.embedUrl;
        iframe.title = `${item.title} video walkthrough`;
        iframe.loading = 'lazy';
        iframe.setAttribute(
          'allow',
          'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen'
        );
        iframe.allowFullscreen = true;
        embedFrame.appendChild(iframe);
        embedSection.appendChild(embedFrame);
        modalContent.appendChild(embedSection);
      }

      if (Array.isArray(item.highlights) && item.highlights.length > 0) {
        const section = el('div', 'modal-section');
        section.appendChild(
          el(
            'h4',
            'modal-section-title',
            isNda ? 'Technical Breakdown & Key Contributions' : 'Project Highlights'
          )
        );
        const ul = el('ul', 'modal-highlights');
        item.highlights.forEach((point) => {
          ul.appendChild(el('li', '', point));
        });
        section.appendChild(ul);
        modalContent.appendChild(section);
      }

      if (isNda && Array.isArray(item.partners) && item.partners.length > 0) {
        const clients = el('div', 'modal-clients');
        clients.appendChild(el('span', 'modal-clients-label', 'Enterprise & Public-Sector Partners'));
        clients.appendChild(buildTagList(item.partners));
        modalContent.appendChild(clients);
      }

      if (isNda) {
        const notice = el('div', 'nda-notice');
        notice.setAttribute('role', 'note');
        notice.appendChild(
          el(
            'p',
            '',
            item.ndaNote ||
              workCopy.ndaNotice ||
              'Proprietary client and institutional assets are restricted under NDA; technical architecture and non-confidential breakdowns are available for discussion during interviews.'
          )
        );
        modalContent.appendChild(notice);
      } else if (item.artstationUrl) {
        const actions = el('div', 'modal-actions');
        const link = el('a', 'btn btn-primary', 'View on ArtStation \u2197');
        link.href = item.artstationUrl;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        actions.appendChild(link);
        modalContent.appendChild(actions);
      }
    }

    if (modalScrollBody) {
      modalScrollBody.scrollTop = 0;
    }

    lockBodyScroll();
    modalBackdrop.hidden = false;

    window.requestAnimationFrame(() => {
      modalBackdrop.classList.add('is-visible');
    });

    if (modalCloseBtn) {
      modalCloseBtn.focus({ preventScroll: true });
    } else if (modalDialog) {
      modalDialog.focus({ preventScroll: true });
    }
  }

  function closeProjectModal() {
    if (!modalBackdrop || modalBackdrop.hidden) return;

    modalBackdrop.classList.remove('is-visible');

    const finalizeClose = () => {
      modalBackdrop.hidden = true;
      // Tear down media/iframes so embedded YouTube/Vimeo playback stops immediately
      if (modalVisual) modalVisual.innerHTML = '';
      if (modalContent) modalContent.innerHTML = '';
      activeGalleryNav = null;
      unlockBodyScroll();
      if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
        lastFocusedTrigger.focus({ preventScroll: true });
      }
      lastFocusedTrigger = null;
      closeTimerId = null;
    };

    if (prefersReducedMotion.matches) {
      finalizeClose();
    } else {
      closeTimerId = window.setTimeout(finalizeClose, 200);
    }
  }

  projectCards.forEach((card) => {
    card.addEventListener('click', (event) => {
      if (event.target.closest('a[href]')) return;
      const trigger = event.target.closest('button') || card.querySelector('.card-cta');
      openProjectModal(card.dataset.projectId, trigger);
    });
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeProjectModal);
  }

  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', (event) => {
      if (event.target === modalBackdrop) {
        closeProjectModal();
      }
    });
  }

  document.addEventListener('keydown', (event) => {
    if (modalBackdrop && !modalBackdrop.hidden) {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeProjectModal();
        return;
      }

      if (activeGalleryNav && (event.key === 'ArrowRight' || event.key === 'ArrowLeft')) {
        event.preventDefault();
        activeGalleryNav(event.key === 'ArrowRight' ? 1 : -1);
        return;
      }

      if (event.key === 'Tab' && modalDialog) {
        const focusables = getFocusableElements(modalDialog);
        if (focusables.length === 0) {
          event.preventDefault();
          return;
        }
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    }
  });

  /* ========================================================================
     5. Mobile Navigation Drawer
     ======================================================================== */

  const navToggle = document.querySelector('.nav-toggle');
  const mobileNav = document.getElementById('mobile-nav');

  function setMobileNavOpen(isOpen) {
    if (!navToggle || !mobileNav) return;
    navToggle.setAttribute('aria-expanded', String(isOpen));
    mobileNav.hidden = !isOpen;
  }

  if (navToggle && mobileNav) {
    navToggle.addEventListener('click', () => {
      const currentlyOpen = navToggle.getAttribute('aria-expanded') === 'true';
      setMobileNavOpen(!currentlyOpen);
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMobileNavOpen(false));
    });

    document.addEventListener('keydown', (event) => {
      if (
        event.key === 'Escape' &&
        navToggle.getAttribute('aria-expanded') === 'true'
      ) {
        setMobileNavOpen(false);
        navToggle.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 820) {
        setMobileNavOpen(false);
      }
    });
  }

  /* ========================================================================
     6. Active Section Highlighting in Sticky Nav
     ======================================================================== */

  const navLinks = Array.from(document.querySelectorAll('.site-nav .nav-link'));
  const observedSections = navLinks
    .map((link) => {
      const id = (link.getAttribute('href') || '').replace(/^#/, '');
      return id ? document.getElementById(id) : null;
    })
    .filter(Boolean);

  if ('IntersectionObserver' in window && observedSections.length > 0) {
    const setActiveLink = (sectionId) => {
      navLinks.forEach((link) => {
        const isMatch = link.getAttribute('href') === `#${sectionId}`;
        link.classList.toggle('is-active', isMatch);
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveLink(visible[0].target.id);
        }
      },
      {
        rootMargin: '-22% 0px -58% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    observedSections.forEach((section) => observer.observe(section));
  }

  /* ========================================================================
     7. One-Click "Copy Email" Utility with Clipboard Fallback
     ======================================================================== */

  const copyEmailBtn = document.getElementById('copy-email-btn');
  const copyStatusLive = document.getElementById('copy-status-live');
  let copyResetTimer = null;

  async function copyTextToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }

    const helper = document.createElement('textarea');
    helper.value = text;
    helper.setAttribute('readonly', '');
    helper.style.position = 'fixed';
    helper.style.opacity = '0';
    helper.style.pointerEvents = 'none';
    document.body.appendChild(helper);
    helper.select();
    helper.setSelectionRange(0, text.length);

    let succeeded = false;
    try {
      succeeded = document.execCommand('copy');
    } catch (_err) {
      succeeded = false;
    }
    document.body.removeChild(helper);
    return succeeded;
  }

  if (copyEmailBtn) {
    const labelEl = copyEmailBtn.querySelector('.copy-email-label');
    const defaultLabel = labelEl ? labelEl.textContent : 'Copy Email';

    copyEmailBtn.addEventListener('click', async () => {
      const email = copyEmailBtn.dataset.email || 'kariaskjw@gmail.com';
      let copied = false;

      try {
        copied = await copyTextToClipboard(email);
      } catch (_err) {
        copied = false;
      }

      if (copyResetTimer) {
        window.clearTimeout(copyResetTimer);
      }

      if (copied) {
        copyEmailBtn.classList.add('is-copied');
        if (labelEl) labelEl.textContent = 'Copied!';
        if (copyStatusLive) {
          copyStatusLive.textContent = `Email address ${email} copied to clipboard.`;
        }
      } else {
        if (labelEl) labelEl.textContent = email;
        if (copyStatusLive) {
          copyStatusLive.textContent = `Email address: ${email}`;
        }
      }

      copyResetTimer = window.setTimeout(() => {
        copyEmailBtn.classList.remove('is-copied');
        if (labelEl) labelEl.textContent = defaultLabel;
        if (copyStatusLive) copyStatusLive.textContent = '';
      }, 2400);
    });
  }
})();
