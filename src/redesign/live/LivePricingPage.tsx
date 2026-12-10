'use client';

/* /pricing: the ALM package is always included; the visitor switches on automation for the
   technologies they test and takes that package to a demo. No prices are shown: they are
   set for team size and deployment on the demo call. */

import { useState } from 'react';
import { ArrowRight, Store } from 'lucide-react';
import { LiveCTA, LivePage } from './parts';
import { ADDONS, ALM_PACKAGE } from './data';
import { openBookDemo } from '../enquiry/bookDemo';

export default function LivePricingPage() {
  const [on, setOn] = useState<boolean[]>(() => ADDONS.map((_, i) => i < 2));
  const picked = ADDONS.filter((_, i) => on[i]).map(([name]) => name);

  return (
    <LivePage>
      <section className="lv-hero left">
        <div className="lv-wrap">
          <span className="eyebrow">
            <Store /> Pricing
          </span>
          <h1>
            Start with the platform.
            <br />
            <span className="gradient-text">Add what you test.</span>
          </h1>
          <p className="lv-lede">
            Every plan includes the full ALM package. Switch on automation only for the technologies your team tests,
            then take your package to a demo.
          </p>
          <div className="lv-price" style={{ marginTop: 44 }}>
            <div style={{ display: 'grid', gap: 12 }}>
              <div className="lv-card">
                <h3>ALM package, always included</h3>
                <p>{ALM_PACKAGE}</p>
              </div>
              {ADDONS.map(([name, text], i) => (
                <label className="lv-addon" key={name}>
                  <input
                    type="checkbox"
                    checked={on[i]}
                    onChange={(e) => setOn((cur) => cur.map((v, j) => (j === i ? e.target.checked : v)))}
                  />
                  <span>
                    <b>{name}</b>
                    <span>{text}</span>
                  </span>
                </label>
              ))}
            </div>
            <div className="lv-pkg" aria-live="polite">
              <span className="lv-small">Your package</span>
              <h3>
                ALM package
                {picked.length ? ` + ${picked.length} add-on${picked.length > 1 ? 's' : ''}` : ''}
              </h3>
              <ul>
                <li>ALM package</li>
                {picked.map((name) => (
                  <li key={name}>{name}</li>
                ))}
              </ul>
              <p className="lv-small">Priced for your team size and deployment. Includes a 14-day pilot.</p>
              <button
                className="btn-primary btn-sm"
                type="button"
                onClick={() => openBookDemo({ interest: ['ALM package', ...picked].join(' + '), source: 'pricing' })}
              >
                Book a demo with this package <ArrowRight />
              </button>
            </div>
          </div>
        </div>
      </section>
      <LiveCTA />
    </LivePage>
  );
}
