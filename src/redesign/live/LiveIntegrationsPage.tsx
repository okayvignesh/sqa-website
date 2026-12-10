'use client';

/* /integrations: what SimplifyQA connects to today. The list is INTEGRATION_GROUPS in company.ts;
   add a tool there only when the product supports it. */

import { ArrowRight, Link2 } from 'lucide-react';
import { KitIcon, LiveCTA, LivePage } from './parts';
import { COMPANY, INTEGRATION_GROUPS } from './company';
import { openBookDemo } from '../enquiry/bookDemo';

export default function LiveIntegrationsPage() {
  return (
    <LivePage>
      <section className="lv-hero left" style={{ paddingBottom: 10 }}>
        <div className="lv-wrap">
          <span className="eyebrow">
            <Link2 /> Integrations
          </span>
          <h1>
            Fits the tools
            <br />
            <span className="gradient-text">your team already uses.</span>
          </h1>
          <p className="lv-lede">
            Two-way sync with Jira and Azure DevOps, notifications in Slack and Microsoft Teams, runs started from
            any CI tool, and mobile tests on the device cloud you choose.
          </p>
        </div>
      </section>

      <section style={{ padding: '34px 0 80px' }}>
        <div className="lv-wrap">
          <div className="lv-groups">
            {INTEGRATION_GROUPS.map((g) => (
              <div className="lv-card" key={g.title}>
                <h3>{g.title}</h3>
                <p>{g.text}</p>
                <div className="lv-tiles">
                  {g.items.map((it) => (
                    <span className="lv-tile" key={it.name}>
                      {it.logo ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={`/stage/logos/${it.logo}.svg`} alt="" loading="lazy" />
                      ) : (
                        <KitIcon name={it.icon || 'link'} />
                      )}
                      {it.name}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="lv-band" style={{ marginTop: 28 }}>
            <h3>Need something that is not on the list?</h3>
            <p>
              Runs can be started and their results read through the REST API. Tell us the tool and what you want
              it to do, and we will say plainly whether it works today.
            </p>
            <div className="lv-cta-row" style={{ justifyContent: 'flex-start', marginTop: 6 }}>
              <button
                type="button"
                className="btn-primary btn-sm"
                onClick={() => openBookDemo({ source: 'integrations', interest: 'Integration question: ' })}
              >
                Ask us <ArrowRight />
              </button>
              <a className="btn-ghost btn-sm" href={COMPANY.docsUrl} target="_blank" rel="noopener noreferrer"
                 style={{ background: 'rgba(255,255,255,.08)', color: '#fff', borderColor: 'rgba(255,255,255,.22)' }}>
                Read the docs
              </a>
            </div>
          </div>
        </div>
      </section>
      <LiveCTA />
    </LivePage>
  );
}
