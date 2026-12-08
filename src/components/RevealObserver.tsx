'use client';
import { useEffect } from 'react';

// Fades sections in as they scroll into view. CSS lives in globals.css (.rv / .in).
export default function RevealObserver() {
  useEffect(() => {
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target as HTMLElement;
      el.classList.add('in');
      io.unobserve(el);
      setTimeout(() => el.style.setProperty('--d', '0s'), 1300);
    }), { threshold: 0.12 });
    document.querySelectorAll<HTMLElement>('.cat,.pc,.why>div,.jr>div,.promo,.nl,.head,.hbar').forEach((el, i) => {
      el.classList.add('rv');
      el.style.setProperty('--d', `${(i % 4) * 80}ms`);
      io.observe(el);
    });
    return () => io.disconnect();
  }, []);
  return null;
}
