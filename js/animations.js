/* LISTO. — Motion layer
   GSAP: cinematic entrance and section choreography.
   Motion: viewport reveals and micro-interactions.
   Lenis: optional smooth document scrolling.
   Libraries load asynchronously; CDN failures never block core tools. */
(() => {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer: fine)').matches;

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = src;
      script.async = true;
      script.onload = () => resolve(true);
      script.onerror = () => reject(new Error(`Unable to load ${src}`));
      document.head.appendChild(script);
    });
  }

  async function boot() {
    const gsapTask = loadScript('https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/gsap.min.js')
      .then(() => loadScript('https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/ScrollTrigger.min.js'))
      .catch((error) => { console.warn('[LISTO] GSAP unavailable:', error); });

    const lenisTask = loadScript('https://cdn.jsdelivr.net/npm/lenis@1.3.11/dist/lenis.min.js')
      .catch((error) => { console.warn('[LISTO] Lenis unavailable:', error); });

    const motionTask = import('https://cdn.jsdelivr.net/npm/motion@12.23.24/+esm')
      .catch((error) => { console.warn('[LISTO] Motion unavailable:', error); return null; });

    await Promise.all([gsapTask, lenisTask]);
    const Motion = await motionTask;
    if (reduceMotion) return;

    let lenis = null;
    try {
      if (window.Lenis) {
        lenis = new window.Lenis({
          autoRaf: false, smoothWheel: true, syncTouch: false,
          wheelMultiplier: 0.9, touchMultiplier: 1, anchors: true, lerp: 0.085
        });

        if (window.gsap) {
          window.gsap.ticker.add((time) => lenis.raf(time * 1000));
          window.gsap.ticker.lagSmoothing(0);
        } else {
          const raf = (time) => {
            if (!lenis) return;
            lenis.raf(time);
            requestAnimationFrame(raf);
          };
          requestAnimationFrame(raf);
        }

        const syncScrollLock = () => {
          const locked = document.body.classList.contains('modal-open')
            || document.body.classList.contains('view-open')
            || document.body.classList.contains('menu-open')
            || document.body.style.overflow === 'hidden';
          if (locked) lenis.stop();
          else lenis.start();
        };
        new MutationObserver(syncScrollLock).observe(document.body, {
          attributes: true, attributeFilter: ['class', 'style']
        });
        syncScrollLock();
      }
    } catch (error) {
      console.warn('[LISTO] Lenis initialization failed:', error);
    }

    try {
      if (window.gsap) {
        const heroItems = document.querySelectorAll(
          '.hero-copy .eyebrow, .hero-copy h1, .hero-copy .hero-description, .hero-copy .hero-actions, .hero-meta'
        );
        if (heroItems.length) {
          window.gsap.from(heroItems, {
            y: 20, opacity: 0, duration: 0.8, stagger: 0.09,
            ease: 'power3.out', clearProps: 'all', delay: 0.12
          });
        }

        if (window.ScrollTrigger) {
          window.gsap.registerPlugin(window.ScrollTrigger);
          window.gsap.utils.toArray('.section-shell').forEach((section) => {
            if (section.id === 'home' || section.classList.contains('hero')) return;
            window.gsap.fromTo(section, { y: 16, opacity: 0.92 }, {
              y: 0, opacity: 1, duration: 0.65, ease: 'power2.out',
              scrollTrigger: { trigger: section, start: 'top 88%', once: true }
            });
          });
        }
      }
    } catch (error) {
      console.warn('[LISTO] GSAP animation setup failed:', error);
    }

    try {
      if (Motion && typeof Motion.inView === 'function' && typeof Motion.animate === 'function') {
        document.querySelectorAll('.tool-card, .feature-card, .collection-card, .reference-card, .step-card')
          .forEach((element) => {
            element.style.willChange = 'transform, opacity';
            Motion.inView(element, () => {
              Motion.animate(element,
                { opacity: [0.72, 1], transform: ['translateY(12px)', 'translateY(0px)'] },
                { duration: 0.48, easing: [0.22, 1, 0.36, 1] }
              ).finished.finally(() => { element.style.willChange = ''; });
              return () => {};
            }, { amount: 0.12 });
          });

        if (finePointer) {
          document.querySelectorAll('.button, .small-button, .rail-tab').forEach((element) => {
            element.addEventListener('pointerenter', () =>
              Motion.animate(element, { scale: 1.025 }, { duration: 0.16 }));
            element.addEventListener('pointerleave', () =>
              Motion.animate(element, { scale: 1 }, { duration: 0.2 }));
          });
        }
      }
    } catch (error) {
      console.warn('[LISTO] Motion setup failed:', error);
    }

    window.LISTO_MOTION = { gsap: window.gsap || null, Motion: Motion || null, lenis };
  }

  boot().catch((error) => console.warn('[LISTO] Motion layer skipped:', error));
})();
