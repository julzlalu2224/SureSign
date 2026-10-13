import { Container } from '@/components/shared/Container';
import { AiEngineSequence } from '@/components/sections/AiEngineSequence';
import { MarketingShowcase } from '@/components/showcase/MarketingShowcase';
import { CLIPS } from '@/components/showcase/clips';

export function ContractAnalysis() {
  return (
    <section className="border-b border-border py-24 md:py-32" aria-labelledby="human-review-title">
      <Container>
        <div className="grid items-center gap-14 md:grid-cols-[1.1fr_0.9fr] md:gap-20">
          <div className="order-2 md:order-1">
            <AiEngineSequence />
          </div>
          <div className="order-1 md:order-2">
            <div className="text-sm font-medium uppercase tracking-wide text-text-muted">
              Human-reviewed contract intelligence
            </div>
            <h2 id="human-review-title" className="mt-3 text-3xl font-medium tracking-tight text-text-primary">
              Nothing is used until a person reviews and confirms it.
            </h2>
            <p className="mt-4 max-w-[48ch] text-text-secondary">
              SureSign helps extract parties, key dates, payment rules and programme
              milestones from an uploaded contract. A user inspects and corrects the
              output before confirming it. Only confirmed information is used to populate
              downstream workflows.
            </p>
            <p className="mt-4 max-w-[48ch] text-sm leading-6 text-text-muted">
              SureSign does not silently make contractual decisions. The project team
              remains responsible for professional review and administration.
            </p>
          </div>
        </div>

        <div className="mt-20 grid items-end gap-8 md:grid-cols-[1.6fr_0.8fr] md:gap-14">
          <figure className="overflow-hidden rounded-2xl border border-border shadow-[var(--shadow-card)] md:max-w-[900px]">
            <MarketingShowcase
              {...CLIPS.contract}
              label="Short recording: a contract is analysed, reviewed and confirmed, then the confirmed terms appear in the Commercial and Risk screens."
            />
          </figure>
          <div className="md:pb-2">
            <h3 className="text-2xl font-medium tracking-tight text-text-primary md:text-3xl">Extract, review and confirm key contract information.</h3>
            <p className="mt-4 max-w-[44ch] text-text-secondary">
              Confirmed terms then appear in the Commercial and Risk screens of the project workspace.
            </p>
            <p className="mt-4 max-w-[48ch] text-sm leading-6 text-text-muted">
              The opening scene is a process illustration. The screens that follow are the product.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
