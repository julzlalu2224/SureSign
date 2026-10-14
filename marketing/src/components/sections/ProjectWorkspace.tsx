import { Container } from '@/components/shared/Container';
import { ShowcaseFigure } from '@/components/showcase/ShowcaseFigure';
import { MarketingShowcase } from '@/components/showcase/MarketingShowcase';
import { CLIPS } from '@/components/showcase/clips';

const FEATURED = ['Contracts', 'Commercial'];
const FOLDERS = [
  'Subcontracts', 'Payment Applications', 'Variations', 'Notices', 'RFIs', 'Adjudication',
  'Meetings', 'QA Reports', 'Snagging', 'Closeout', 'Site Reports', 'General Documents',
];

export function ProjectWorkspace() {
  return (
    <section className="tone-surface border-b border-border py-20 md:py-28">
      <Container>
        <div className="grid items-end gap-10 md:grid-cols-[1fr_0.8fr] md:gap-16">
        <div className="max-w-[52ch]">
          <h2 className="text-2xl font-medium tracking-tight text-text-primary md:text-3xl">
            Every project starts with the same workspace, already organised.
          </h2>
          <p className="mt-4 max-w-[46ch] text-text-secondary">
            Every project gets the same standard set of module folders on creation,
            mirrored to a local Windows folder if your team needs it. No one has to
            remember the structure because it&apos;s already there.
          </p>
        </div>
        <ShowcaseFigure label="Document library" note="Standard folders">
          <MarketingShowcase {...CLIPS.documentsLoop} progress mediaClassName="scale-[1.12]" label="Short loop of the project document library folders." />
        </ShowcaseFigure>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {FEATURED.map((folder) => (
            <div
              key={folder}
              className="col-span-2 rounded-xl border border-border bg-bg-base px-5 py-5 text-sm font-medium text-text-primary shadow-[var(--shadow-card)] transition-colors duration-200 hover:border-border-light sm:col-span-2"
            >
              {folder}
            </div>
          ))}
          {FOLDERS.map((folder) => (
            <div
              key={folder}
              className="rounded-xl border border-border bg-bg-base px-4 py-3.5 text-sm text-text-secondary transition-colors duration-200 hover:border-border-light hover:text-text-primary"
            >
              {folder}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
