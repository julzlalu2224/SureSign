import { Container } from '@/components/shared/Container';
import { RevealGroup } from '@/components/shared/RevealGroup';
import { MarketingShowcase } from '@/components/showcase/MarketingShowcase';
import { CLIPS } from '@/components/showcase/clips';

const MODULES = ['Contracts', 'Commercial', 'Programme', 'Risks', 'Documents', 'Site records'];

/**
 * Pattern C: cropped product window. Module names are set as editorial
 * typography on the left; the clip bleeds off the right edge of the viewport
 * so the product reads as larger than the page rather than as a card.
 */
export function WorkspaceShowcase() {
  return (
    <section aria-labelledby="workspace-title" className="overflow-x-clip bg-[#0d0d0d] py-24 text-[#f0ece6] md:py-32">
      <Container>
        <RevealGroup className="grid gap-12 md:grid-cols-[0.62fr_1.38fr] md:items-center md:gap-14">
          <div>
            <p data-reveal-item className="font-mono text-xs uppercase tracking-[0.14em] text-white/45">Project workspace</p>
            <h2 data-reveal-item id="workspace-title" className="mt-3 max-w-[14ch] text-3xl font-medium tracking-tight text-balance md:text-5xl">
              One workspace for the whole project.
            </h2>
            <p data-reveal-item className="mt-5 max-w-[38ch] text-white/60">
              Every project opens with the same structure, so the contract, the commercial
              position and the site record are always in the same place.
            </p>
            <ul data-reveal-item className="mt-8 border-t border-white/15">
              {MODULES.map((m) => (
                <li key={m} className="border-b border-white/10 py-2.5 text-lg tracking-tight text-white/80 md:text-xl">
                  {m}
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal-item className="md:-mr-[max(2.5rem,calc((100vw-1400px)/2+2.5rem))]">
            <MarketingShowcase
              {...CLIPS.workspace}
              label="Recording of the SureSign project workspace: contract, commercial and risk register screens."
              className="md:[mask-image:linear-gradient(to_right,transparent,black_4%)]"
            />
          </div>
        </RevealGroup>
      </Container>
    </section>
  );
}
