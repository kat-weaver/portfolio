/**
 * ==============================================================================
 * KATHERINE WEAVER — JAVASCRIPT ENGINE (main.js)
 * ==============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initFooterYear();
  
  if (document.getElementById('clips-container')) {
    initReportingClips();
  }
});

/**
 * Mobile Navigation Toggle
 */
function initMobileNav() {
  const toggleBtn = document.querySelector('.mobile-nav-toggle');
  const siteNav = document.querySelector('.site-nav');
  
  if (toggleBtn && siteNav) {
    toggleBtn.addEventListener('click', () => {
      const isOpen = siteNav.classList.toggle('open');
      toggleBtn.setAttribute('aria-expanded', isOpen);
      toggleBtn.textContent = isOpen ? '✕' : '☰';
    });
  }
}

/**
 * Footer copyright year
 */
function initFooterYear() {
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}

/**
 * Generate Streamlined Clip Block HTML with Multiple Tags
 * Structure: Hyperlinked article title, publication, date, multiple tags
 */
function createClipRowHTML(article) {
  const publication = article.publication || '';
  
  // Normalize tags (supports array or single string)
  let rawTags = [];
  if (Array.isArray(article.tags)) {
    rawTags = article.tags;
  } else if (article.tag) {
    rawTags = [article.tag];
  }
  
  const tagsUpper = rawTags.map(t => String(t).toUpperCase().trim());
  const tagsHTML = tagsUpper.map(t => `<span class="clip-tag">${escapeHTML(t)}</span>`).join('');
  const tagsDataAttr = tagsUpper.join(' ');
  
  return `
    <article class="clip-row" data-tags="${escapeHTML(tagsDataAttr)}">
      <div class="clip-main">
        <a href="${escapeHTML(article.url)}" target="_blank" rel="noopener noreferrer" class="clip-title-link">
          ${escapeHTML(article.title)}
        </a>
        <div class="clip-meta-sub">
          <span class="clip-publication">${escapeHTML(publication)}</span>
          <span class="clip-divider">•</span>
          <time class="clip-date">${escapeHTML(article.date)}</time>
        </div>
      </div>
      <div class="clip-tags-wrap">
        ${tagsHTML}
      </div>
    </article>
  `;
}

/**
 * Initialize Reporting Page
 * Filter tags: ALL, INVESTIGATIONS, HEALTH, ENVIRONMENT, POLITICS
 */
function initReportingClips() {
  const container = document.getElementById('clips-container');
  const filterBtns = document.querySelectorAll('.tag-filter-btn');

  if (!container || typeof ARTICLES === 'undefined') return;

  let activeFilter = 'ALL';

  function filterAndRender() {
    const filtered = ARTICLES.filter(article => {
      if (activeFilter === 'ALL') return true;
      
      let rawTags = [];
      if (Array.isArray(article.tags)) {
        rawTags = article.tags;
      } else if (article.tag) {
        rawTags = [article.tag];
      }
      
      const tagsUpper = rawTags.map(t => String(t).toUpperCase().trim());
      return tagsUpper.includes(activeFilter);
    });

    if (filtered.length === 0) {
      container.innerHTML = `
        <div style="padding: 2.5rem 0; color: var(--text-muted); font-size: 0.95rem;">
          No stories found under this category.
        </div>
      `;
      return;
    }

    container.innerHTML = filtered.map(createClipRowHTML).join('');
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeFilter = (btn.getAttribute('data-tag') || 'ALL').toUpperCase().trim();
      filterAndRender();
    });
  });

  filterAndRender();
}

function escapeHTML(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
