'use client';

import { useEffect, useRef } from 'react';
import { Container } from '@/components/shared/Container';
import { MarketingShowcase } from '@/components/showcase/MarketingShowcase';
import { CLIPS } from '@/components/showcase/clips';
import { getGsap } from '@/lib/gsap';
import { useReducedMotion } from '@/lib/useReducedMotion';

const DATES = [
  { label: 'Due date', detail: 'Calculated from the confirmed contract.' },
  { label: 'Payment notice deadline', detail: 'The date the notice must be issued by.' },
  { label: 'Pay less notice deadline', detail: 'Where the certified sum is disputed.' },
  { label: 'Final date for payment', detail: 'The deadline the chain protects.' },
];

/**
 * Pattern A: editorial stage. Headline above, the clip spanning the container,
 * the four statutory dates as typographic labels beneath it. The clip itself
 * demonstrates the dates, so no second timeline is drawn here; GSAP only
 * reveals the labels one at a time as the section enters.
 */
export function PaymentCycle() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || !ref.current) return;
    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-date]',
        { autoAlpha: 0, y: 12 },
        { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.18, ease: 'power2.out', scrollTrigger: { trigger: '[data-dates]', start: 'top 85%', once: true } },
      );
      gsap.fromTo(
        '[data-frame]',
        { autoAlpha: 0, y: 20 },
        { autoAlpha: 1, y: 0, duration: 0.7, ease: 'power2.out', scrollTrigger: { trigger: '[data-frame]', start: 'top 85%', once: true } },
      );
    }, ref);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section ref={ref} id="payment-cycle" aria-labelledby="payment-cycle-title" className="border-b border-border py-24 md:py-36">
      <Container>
        <div className="grid gap-6 md:grid-cols-[1.2fr_0.8fr] md:items-end md:gap-20">
          <div>
            <p className="text-sm font-medium text-text-muted">Commercial workflow</p>
            <h2 id="payment-cycle-title" className="mt-3 max-w-[16ch] text-4xl font-medium tracking-tighter text-text-primary text-balance md:text-6xl">
              Keep the payment cycle visible.
            </h2>
          </div>
          <p className="max-w-[40ch] text-text-secondary">
            Applications, certificates, notices and key dates sit in one commercial workflow,
            with each date calculated from the confirmed contract rules.
          </p>
        </div>

        <div data-frame className="mx-auto mt-12 max-w-[1240px] overflow-hidden rounded-2xl border border-border shadow-[var(--shadow-deep)] md:mt-16">
          <MarketingShowcase
            {...CLIPS.payment}
            label="Recording of a new payment application in SureSign showing the due date, notice deadlines and final date for payment."
          />
        </div>

        <ol data-dates className="mx-auto mt-10 grid max-w-[1240px] border-t border-border-light sm:grid-cols-2 md:grid-cols-4">
          {DATES.map((d, i) => (
            <li key={d.label} data-date className="relative border-b border-border py-5 pr-6 md:border-b-0 md:pt-6">
              <span className="font-mono text-xs text-text-muted">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-2 text-base font-medium tracking-tight text-text-primary">{d.label}</h3>
              <p className="mt-1.5 max-w-[26ch] text-sm leading-6 text-text-secondary">{d.detail}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
