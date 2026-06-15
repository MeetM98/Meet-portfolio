/**
 * App Entry Point — Meet Maraviya Portfolio
 * Bootstraps all modules, renders dynamic sections, wires events.
 */
(function () {
  'use strict';

  const { personal, skills, categories, experience } = portfolioData;
  const { renderCategoryFilters, renderSkillGroup, renderAboutCards, renderContactLinks, renderExperienceItem } = window.components;

  // ─── Boot ───────────────────────────────────────────────
  function boot() {
    renderStaticSections();
    window.filters.init();
    window.modal.init();
    window.scrollAnimations.init();
    initThemeToggle();
    initNavToggle();
    initSmoothScroll();
    initScrollSpy();
  }

  // ─── Render all static/dynamic sections ─────────────────
  function renderStaticSections() {
    renderHeroStats();
    renderCategoryFilterSection();
    renderSkillsSection();
    renderExperienceSection();
    renderAboutSection();
    renderContactSection();
    renderFooter();
  }

  // ─── Hero stats (the data-count targets) ────────────────
  function renderHeroStats() {
    // Already in HTML with data-count attrs — nothing to do here
    // (stats are rendered statically in HTML with data attributes)
  }

  // ─── Category filter pills ───────────────────────────────
  function renderCategoryFilterSection() {
    const bar = document.querySelector('.category-filters');
    if (bar) {
      bar.innerHTML = renderCategoryFilters(categories, 'all');
    }
  }

  // ─── Skills section ──────────────────────────────────────
  function renderSkillsSection() {
    const grid = document.querySelector('.skills-grid');
    if (!grid) return;

    const groups = [
      {
        icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>',
        title: 'Frontend & Web',
        color: '#6366f1',
        bg: 'rgba(99,102,241,0.15)',
        skills: skills.frontend
      },
      {
        icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 2v2.789a4 4 0 0 1-.672 2.219l-4.734 7.1A4 4 0 0 0 6.92 20h10.16a4 4 0 0 0 3.326-6.102l-4.734-7.1A4 4 0 0 1 15 4.789V2"></path><path d="M9 2h6"></path><path d="M6 15h12"></path></svg>',
        title: 'A/B Testing Tools',
        color: '#10b981',
        bg: 'rgba(16,185,129,0.15)',
        skills: skills.abTesting
      },
      {
        icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path></svg>',
        title: 'CMS Platforms',
        color: '#f59e0b',
        bg: 'rgba(245,158,11,0.15)',
        skills: skills.cms
      },
      {
        icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10c1.66 0 3-1.34 3-3 0-.58-.2-1.12-.55-1.55-.38-.47-.6-.94-.6-1.45 0-1.66 1.34-3 3-3h1.05c3.04 0 5.5-2.46 5.5-5.5C23.5 7.03 18.53 2 12 2z"></path><circle cx="6.5" cy="11.5" r="1.5"></circle><circle cx="10.5" cy="6.5" r="1.5"></circle><circle cx="14.5" cy="7.5" r="1.5"></circle><circle cx="18.5" cy="12.5" r="1.5"></circle></svg>',
        title: 'Design Tools',
        color: '#ec4899',
        bg: 'rgba(236,72,153,0.15)',
        skills: skills.design
      }
    ];

    grid.innerHTML = groups.map((g, i) => {
      const html = renderSkillGroup(g);
      return html;
    }).join('');
  }

  // ─── Experience section ──────────────────────────────────
  function renderExperienceSection() {
    const expList = document.querySelector('.experience-list');
    if (expList && experience) {
      expList.innerHTML = experience.map((exp, index) => renderExperienceItem(exp, index)).join('');

      // Wire up accordion interactions
      const cards = expList.querySelectorAll('.accordion-card');
      cards.forEach(card => {
        const header = card.querySelector('.exp-header-wrap');
        header.addEventListener('click', () => {
          const isCurrentlyExpanded = card.classList.contains('is-expanded');

          // Option: Close all others first (Accordion behavior)
          cards.forEach(c => {
            c.classList.remove('is-expanded');
            c.querySelector('.exp-header-wrap').setAttribute('aria-expanded', 'false');
          });

          // Toggle this one
          if (!isCurrentlyExpanded) {
            card.classList.add('is-expanded');
            header.setAttribute('aria-expanded', 'true');
          }
        });

        // Add keyboard accessibility
        header.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            header.click();
          }
        });
      });
    }
  }

  // ─── About section ───────────────────────────────────────
  function renderAboutSection() {
    const cardsWrap = document.querySelector('.about-cards');
    if (cardsWrap) {
      cardsWrap.innerHTML = renderAboutCards();
    }
  }

  // ─── Contact section ─────────────────────────────────────
  function renderContactSection() {
    const linksWrap = document.querySelector('.contact-links');
    if (linksWrap) {
      linksWrap.innerHTML = renderContactLinks(personal);
    }
  }

  // ─── Footer ──────────────────────────────────────────────
  function renderFooter() {
    const copy = document.getElementById('footer-copy');
    if (copy) {
      copy.textContent = `© ${new Date().getFullYear()} ${personal.name}. All rights reserved.`;
    }
  }

  // ─── Mobile nav toggle ───────────────────────────────────
  function initNavToggle() {
    const toggle = document.getElementById('nav-toggle');
    const links  = document.getElementById('nav-links');

    if (!toggle || !links) return;

    toggle.addEventListener('click', () => {
      const isOpen = links.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', isOpen);
      toggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');

      // Animate hamburger to X
      const spans = toggle.querySelectorAll('span');
      if (isOpen) {
        spans[0].style.transform = 'translateY(7px) rotate(45deg)';
        spans[1].style.opacity   = '0';
        spans[2].style.transform = 'translateY(-7px) rotate(-45deg)';
      } else {
        spans[0].style.transform = '';
        spans[1].style.opacity   = '';
        spans[2].style.transform = '';
      }
    });

    // Close when a link is clicked
    links.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        links.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        const spans = toggle.querySelectorAll('span');
        spans[0].style.transform = '';
        spans[1].style.opacity   = '';
        spans[2].style.transform = '';
      });
    });
  }

  // ─── Smooth scroll for anchor links ──────────────────────
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(a => {
      a.addEventListener('click', e => {
        const target = document.querySelector(a.getAttribute('href'));
        if (target) {
          e.preventDefault();
          const offset = parseInt(getComputedStyle(document.documentElement)
            .getPropertyValue('--nav-height') || '68');
          const top = target.getBoundingClientRect().top + window.scrollY - offset;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      });
    });
  }

  // ─── ScrollSpy for Active Nav Links ────────────────────────
  function initScrollSpy() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
    if (!sections.length || !navLinks.length) return;

    window.addEventListener('scroll', window.utils.throttle(() => {
      let current = '';
      const scrollY = window.scrollY;
      const offset = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-height') || '68') + 50;

      sections.forEach(section => {
        const sectionTop = section.offsetTop - offset;
        const sectionHeight = section.offsetHeight;
        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
          current = section.getAttribute('id');
        }
      });

      // Special case for reaching the bottom of the page (activates contact)
      if ((window.innerHeight + scrollY) >= document.body.offsetHeight - 50) {
        current = 'contact';
      }

      navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === `#${current}`) {
          link.classList.add('active');
        } else {
          // Keep active if current section is experience and we're looking at skills
          // or just clear it. We'll clear it for a clean look unless it's specifically matched.
          link.classList.remove('active');
        }
      });
    }, 100));
  }

  // ─── Theme Toggle ────────────────────────────────────────
  function initThemeToggle() {
    const btn = document.getElementById('theme-toggle');
    const iconSun = btn?.querySelector('.icon-sun');
    const iconMoon = btn?.querySelector('.icon-moon');
    if (!btn) return;

    function updateIcons(theme) {
      if (theme === 'dark') {
        if (iconSun) iconSun.style.display = 'block';
        if (iconMoon) iconMoon.style.display = 'none';
      } else {
        if (iconSun) iconSun.style.display = 'none';
        if (iconMoon) iconMoon.style.display = 'block';
      }
    }

    // Set initial state
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
    updateIcons(currentTheme);

    btn.addEventListener('click', () => {
      let theme = document.documentElement.getAttribute('data-theme');
      theme = theme === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', theme);
      localStorage.setItem('theme', theme);
      updateIcons(theme);
    });
  }

  // ─── Run after DOM is ready ───────────────────────────────
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

})();
