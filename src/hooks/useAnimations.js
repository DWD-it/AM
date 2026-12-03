import { useEffect, useState, useRef } from 'react';

/**
 * Custom hook to detect when an element enters the viewport.
 * Returns [ref, isVisible] — attach ref to element, isVisible triggers animations.
 */
export function useInView(options = {}) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) {
      setIsVisible(true);
      return;
    }

    let revealed = false;
    let observer = null;

    const reveal = () => {
      if (revealed) return;
      revealed = true;
      setIsVisible(true);
      if (observer) observer.disconnect();
    };

    // Reveal straight away when the element is already on screen at mount,
    // so above-the-fold content never waits on an observer callback.
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      reveal();
      return;
    }

    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) reveal();
        },
        { threshold: options.threshold || 0.15, rootMargin: options.rootMargin || '0px' }
      );
      observer.observe(el);
    }

    // Safety net: some mobile browsers and in-app webviews never deliver an
    // intersection callback. Content must still appear, so reveal it anyway.
    const timer = setTimeout(reveal, options.fallbackMs || 1500);

    return () => {
      clearTimeout(timer);
      if (observer) observer.disconnect();
    };
  }, []);

  return [ref, isVisible];
}

/**
 * Custom hook for scroll-based parallax values.
 * Returns the current scroll Y position.
 */
export function useScrollY() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return scrollY;
}

/**
 * Custom hook to track mouse position for parallax effects.
 * Returns { x, y } normalized to [-1, 1].
 */
export function useMouseParallax() {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      setPosition({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return position;
}
