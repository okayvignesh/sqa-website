import { renderOg } from '../src/lib/og';
import { SigAbout } from '../src/lib/og-signatures';

export const runtime = 'edge';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = 'SimplifyQA: plan, build, test and ship in one workspace';

// Site-wide fallback OG. Used by any route without its own opengraph-image
// (e.g. /contact, /integrations, /security, /newsletters, legal pages). Reuses
// the About signature - the QA sigil is the truest brand mark we have.
export default function OgImage() {
  return renderOg({
    eyebrow: 'SimplifyQA',
    title: 'From idea to production.',
    subtitle:
      'Project management, test management and no-code test automation in one workspace. A Simplify3x product.',
    path: 'simplifyqa.ai',
    signature: <SigAbout />,
  });
}
