'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function Motion() {
  const pathname = usePathname();
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const motion = gsap.matchMedia();
    motion.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('[data-hero-motion]', { y: 20, duration: 0.75, stagger: 0.09, ease: 'power3.out', clearProps: 'transform' });
      for (const section of gsap.utils.toArray('[data-reveal]')) {
        if (section.getBoundingClientRect().top < window.innerHeight) continue;
        gsap.from(section, {
          y: 18, opacity: 0.65, duration: 0.65, clearProps: 'transform,opacity', ease: 'power2.out',
          scrollTrigger: { trigger: section, start: 'top 92%', once: true },
        });
      }
    });
    return () => motion.revert();
  }, [pathname]);
  return null;
}
