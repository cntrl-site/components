import { useEffect } from 'react';

const SCROLLABLE_SELECTOR = '[data-lightbox-scrollable]';

export const useLightboxScrollLock = (active = true) => {
  useEffect(() => {
    if (!active) return;

    // Keep window.scrollY unchanged: public sites drive scroll keyframes from it.
    const originalBodyOverflow = document.body.style.overflow;
    const originalHtmlOverflow = document.documentElement.style.overflow;

    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    const preventScroll = (event: TouchEvent) => {
      const target = event.target;
      if (target instanceof Element && target.closest(SCROLLABLE_SELECTOR)) {
        return;
      }
      event.preventDefault();
    };

    document.addEventListener('touchmove', preventScroll, { passive: false });

    return () => {
      document.removeEventListener('touchmove', preventScroll);
      document.body.style.overflow = originalBodyOverflow;
      document.documentElement.style.overflow = originalHtmlOverflow;
    };
  }, [active]);
};
