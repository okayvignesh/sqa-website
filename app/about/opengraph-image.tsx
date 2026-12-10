import { renderOg } from '../../src/lib/og';
import { SigAbout } from '../../src/lib/og-signatures';

export const runtime = 'edge';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = 'About SimplifyQA, a Simplify3x product: ten years of making testing simple';

export default function OgImage() {
  return renderOg({
    eyebrow: 'About SimplifyQA',
    title: 'Ten years of making testing simple.',
    subtitle:
      'A Simplify3x product. Started in Bengaluru in 2016 with one customer and one idea: any tester should be able to automate.',
    path: 'simplifyqa.ai/about',
    signature: <SigAbout />,
  });
}
