import Link from 'next/link';
import { Container } from '@/components/shared/Container';
import { RevealGroup } from '@/components/shared/RevealGroup';
import { ShowcaseStage } from '@/components/showcase/ShowcaseStage';
import { MarketingShowcase } from '@/components/showcase/MarketingShowcase';
import { CLIPS } from '@/components/showcase/clips';

/**
 * Pattern D: full-bleed dark band directly under the hero. The hero keeps its
 * real dashboard screenshot (clean data); this band shows the montage, which
 * contains demo-project strings, at a controlled medium size. Band colour is
 * sampled from the clip's own background; the media layer's edges fade into it.
 */
export function HeroShowcaseBand() {
  return (
    <section aria-labelledby="showcase-title" className="overflow-hidden bg-[#121816] py-16 md:py-24">
      <Container>
        <RevealGroup>
          <div data-reveal-item className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-white/45">The product, in use</p>
              <h2 id="showcase-title" className="mt-3 max-w-[34ch] text-2xl font-medium tracking-tight text-[#f0ece6] md:text-3xl">
                Contracts, payments, risks and documents, in one project workspace.
              </h2>
            </div>
            <Link href="/product" className="text-sm font-medium text-white/70 underline decoration-white/25 underline-offset-4 transition-colors hover:text-white hover:decoration-white">
              Explore the product workflows
            </Link>
          </div>
        </RevealGroup>
      </Container>

      {/* Blueprint stage: hairlines run the full width of the band; the clip dissolves into it, no box. */}
      <div className="relative mt-10 border-y border-white/10 md:mt-12">
        <span aria-hidden className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-px -translate-x-[632px] bg-white/10 xl:block" />
        <span aria-hidden className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-px translate-x-[632px] bg-white/10 xl:block" />
        <ShowcaseStage className="mx-auto max-w-[1264px]">
          <MarketingShowcase
            {...CLIPS.hero}
            pausable
            label="Short recording of SureSign project screens: documents, the risk register and a payment application."
            mediaClassName="[mask-image:linear-gradient(to_right,transparent,black_9%,black_91%,transparent),linear-gradient(to_bottom,transparent,black_9%,black_91%,transparent)] [mask-composite:intersect]"
          />
        </ShowcaseStage>
      </div>
      <Container>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-1 font-mono text-[11px] uppercase tracking-[0.12em] text-white/40">
          <span>Recorded in the SureSign workspace</span>
          <span>Demo project data</span>
        </div>
      </Container>
    </section>
  );
}
