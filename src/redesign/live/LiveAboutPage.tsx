'use client';

/* /about: who makes SimplifyQA. Company, the ten years, the people, the offices.
   Facts come from company.ts and data/offices.ts; nothing here is invented copy. */

import Link from 'next/link';
import { ArrowRight, Building2, Clock, MapPin, Users } from 'lucide-react';
import { LiveCTA, LivePage } from './parts';
import { ABOUT_NUMBERS, COMPANY, JOURNEY, LEADERS } from './company';
import { offices } from '../data/offices';

export default function LiveAboutPage() {
  return (
    <LivePage>
      <section className="lv-hero left" style={{ paddingBottom: 20 }}>
        <div className="lv-wrap">
          <span className="eyebrow">
            <Building2 /> About
          </span>
          <h1>
            Ten years of making
            <br />
            <span className="gradient-text">testing simple.</span>
          </h1>
          <p className="lv-lede">
            SimplifyQA is a product of {COMPANY.name}. It began in Bengaluru in 2016 with one customer and one idea:
            any tester should be able to plan, automate, run and prove their testing without writing code.
          </p>
          <ul className="lv-nums" aria-label="SimplifyQA in numbers">
            {ABOUT_NUMBERS.map(([figure, label]) => (
              <li key={label}>
                <b>{figure}</b>
                <span>{label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="lv-sec soft" id="journey">
        <div className="lv-wrap">
          <div className="lv-sec-head">
            <span className="eyebrow">
              <Clock /> The journey
            </span>
            <h2>A decade in nine chapters.</h2>
          </div>
          <ol className="lv-journey">
            {JOURNEY.map((j) => (
              <li key={j.year}>
                <small>{j.year}</small>
                <b>{j.title}</b>
                <span>{j.text}</span>
              </li>
            ))}
          </ol>
          <p style={{ marginTop: 28 }}>
            <Link className="lv-link" href="/newsletters">
              Read the ten-year newsletter <ArrowRight />
            </Link>
          </p>
        </div>
      </section>

      <section className="lv-sec" id="people">
        <div className="lv-wrap">
          <div className="lv-sec-head">
            <span className="eyebrow">
              <Users /> Leadership
            </span>
            <h2>The people behind it.</h2>
          </div>
          <ul className="lv-people">
            {LEADERS.map((p) => (
              <li key={p.name}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.photo} alt={`Photo of ${p.name}`} loading="lazy" width={480} height={480} />
                <span>
                  <b>{p.name}</b>
                  <span>{p.title}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="lv-sec soft" id="company">
        <div className="lv-wrap">
          <div className="lv-sec-head">
            <span className="eyebrow">
              <MapPin /> The company
            </span>
            <h2>Built by {COMPANY.name}.</h2>
            <p className="lv-lede">
              {COMPANY.legalName} builds SimplifyQA and supports it from three countries. The company is certified
              to ISO/IEC 27001:2022 and has a SOC 2 Type 2 report.
            </p>
          </div>
          <div className="lv-facts">
            {offices.map((o, i) => (
              <div key={`${o.city}-${i}`}>
                <b>
                  {o.city}, {o.country}
                  {o.badge ? ` · ${o.badge}` : ''}
                </b>
                <span>{o.address}</span>
              </div>
            ))}
          </div>
          <div className="lv-pills" style={{ marginTop: 28, gap: 18 }}>
            <a className="lv-link" href={COMPANY.url} target="_blank" rel="noopener noreferrer">
              Visit simplify3x.com <ArrowRight />
            </a>
            <Link className="lv-link" href="/security">
              Security and certificates <ArrowRight />
            </Link>
            <a className="lv-link" href={COMPANY.careersUrl} target="_blank" rel="noopener noreferrer">
              Careers at {COMPANY.name} <ArrowRight />
            </a>
          </div>
        </div>
      </section>
      <LiveCTA />
    </LivePage>
  );
}
