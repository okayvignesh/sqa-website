import { renderOg } from '../../src/lib/og';
import { SigPricing } from '../../src/lib/og-signatures';

export const runtime = 'edge';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = 'SimplifyQA pricing: the ALM package plus automation add-ons';

export default function OgImage() {
  return renderOg({
    eyebrow: 'Pricing',
    title: 'Start with the platform. Add what you test.',
    subtitle:
      'Every plan includes the full ALM package. Add automation for the technologies you test. Includes a 14-day pilot.',
    path: 'simplifyqa.ai/pricing',
    signature: <SigPricing />,
  });
}
