'use client';

/* /security: what an enterprise buyer's security team asks first. Only three kinds of statement
   are allowed here: what is in the product, where it can run, and what the company has published
   (its certificate and report on simplify3x.com). Lists are in company.ts. */

import { ArrowRight, ShieldCheck } from 'lucide-react';
import { LiveCTA, LivePage } from './parts';
import { COMPANY, SECURITY_HOSTING, SECURITY_PRODUCT } from './company';
import { openBookDemo } from '../enquiry/bookDemo';

export default function LiveSecurityPage() {
  return (
    <LivePage>
      <section className="lv-hero left" style={{ paddingBottom: 10 }}>
        <div className="lv-wrap">
          <span className="eyebrow">
            <ShieldCheck /> Security
          </span>
          <h1>
            Your controls,
            <br />
            <span className="gradient-text">your environment.</span>
          </h1>
          <p className="lv-lede">
            What is built into SimplifyQA, where it can run, and the certificates held by {COMPANY.name}, the
            company that builds it.
          </p>
        </div>
      </section>

      <section style={{ padding: '34px 0 30px' }}>
        <div className="lv-wrap">
          <div className="lv-band">
            <h3>Certificates</h3>
            <p>
              {COMPANY.legalName} is certified to ISO/IEC 27001:2022 for information security management, and has
              a SOC 2 Type 2 report. Both are shown on{' '}
              <a href={COMPANY.url} target="_blank" rel="noopener noreferrer">
                simplify3x.com
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      <section className="lv-sec" style={{ paddingTop: 50, paddingBottom: 60 }}>
        <div className="lv-wrap">
          <div className="lv-sec-head" style={{ marginBottom: 24 }}>
            <h2>In the product</h2>
          </div>
          <div className="lv-facts">
            {SECURITY_PRODUCT.map(([title, text]) => (
              <div key={title}>
                <b>{title}</b>
                <span>{text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="lv-sec soft" style={{ paddingTop: 70, paddingBottom: 70 }}>
        <div className="lv-wrap">
          <div className="lv-sec-head" style={{ marginBottom: 24 }}>
            <h2>Where it runs</h2>
          </div>
          <div className="lv-facts">
            {SECURITY_HOSTING.map(([title, text]) => (
              <div key={title}>
                <b>{title}</b>
                <span>{text}</span>
              </div>
            ))}
          </div>
          <div className="lv-card" style={{ marginTop: 30, maxWidth: 760 }}>
            <h3>Have a security questionnaire?</h3>
            <p>Send it to us. Your account owner returns it with the answers and the documents you ask for.</p>
            <div>
              <button
                type="button"
                className="btn-primary btn-sm"
                onClick={() => openBookDemo({ source: 'security', interest: 'Security questionnaire: ' })}
              >
                Contact us <ArrowRight />
              </button>
            </div>
          </div>
        </div>
      </section>
      <LiveCTA />
    </LivePage>
  );
}
