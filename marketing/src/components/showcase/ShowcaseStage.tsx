'use client';

import { useEffect, useRef } from 'react';
import { getGsap } from '@/lib/gsap';
import { useReducedMotion } from '@/lib/useReducedMotion';

/**
 * Page-level reveal for a showcase clip: the stage opens from an inset window
 * to full size once, as it scrolls in. The clip's own motion stays Remotion's.
 */
export function ShowcaseStage({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || !ref.current) return;
    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ref.current,
        { clipPath: 'inset(10% 7% 10% 7% round 28px)', autoAlpha: 0.4 },
        { clipPath: 'inset(0% 0% 0% 0% round 0px)', autoAlpha: 1, duration: 1.2, ease: 'power3.out', clearProps: 'clipPath', scrollTrigger: { trigger: ref.current, start: 'top 82%', once: true } },
      );
    }, ref);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
