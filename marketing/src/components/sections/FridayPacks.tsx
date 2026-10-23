import Link from 'next/link';
import { Container } from '@/components/shared/Container';
import { RevealGroup } from '@/components/shared/RevealGroup';
import { CLIPS } from '@/components/showcase/clips';
import { MarketingShowcase } from '@/components/showcase/MarketingShowcase';
import { ShowcaseFigure } from '@/components/showcase/ShowcaseFigure';
import { ShowcaseStage } from '@/components/showcase/ShowcaseStage';

export function FridayPacks() {
  return (
    <section className="tone-surface border-b border-border py-28 md:py-36">
      <Container>
        <RevealGroup>
          <div data-reveal-item className="mx-auto max-w-[52ch] text-center">
            <div className="text-sm font-medium uppercase tracking-wide text-text-muted">Weekly Reporting</div>
            <h2 className="mt-3 text-3xl font-medium tracking-tight text-text-primary md:text-4xl">
              Weekly project reporting, organised.
            </h2>
            <p className="mx-auto mt-5 max-w-[46ch] text-text-secondary">
              Bring together workforce, progress photographs, Health &amp; Safety information,
              materials, project issues and next week&apos;s look ahead into a
              professional weekly report, built from the same project records already
              maintained in SureSign.
            </p>
            <p className="mx-auto mt-4 max-w-[44ch] text-sm leading-6 text-text-muted">
              Review, approve and issue the pack as a branded PDF, the same way each
              week. The project team stays responsible for what goes into it.
            </p>
          </div>

          <div data-reveal-item className="mx-auto mt-16 max-w-[17rem] md:max-w-5xl">
            <ShowcaseStage>
              <ShowcaseFigure label="Friday Pack" note="Reviewed before issue">
                <MarketingShowcase {...CLIPS.fridayPack} label="Short film of a Friday Pack being compiled in SureSign from the week's workforce, photographs, Health and Safety records, materials, issues and look-ahead, ready for review." />
              </ShowcaseFigure>
            </ShowcaseStage>
          </div>

          <p data-reveal-item className="mt-10 text-center text-sm text-text-muted">
            Available on Professional and Enterprise plans.{' '}
            <Link href="/pricing/compare" className="font-medium text-text-primary underline decoration-border-light underline-offset-4 hover:decoration-text-primary">
              Compare plans
            </Link>
          </p>
        </RevealGroup>
      </Container>
    </section>
  );
}
