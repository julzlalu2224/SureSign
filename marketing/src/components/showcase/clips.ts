import type { ShowcaseClip } from './MarketingShowcase';

const clip = (slug: string, width: number, height: number, poster = slug): ShowcaseClip => ({
  mp4: `/video/${slug}.mp4`,
  webm: `/video/${slug}.webm`,
  poster: `/video/${poster}.jpg`,
  width,
  height,
});

/** Registry of the rendered showcase files in /public/video (source: product-explainer repo). */
export const CLIPS = {
  hero: { desktop: clip('suresign-hero', 1920, 1080), mobile: clip('suresign-hero-portrait', 1080, 1350) },
  // The 8.2 s poster the renderer chose lands on a focus-pull blur; these are crisp 7 s frames.
  contract: {
    desktop: clip('suresign-ai-contracts', 1920, 1080, 'suresign-ai-contracts-poster'),
    mobile: clip('suresign-ai-contracts-square', 1080, 1080, 'suresign-ai-contracts-square-poster'),
  },
  payment: { desktop: clip('suresign-payment-workflow', 1920, 1080), mobile: clip('suresign-payment-workflow-square', 1080, 1080) },
  // No portrait/square workspace render exists: phones get the workspace-navigation loop instead.
  workspace: { desktop: clip('suresign-project-workspace', 1920, 1080), mobile: clip('suresign-loop-workspace-nav-square', 1080, 1080) },
  appointments: { desktop: clip('suresign-appointments', 1920, 1080), mobile: clip('suresign-appointments-square', 1080, 1080) },
  riskLoop: { desktop: clip('suresign-loop-risk-register-1440', 1440, 900), mobile: clip('suresign-loop-risk-register-square', 1080, 1080) },
  // 16:9 for desktop; a separately recomposed 9:16 (not a shrunken landscape) for phones.
  fridayPack: { desktop: clip('suresign-friday-pack-marketing', 1920, 1080), mobile: clip('suresign-friday-pack-marketing-vertical', 1080, 1920) },
  documentsLoop: { desktop: clip('suresign-loop-documents-1440', 1440, 900), mobile: clip('suresign-loop-documents-square', 1080, 1080) },
} satisfies Record<string, { desktop: ShowcaseClip; mobile: ShowcaseClip }>;
