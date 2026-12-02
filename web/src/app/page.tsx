import type { Metadata } from "next";
import Link from "next/link";
import { PageEffects } from "@/components/page-effects";
import { cv } from "@/lib/css-vars";

export const metadata: Metadata = {
  title: "Athenium: SAP BTP, S/4HANA and managed SAP support",
  description:
    "Athenium builds, extends and runs SAP for Southern Africa's fuel, mining and FMCG value chains, keeping your SAP core clean.",
};

// Copy from ATH_WebPage_Home_v0_1.md (T103, Ready for review, v0.1 of 27 November 2026). Approval sits with Francois.
// The latest insights are placeholders until the Insights blog feeds them (issues 83 and 84).
export default function Home() {
  return (
    <>
      <main id="main">
        <section className="hero dk">
          <canvas className="net" aria-hidden="true"></canvas>
          <div className="glow" aria-hidden="true"></div>
          <div className="fade" aria-hidden="true"></div>
          <div className="wrap">
            <div className="txt">
              <p className="eyebrow d">SAP BTP, S/4HANA and managed SAP</p>
              <h1><span className="w" style={cv({ "--i": 0 })}>SAP</span>{" "}<span className="w" style={cv({ "--i": 1 })}>BTP</span>{" "}<span className="w" style={cv({ "--i": 2 })}>that</span>{" "}<span className="w" style={cv({ "--i": 3 })}>works</span>{" "}<span className="w" style={cv({ "--i": 4 })}>the</span>{" "}<span className="w" style={cv({ "--i": 5 })}>way</span>{" "}<span className="w" style={cv({ "--i": 6 })}>your</span>{" "}<span className="w" style={cv({ "--i": 7 })}>industry</span>{" "}<span className="w" style={cv({ "--i": 8 })}>does.</span></h1>
              <p className="lede">Athenium builds, extends and runs SAP for Southern Africa&apos;s fuel, mining and FMCG value chains, keeping your SAP core clean.</p>
              <div className="hbtn">
                <a className="btn btn-gold" href="#contact">Talk to us{" "}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></a>
              </div>
            </div>
            <div className="stage" role="img" aria-label="Four layers: Business AI above extensions on SAP BTP, above the SAP core, above managed run and support. The extensions connect to the core without modifying it.">
              <div className="lot lot-beam" data-lot="beam" aria-hidden="true"></div>
              <div className="planes">
                <div className="plane run">
                  <div>
                    <b>Run and support</b>
                    <span className="s">Managed, measured, kept clean</span>
                  </div>
                </div>
                <div className="plane core">
                  <span className="dot" aria-hidden="true"></span>
                  <div>
                    <b>SAP core</b>
                    <span className="s">Kept standard, so upgrades stay simple</span>
                  </div>
                </div>
                <div className="plane ext">
                  <span className="dot" aria-hidden="true"></span>
                  <div>
                    <b>Extensions on SAP BTP</b>
                    <span className="s">Built off the core, ready for Business AI</span>
                  </div>
                </div>
                <div className="plane ai">
                  <span className="dot" aria-hidden="true"></span>
                  <div>
                    <b>Business AI</b>
                    <span className="s">Governed, and ready on a clean core</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="band" id="proof">
          <div className="wrap">
            <div className="proof3 plain">
              <article data-reveal style={cv({ "--i": 0 })}>
                <p className="tx">Three podium finishes in SAP BTP competitions: 2023, 2024 and 2025.</p>
              </article>
              <article data-reveal style={cv({ "--i": 1 })}>
                <p className="tx">AOP runs in production at a client and has passed a rigorous enterprise AI governance assessment.</p>
              </article>
              <article data-reveal style={cv({ "--i": 2 })}>
                <p className="tx">Wet stock reconciliation live in production with a major downstream fuel retailer.</p>
              </article>
            </div>
          </div>
        </section>
        <section className="band bg-off" id="solutions">
          <div className="wrap">
            <div className="sechead" data-reveal>
              <p className="eyebrow">Solutions</p>
              <h2>From migration to managed support</h2>
            </div>
            <div className="cards">
              <article className="card" data-reveal style={cv({ "--i": 0 })}>
                <h3>Move to S/4HANA</h3>
                <p>We plan and deliver your move to SAP S/4HANA, keeping the core clean so it is ready for what comes next.</p>
                <Link className="tlink" href="/move-to-s4hana"><span className="u">Explore Move to S/4HANA</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></Link>
              </article>
              <article className="card" data-reveal style={cv({ "--i": 1 })}>
                <h3>Extend and Innovate</h3>
                <p>Build what standard SAP does not give you on SAP Business Technology Platform (SAP BTP), beside the core and ready for Business AI.</p>
                <Link className="tlink" href="/extend-and-innovate"><span className="u">Explore Extend and Innovate</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></Link>
              </article>
              <article className="card" data-reveal style={cv({ "--i": 2 })}>
                <h3>Run and Support</h3>
                <p>Managed SAP support from first line to expert level, so your systems stay stable and your core stays clean.</p>
                <Link className="tlink" href="/run-and-support"><span className="u">Explore Run and Support</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></Link>
              </article>
            </div>
          </div>
        </section>
        <section className="band bg-black dk" id="products">
          <div className="wrap">
            <div className="sechead" data-reveal>
              <p className="eyebrow d">Products</p>
              <h2>Our own products, built for SAP landscapes</h2>
            </div>
            <div className="cards">
              <article className="card" data-reveal style={cv({ "--i": 0 })}>
                <h3>AOP</h3>
                <p>A governed AI platform that assesses your SAP core and shows you what to fix.</p>
                <Link className="tlink" href="/products/aop"><span className="u">View AOP</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></Link>
              </article>
              <article className="card" data-reveal style={cv({ "--i": 1 })}>
                <h3>WSRaaS</h3>
                <p>Real-time wet stock reconciliation across the whole Tank-to-Bank chain, so losses show up as they happen.</p>
                <Link className="tlink" href="/products/wsraas"><span className="u">View WSRaaS</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></Link>
              </article>
              <article className="card" data-reveal style={cv({ "--i": 2 })}>
                <h3>ePOD</h3>
                <p>Electronic proof of delivery, from dispatch to signature, connected to SAP.</p>
                <Link className="tlink" href="/products/epod"><span className="u">View ePOD</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></Link>
              </article>
            </div>
            <div className="more" data-reveal>
              <Link className="tlink" href="/products"><span className="u">See all products</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></Link>
            </div>
          </div>
        </section>
        <section className="band" id="about">
          <div className="wrap">
            <div className="why" data-reveal>
              <h2>Connected technologies meet industry expertise</h2>
              <p>We understand the resource, mining, downstream fuel and FMCG value chains of Southern Africa, and the conditions they operate in.</p>
              <p>Our Account Executives come from industry, and they guide leadership teams from the business problem to the right SAP answer. We build B2B applications with tight SAP integration, shaped around how your operations actually work.</p>
            </div>
          </div>
        </section>
        <section className="band bg-off" id="insights">
          <div className="wrap">
            <div className="sechead" data-reveal>
              <h2>Latest thinking</h2>
            </div>
            <div className="ins">
              <article data-reveal style={cv({ "--i": 0 })}>
                <p className="meta">Insights</p>
                <h3>Keeping the core clean: how SAP BTP protects your SAP ERP</h3>
                <Link className="tlink" href="/insights"><span className="u">Read article</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></Link>
              </article>
              <article data-reveal style={cv({ "--i": 1 })}>
                <p className="meta">Insights</p>
                <h3>Joule and Claude are not competitors. The orchestration layer is the product.</h3>
                <Link className="tlink" href="/insights"><span className="u">Read article</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></Link>
              </article>
            </div>
          </div>
        </section>
        <section className="cta dk">
          <canvas className="net" aria-hidden="true"></canvas>
          <div className="wrap">
            <h2 data-reveal>Tell us where your SAP landscape needs to go next.</h2>
            <div className="ctawrap">
              <div className="lot lot-ripple" data-lot="ripple" aria-hidden="true"></div>
              <a className="btn btn-gold" href="#contact">Talk to us{" "}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></a>
            </div>
          </div>
        </section>
      </main>
      <PageEffects />
    </>
  );
}
