'use client';

/* /newsletters (all issues) and /newsletters/<slug> (one issue).
   Issues are written in the admin editor: Admin > Newsletters > New newsletter. */

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Check, Link2, Newspaper } from 'lucide-react';
import { LiveCTA, LivePage } from '../live/parts';
import type { PublicPost } from '../../lib/posts';
import './prose.css';

const day = (iso: string) =>
  new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export function NewslettersPage({ issues }: { issues: PublicPost[] }) {
  return (
    <LivePage>
      <section className="lv-hero left" style={{ paddingBottom: 10 }}>
        <div className="lv-wrap">
          <span className="eyebrow">
            <Newspaper /> Newsletters
          </span>
          <h1>
            News from the team
            <br />
            <span className="gradient-text">behind SimplifyQA.</span>
          </h1>
          <p className="lv-lede">
            Written by the people who build, sell and support SimplifyQA. Every issue stays here to read.
          </p>
        </div>
      </section>

      <section style={{ padding: '40px 0 90px' }}>
        <div className="lv-wrap">
          {issues.length === 0 ? (
            <p className="lv-muted">The first issue is on its way.</p>
          ) : (
            <div className="lv-issues">
              {issues.map((i) => (
                <Link key={i.slug} href={`/newsletters/${i.slug}`} className="lv-issue">
                  <span className="cover">
                    {i.featuredImage ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={i.featuredImage} alt="" loading="lazy" />
                    ) : (
                      <>
                        <small>{i.tags[0] || 'Newsletter'}</small>
                        <b>{i.title}</b>
                      </>
                    )}
                  </span>
                  <span className="bd">
                    <span className="by">
                      {day(i.publishedAt)}
                      {i.author.name ? ` · ${i.author.name}` : ''}
                    </span>
                    {i.featuredImage && <b style={{ font: '600 18px/1.25 var(--display)' }}>{i.title}</b>}
                    <p>{i.excerpt}</p>
                    <span className="lv-link" style={{ fontSize: 14 }}>
                      Read the issue <ArrowRight />
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
      <LiveCTA />
    </LivePage>
  );
}

/** Copies the page address; uses the phone's share sheet where there is one. */
export function ShareButton({ title }: { title: string }) {
  const [done, setDone] = useState(false);
  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share && window.matchMedia('(pointer: coarse)').matches) {
        await navigator.share({ title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setDone(true);
      window.setTimeout(() => setDone(false), 1800);
    } catch {
      /* the visitor closed the share sheet, or copying is not allowed here */
    }
  };
  return (
    <button type="button" className="btn-ghost h-9 px-4 text-[12.5px]" onClick={share}>
      {done ? <Check className="w-3.5 h-3.5" /> : <Link2 className="w-3.5 h-3.5" />}
      {done ? 'Link copied' : 'Copy link'}
    </button>
  );
}

export function NewsletterIssuePage({ issue }: { issue: PublicPost }) {
  return (
    <LivePage>
      <article>
        <header className="lv-hero left" style={{ paddingBottom: 26 }}>
          <div className="lv-article">
            <Link href="/newsletters" className="lv-link" style={{ fontSize: 14, marginBottom: 22 }}>
              <ArrowLeft /> All newsletters
            </Link>
            <div>
              <span className="eyebrow">
                <Newspaper /> {issue.tags[0] || 'Newsletter'} · {day(issue.publishedAt)}
              </span>
            </div>
            <h1 style={{ fontSize: 'clamp(2rem,4.2vw,3.25rem)' }}>{issue.title}</h1>
            <p className="lv-lede">{issue.excerpt}</p>
            {issue.author.name && (
              <div className="lv-byline">
                {issue.author.avatar && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={issue.author.avatar} alt="" />
                )}
                <span>
                  <b>{issue.author.name}</b>
                  {issue.author.role}
                </span>
              </div>
            )}
          </div>
        </header>

        <div className="lv-article" style={{ paddingBottom: 70 }}>
          {issue.featuredImage && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={issue.featuredImage} alt="" style={{ width: '100%', borderRadius: 22, marginBottom: 36 }} />
          )}
          <div className="prose-content text-[17px] leading-[1.75] text-ink-700" dangerouslySetInnerHTML={{ __html: issue.content }} />
          <div style={{ marginTop: 44, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
            <Link href="/newsletters" className="lv-link" style={{ fontSize: 14 }}>
              <ArrowLeft /> All newsletters
            </Link>
            <ShareButton title={issue.title} />
          </div>
        </div>
      </article>
      <LiveCTA />
    </LivePage>
  );
}
