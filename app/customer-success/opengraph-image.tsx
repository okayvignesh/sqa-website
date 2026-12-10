import { renderOg } from '../../src/lib/og';
import { SigCustomerSuccess } from '../../src/lib/og-signatures';

export const runtime = 'edge';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = 'SimplifyQA customers: the enterprises that run their testing on it';

export default function OgImage() {
  return renderOg({
    eyebrow: 'Customers',
    title: 'Trusted by enterprise quality teams.',
    subtitle:
      'Banking, airlines, mobility, healthcare, pharma, education and public services, across Asia, Africa and North America.',
    path: 'simplifyqa.ai/customer-success',
    signature: <SigCustomerSuccess />,
  });
}
