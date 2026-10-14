import { Container } from '@/components/shared/Container';
import { MarketingShowcase } from '@/components/showcase/MarketingShowcase';
import { CLIPS } from '@/components/showcase/clips';

const REVIEW_STEPS = [
  {
    number: '01',
    title: 'Extract',
    detail: 'Parties, dates, payment rules, risks and obligations are organised for review.',
  },
  {
    number: '02',
    title: 'Review',
    detail: 'You check the extraction against the source, correct anything wrong and resolve what is uncertain.',
  },
  {
    number: '03',
    title: 'Confirm',
    detail: 'Only confirmed information is used to populate the Commercial and Risk workflows.',
  },
];

export function ContractAnalysis() {
  return (
    <section
      id="contract-analysis"
      className="tone-surface border-b border-border py-24 md:py-36"
      aria-labelledby="human-review-title"
    >
      <Container>
        <div className="grid gap-10 md:grid-cols-[1.18fr_0.82fr] md:items-end md:gap-20">
          <div>
            <p className="flex items-center gap-3 text-sm font-medium text-text-muted">
              <span aria-hidden className="h-px w-8 bg-text-muted" />
              Contract intelligence, with a human checkpoint
            </p>
            <h2
              id="human-review-title"
              className="mt-5 max-w-[18ch] text-4xl font-medium leading-[1.02] tracking-[-0.045em] text-text-primary text-balance md:text-6xl"
            >
              SureSign extracts the detail. You make the call.
            </h2>
          </div>

          <div className="md:pb-1">
            <p className="max-w-[46ch] text-base leading-7 text-text-secondary">
              SureSign extracts structured information from an uploaded contract for you to
              inspect, correct and confirm before any of it is used in the project workspace.
            </p>
            <div className="contract-review-approval mt-6 inline-flex items-center gap-2.5 border-l-2 pl-3 text-sm font-medium text-text-primary">
              <span aria-hidden className="relative flex size-2">
                <span className="contract-review-dot absolute inline-flex size-full animate-ping rounded-full opacity-50" />
                <span className="contract-review-dot relative inline-flex size-2 rounded-full" />
              </span>
              Nothing is used until you confirm it
            </div>
          </div>
        </div>

        <div className="contract-review-panel mt-14 overflow-hidden rounded-[1.75rem] md:mt-20">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-4 md:px-7">
            <div className="flex items-center gap-3">
              <span className="font-mono text-[10px] tracking-[0.16em] text-white/45">CONTRACT REVIEW</span>
              <span aria-hidden className="h-3 w-px bg-white/15" />
              <span className="font-mono text-xs text-white/70">contract.pdf</span>
            </div>
            <span className="contract-review-accent flex items-center gap-2 font-mono text-[10px] tracking-[0.12em]">
              <span aria-hidden className="contract-review-dot size-1.5 rounded-full" />
              HUMAN REVIEW REQUIRED
            </span>
          </div>

          <div className="grid lg:grid-cols-[minmax(0,1.58fr)_minmax(19rem,0.72fr)]">
            <figure className="relative overflow-hidden border-b border-white/10 lg:border-b-0 lg:border-r">
              <MarketingShowcase
                {...CLIPS.contract}
                label="Short recording: a contract is analysed, reviewed and confirmed, then the confirmed terms appear in the Commercial and Risk screens."
                pausable
                progress
              />
              <figcaption className="sr-only">
                Contract analysis moving through extraction, review and confirmation.
              </figcaption>
            </figure>

            <div className="flex flex-col px-6 py-7 md:px-8 md:py-9 lg:px-9">
              <div>
                <p className="font-mono text-[10px] tracking-[0.16em] text-white/40">CONTROLLED WORKFLOW</p>
                <h3 className="mt-3 max-w-[16ch] text-2xl font-medium leading-tight tracking-[-0.03em] text-white md:text-3xl">
                  From source document to confirmed project data.
                </h3>
              </div>

              <ol className="mt-8 border-t border-white/10">
                {REVIEW_STEPS.map((step, index) => (
                  <li
                    key={step.number}
                    className="group grid grid-cols-[2.25rem_1fr] gap-3 border-b border-white/10 py-5"
                  >
                    <span
                      className={`font-mono text-xs ${index === REVIEW_STEPS.length - 1 ? 'contract-review-accent' : 'text-white/35'}`}
                    >
                      {step.number}
                    </span>
                    <div>
                      <h4 className="text-sm font-medium text-white">{step.title}</h4>
                      <p className="mt-1.5 text-sm leading-6 text-white/55">{step.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>

              <p className="mt-6 max-w-[38ch] text-xs leading-5 text-white/40 lg:mt-auto lg:pt-8">
                SureSign supports your review. It does not make contractual decisions, and responsibility for the contract stays with you.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
