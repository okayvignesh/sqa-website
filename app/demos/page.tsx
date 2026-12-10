import LiveDemosPage from '../../src/redesign/live/LiveDemosPage';
import { BreadcrumbJsonLd, buildMetadata } from '../../src/lib/seo';
import { SITE_URL } from '../../src/lib/site';
import { SCENES, SCENE_ORDER } from '../../src/redesign/live/stage/scenes';

export const metadata = buildMetadata({
  title: 'Demos',
  description:
    'Twenty-one SimplifyQA demos, each drawn live in the page from a short script: AI recording, no-code automation on web, mobile, desktop, mainframe, SAP, API and database, schedules, self-healing, e-signature and reports. Pick one, then pause, replay or open any chapter.',
  path: '/demos',
});

// The list of demos for search engines; the page itself plays them.
const listJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'SimplifyQA demos',
  itemListElement: SCENE_ORDER.map((id, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: SCENES[id].title,
    description: SCENES[id].sum,
    url: `${SITE_URL}/demos?scene=${id}`,
  })),
};

export default function Page() {
  return (
    <>
      <BreadcrumbJsonLd trail={[{ name: 'Home', path: '/' }, { name: 'Demos', path: '/demos' }]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(listJsonLd) }} />
      <LiveDemosPage />
    </>
  );
}
