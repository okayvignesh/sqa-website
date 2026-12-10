import LiveAboutPage from '../../src/redesign/live/LiveAboutPage';
import { BreadcrumbJsonLd, buildMetadata } from '../../src/lib/seo';

export const metadata = buildMetadata({
  title: 'About',
  description:
    'SimplifyQA is a product of Simplify3x. It began in Bengaluru in 2016 with one customer and one idea: any tester should be able to plan, automate, run and prove their testing without writing code.',
  path: '/about',
  image: '/about/opengraph-image',
});

export default function Page() {
  return (
    <>
      <BreadcrumbJsonLd trail={[{ name: 'Home', path: '/' }, { name: 'About', path: '/about' }]} />
      <LiveAboutPage />
    </>
  );
}
