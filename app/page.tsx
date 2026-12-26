import Link from 'next/link';
import type { ReactNode } from 'react';
import { pseoService } from '@/lib/pseo';
import { LangText } from '@/components/lang-text';
import SiteLinks, { portfolioHref } from '@/components/site-links';
import { type AgencyStatus, readinessCopy } from '@/lib/readiness';
import { site } from '@/lib/site';
import { serviceFlow } from '@/lib/service-flow';
import { FlowDiagram } from '@bookchaowalit/ui-flow-diagram';
import '@bookchaowalit/ui-flow-diagram/styles.css';
import { LabSketch } from '@/components/lab-sketch';

// Lab notebook page: grid paper, a margin column with entry numbers, and the copy written as notebook entries
// (promise, problem, offer/scope, asset, fit, workflow, readiness). The margin carries numbers only.

function Entry({ no, id, labelledBy, className = '', children }: { no: string; id?: string; labelledBy?: string; className?: string; children: ReactNode }) {
  return (
    <section id={id} className={`nb-entry ${className}`} aria-labelledby={labelledBy}>
      <p className="nb-margin" aria-hidden="true"><span>ENTRY {no}</span></p>
      <div className="nb-body">{children}</div>
    </section>
  );
}

export default function HomePage() {
  const readiness = readinessCopy(site.status);
  // Widened so the same page compiles for every vertical, whatever its status literal.
  const locked = (site.status as AgencyStatus) === 'locked';
  const servicePath = `/services/${pseoService.slug}`;
  const apparatus = site.asset.split(' · ');

  return (
    <div className={`site-shell nb-shell archetype-${site.design.archetype}`} data-site={site.slug}>
      <header className="site-header nb-header">
        <a className="brand" href="#top">
          <span className="brand-mark" aria-hidden="true">{String(site.number).padStart(2, '0')}</span>
          <span><strong>{site.name}</strong><small>{site.thaiName}</small></span>
        </a>
        <nav aria-label="เมนูหลัก" className="nb-tabs"><a href="#offer"><span aria-hidden="true">p.02</span>ขอบเขต</a><a href="#readiness"><span aria-hidden="true">p.06</span>ความพร้อม</a><Link href={servicePath}><span aria-hidden="true">→</span>บริการ</Link></nav>
      </header>

      <main id="main-content" className="nb-page">
        <dl className="nb-pagehead" aria-label="ขอบเขตของ vertical">
          <div><dt>สำหรับใคร</dt><dd>{site.buyer}</dd></div>
          <div><dt>เริ่มจาก</dt><dd>{site.offer}</dd></div>
          <div><dt>สถานะ</dt><dd>{readiness.label}</dd></div>
        </dl>

        <section id="top" className="nb-entry nb-objective" aria-labelledby="nb-title">
          <p className="nb-margin" aria-hidden="true"><span>ENTRY 00</span></p>
          <div className="nb-body nb-objective-body">
            <div className="nb-objective-copy">
              <h1 id="nb-title"><LangText text={site.promise} /></h1>
              <p className="nb-thesis"><LangText text={site.design.thesis} /></p>
              <div className="hero-actions">
                <a className="primary-link" href="#offer">{site.cta}<span className="link-mark" aria-hidden="true" /></a>
                {locked ? <span className="status-badge">ยังไม่เปิดรับงาน</span> : null}
              </div>
              {/* No portfolio link here: the sign-off entry below holds the page's one link to it (pSEO plan). */}
              {locked ? <p className="locked-note">{site.fit}</p> : null}
              <Link className="pseo-home-link" href={servicePath}>ดู service page <span aria-hidden="true">↗</span></Link>
            </div>
            <figure className="nb-figure">
              <span className="nb-tape" aria-hidden="true" />
              <LabSketch />
              <figcaption><span aria-hidden="true">Fig. 1 — </span><span lang="en">{site.design.artifactCaption}</span></figcaption>
            </figure>
          </div>
        </section>

        <Entry no="01"labelledBy="nb-hypothesis">
          <h2 id="nb-hypothesis" className="nb-highlight"><span>โจทย์ที่ต้องทำให้เห็นชัด</span></h2>
          <p className="nb-handwriting">{site.problem}</p>
        </Entry>

        <Entry no="02"id="offer" labelledBy="nb-method">
          <h2 id="nb-method">{site.offer}</h2>
          <p className="nb-lede">{site.offerDetail}</p>
          <h3 className="nb-subhead">ขอบเขตตั้งต้น</h3>
          {/* Scope areas, not a sequence: the only ordered steps on this page are the workflow in entry 05. */}
          <ul className="nb-scope">
            {site.scope.map((item) => <li key={item}><strong><LangText text={item} /></strong></li>)}
          </ul>
        </Entry>

        <Entry no="03"labelledBy="nb-apparatus" className="nb-compact">
          <h2 id="nb-apparatus">สิ่งที่ต้อง build</h2>
          <ul className="nb-apparatus">{apparatus.map((item) => <li key={item}><LangText text={item} /></li>)}</ul>
        </Entry>

        <Entry no="04"labelledBy="nb-notes" className="nb-compact">
          <h2 id="nb-notes">fit ตอนนี้</h2>
          <p className="nb-note">{site.fit}</p>
        </Entry>

        <Entry no="05"id="flow" labelledBy="flow-title" className="nb-flow">
          <h2 id="flow-title">ขั้นตอนทำงาน</h2>
          <FlowDiagram spec={serviceFlow} ariaLabel={`${site.offer}: ${pseoService.workflow.join(' → ')}`} />
        </Entry>

        <Entry no="06"id="readiness" labelledBy="nb-signoff" className="nb-signoff">
          <h2 id="nb-signoff">สถานะที่พูดได้ตรง ๆ</h2>
          <p className="nb-lede">หน้านี้เป็นตัวอย่างแนวคิดบริการ ยังไม่มีแบบฟอร์มรับงานและไม่เก็บข้อมูลลูกค้า</p>
          <div className="readiness-note nb-stamp">
            <strong>{readiness.label}</strong>
            <p>{readiness.note}</p>
            {/* No inquiry call to action until the readiness gate opens intake (AGENTS.md); point to the portfolio instead. */}
            <a className="readiness-link" href={portfolioHref}>ดูทั้ง 14 กลุ่มงาน <span aria-hidden="true">↗</span></a>
          </div>
        </Entry>

        <footer className="site-footer nb-footer"><span className="nb-footer-name">SE / {site.name}</span><span>ตัวอย่างบริการ · ไม่มีชื่อหรือผลงานลูกค้า</span><SiteLinks /></footer>
      </main>
    </div>
  );
}
