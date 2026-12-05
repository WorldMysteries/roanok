/**
 * Музей Роанок · «CROATOAN»
 * GSAP Page Transitions, ScrollTrigger Parallax & Core Museum Navigation
 */
(function () {
  'use strict';

  var prefersReducedMotion = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function initPageCurtain() {
    var curtain = document.getElementById('page-curtain');
    if (!curtain || typeof window.gsap === 'undefined') return;

    if (!prefersReducedMotion) {
      window.gsap.set(curtain, { opacity: 1, yPercent: 0 });
      window.gsap.to(curtain, {
        opacity: 0,
        duration: 0.55,
        ease: 'power2.out',
        delay: 0.06,
        onComplete: function () {
          curtain.classList.remove('is-active');
        }
      });
    } else {
      curtain.style.opacity = '0';
      curtain.classList.remove('is-active');
    }

    var links = document.querySelectorAll('a[data-transition]');
    links.forEach(function (link) {
      link.addEventListener('click', function (e) {
        var href = link.getAttribute('href');
        if (!href || href.startsWith('#') || e.metaKey || e.ctrlKey || e.shiftKey) return;

        e.preventDefault();
        if (prefersReducedMotion) {
          window.location.href = href;
          return;
        }

        var hallLabel = link.getAttribute('data-hall') || 'Переход в зал';
        var hallTitle = link.getAttribute('data-title') || 'Архив Роанока';
        var hallNode = curtain.querySelector('.page-curtain__hall');
        var titleNode = curtain.querySelector('.page-curtain__title');
        if (hallNode) hallNode.textContent = hallLabel;
        if (titleNode) titleNode.textContent = hallTitle;

        curtain.classList.add('is-active');
        window.gsap.to(curtain, {
          opacity: 1,
          duration: 0.36,
          ease: 'power2.inOut',
          onComplete: function () {
            window.location.href = href;
          }
        });
      });
    });
  }

  function initScrollEffects() {
    if (typeof window.gsap === 'undefined') return;

    if (typeof window.ScrollTrigger !== 'undefined') {
      window.gsap.registerPlugin(window.ScrollTrigger);
    }

    var progressBar = document.getElementById('scroll-progress');
    if (progressBar && typeof window.ScrollTrigger !== 'undefined' && !prefersReducedMotion) {
      window.gsap.to(progressBar, {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: document.body,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.15
        }
      });
    }

    if (prefersReducedMotion || typeof window.ScrollTrigger === 'undefined') return;

    // Hero and feature image parallax
    var parallaxEls = document.querySelectorAll('[data-parallax]');
    parallaxEls.forEach(function (el) {
      var depth = parseFloat(el.getAttribute('data-parallax')) || 14;
      window.gsap.to(el, {
        yPercent: depth,
        ease: 'none',
        scrollTrigger: {
          trigger: el.parentElement || el,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      });
    });

    // Smooth section & card reveals (compositor-only y & opacity)
    var revealEls = document.querySelectorAll('.reveal-block');
    revealEls.forEach(function (el) {
      window.gsap.from(el, {
        y: 26,
        opacity: 0,
        duration: 0.72,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 86%',
          once: true
        }
      });
    });
  }

  function initMobileMenu() {
    var toggleBtn = document.getElementById('mobile-menu-toggle');
    var drawer = document.getElementById('mobile-nav-drawer');
    if (!toggleBtn || !drawer) return;

    toggleBtn.addEventListener('click', function () {
      var isOpen = drawer.classList.toggle('is-open');
      toggleBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      toggleBtn.textContent = isOpen ? 'Закрыть' : 'Меню';
    });
  }

  function initFloorplanModal() {
    var openBtn = document.getElementById('open-floorplan-btn');
    var modal = document.getElementById('floorplan-modal');
    if (!openBtn || !modal) return;

    var closeBtns = modal.querySelectorAll('[data-close-modal]');

    function openModal() {
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      if (!prefersReducedMotion && typeof window.gsap !== 'undefined') {
        var dialog = modal.querySelector('.museum-modal__dialog');
        if (dialog) {
          window.gsap.fromTo(dialog, { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.28, ease: 'power2.out' });
        }
      }
    }

    function closeModal() {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
    }

    openBtn.addEventListener('click', openModal);
    closeBtns.forEach(function (btn) {
      btn.addEventListener('click', closeModal);
    });
    modal.addEventListener('click', function (e) {
      if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal.classList.contains('is-open')) {
        closeModal();
      }
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initPageCurtain();
    initScrollEffects();
    initMobileMenu();
    initFloorplanModal();
  });
})();
