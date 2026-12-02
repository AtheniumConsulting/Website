import type { Metadata } from "next";
import Link from "next/link";
import { PageEffects } from "@/components/page-effects";
import { cv } from "@/lib/css-vars";

export const metadata: Metadata = {
  title: "Athenium | Athenium Orchestration Platform (AOP)",
  description:
    "AOP grounds an AI engine in Athenium's own SAP methods, so every Clean Core answer is expert, audited and reviewed by a person.",
};

// Sample copy from design Option 9. The approved AOP copy (T070) replaces it.
export default function AopPage() {
  return (
    <>
      <main id="main">
        <section className="hero dk aop">
          <canvas className="net" aria-hidden="true"></canvas>
          <div className="glow" aria-hidden="true"></div>
          <div className="fade" aria-hidden="true"></div>
          <div className="wrap">
            <div className="txt">
              <p className="crumb"><Link href="/">Home</Link>{" "}/{" "}<Link href="/#products">Products</Link>{" "}/ AOP</p>
              <h1>A governed SAP adviser that carries senior judgement.</h1>
              <p className="lede">AOP grounds an AI engine in Athenium&apos;s own SAP methods, so every Clean Core answer is expert, audited and reviewed by a person.</p>
              <div className="hbtn">
                <a className="btn btn-gold" href="#contact">Request an AOP briefing{" "}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></a>
              </div>
            </div>
            <div className="stage" role="img" aria-label="Four layers of AOP: the governed platform layer, the inference engine, the Athenium knowledge base and human review and sign-off.">
              <div className="lot lot-beam" data-lot="beam" aria-hidden="true"></div>
              <div className="planes">
                <div className="plane p4">
                  <div>
                    <b>Human review and sign-off</b>
                    <span className="s">A person approves every output before it is used</span>
                  </div>
                </div>
                <div className="plane p3">
                  <span className="dot" aria-hidden="true"></span>
                  <div>
                    <b>Athenium knowledge base</b>
                    <span className="s">Methodology, effort models and industry knowledge</span>
                  </div>
                </div>
                <div className="plane p2">
                  <div>
                    <b>Inference engine</b>
                    <span className="s">Enterprise terms that prohibit training on submitted data</span>
                  </div>
                </div>
                <div className="plane p1">
                  <span className="dot" aria-hidden="true"></span>
                  <div>
                    <b>Governed platform layer</b>
                    <span className="s">Master prompt kept server side, audit record before every response</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="band bg-off" id="problem">
          <div className="wrap">
            <div className="prob">
              <div data-reveal>
                <h2>Generic AI is entering SAP delivery without an audit trail.</h2>
              </div>
              <div>
                <p className="lead" data-reveal>Clean Core has moved from good practice to prerequisite. SAP now classifies every custom extension on an A to D scale, and enterprises with large custom estates need a repeatable way to see where they stand. Generic AI tools are arriving in SAP delivery, but they offer plausible answers with no audit trail and no accountable reviewer. Expert effort estimation and code review stay slow, scarce and subjective.</p>
                <div className="scale" aria-label="SAP's A to D clean core scale">
                  <article className="lvl a" data-reveal style={cv({ "--i": 0, "--w": "100%" })}>
                    <div className="l">A</div>
                    <p>Released public APIs only</p>
                    <span className="bar8"></span>
                  </article>
                  <article className="lvl" data-reveal style={cv({ "--i": 1, "--w": "70%" })}>
                    <div className="l">B</div>
                    <p>Documented classic APIs</p>
                    <span className="bar8"></span>
                  </article>
                  <article className="lvl" data-reveal style={cv({ "--i": 2, "--w": "40%" })}>
                    <div className="l">C</div>
                    <p>Internal or unreleased objects</p>
                    <span className="bar8"></span>
                  </article>
                  <article className="lvl d" data-reveal style={cv({ "--i": 3, "--w": "12%" })}>
                    <div className="l">D</div>
                    <p>Modifications and direct writes</p>
                    <span className="bar8"></span>
                  </article>
                </div>
                <p className="scap" data-reveal>SAP&apos;s A to D clean core scale. Level A is the target.</p>
              </div>
            </div>
          </div>
        </section>
        <section className="band bg-black dk" id="what">
          <div className="wrap">
            <div className="sechead" data-reveal>
              <h2>Two modules on one governed platform.</h2>
            </div>
            <div className="mods">
              <article className="card feat" data-reveal>
                <span className="st"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>Live in production</span>
                <h3>AOP modules</h3>
                <p>Module 1 is the entry point. Module 2 is engaged only where an engagement calls for it.</p>
                <ul className="subs big">
                  <li className="ip">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <circle cx="11" cy="11" r="8" />
                      <path d="m21 21-4.3-4.3" />
                    </svg>
                    <div>
                      <b>Clean Core assessment</b>
                      <span>Module 1 reads SAP ABAP Test Cockpit output, retrieves the relevant standards and returns structured remediation guidance for qualified review.</span>
                    </div>
                  </li>
                  <li>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M12 3 3 8l9 5 9-5-9-5Z" />
                      <path d="m3 13 9 5 9-5" />
                    </svg>
                    <div>
                      <b>Functional and industry advice</b>
                      <span>Module 2 adds business process guidance and industry reference data, engaged only where an engagement calls for it.</span>
                    </div>
                  </li>
                </ul>
              </article>
              <div className="pcol">
                <article className="card" data-reveal style={cv({ "--i": 1 })}>
                  <span className="st">Governance by design</span>
                  <p>Single sign-on, role-based access, isolated client workspaces and a server-side master prompt that users never see or edit.</p>
                </article>
                <article className="card" data-reveal style={cv({ "--i": 2 })}>
                  <span className="st">Complete audit record</span>
                  <p>Every query and response is written to the audit record before the response returns, and a person signs off before any output is used.</p>
                </article>
              </div>
            </div>
            <div className="three">
              <article className="card" data-reveal>
                <div className="ico">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                  </svg>
                </div>
                <h3>Enterprise controls</h3>
                <p>Encryption in transit and at rest, and an inference engine under enterprise terms that prohibit training on submitted data.</p>
              </article>
              <article className="card rm" data-reveal style={cv({ "--i": 1 })}>
                <span className="st">Roadmap</span>
                <h3>Multi-tenant packaging</h3>
                <p>Standard packaging for more than one client instance is in the productisation track.</p>
              </article>
            </div>
          </div>
        </section>
        <section className="band bg-off" id="governed">
          <div className="wrap">
            <div className="gv">
              <div data-reveal>
                <h2>A governed stack, from{" "}<span style={cv({ whiteSpace: "nowrap" })}>sign-on</span>{" "}to{" "}<span style={cv({ whiteSpace: "nowrap" })}>sign-off</span>.</h2>
                <p className="lead">Every AOP response passes through a governed platform layer and draws on Athenium&apos;s own knowledge. A person approves every output before it is used.</p>
              </div>
              <div className="stack8" data-reveal style={cv({ "--i": 1 })}>
                <div className="lv8" style={cv({ "--k": 0 })}>
                  <span className="ib">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                      <circle cx="9" cy="7" r="4" />
                      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                    </svg>
                  </span>
                  <div>
                    <h3>Consultant, reviewer and administrator</h3>
                    <p>Single sign-on and role-based access</p>
                  </div>
                </div>
                <div className="lv8" style={cv({ "--k": 1 })}>
                  <span className="ib">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect width="18" height="11" x="3" y="11" rx="2" />
                      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                    </svg>
                  </span>
                  <div>
                    <h3>Governed platform layer</h3>
                    <p>Master prompt kept server side, isolated client workspaces, an audit record written before every response</p>
                  </div>
                </div>
                <div className="lv8" style={cv({ "--k": 2 })}>
                  <span className="ib">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect width="16" height="16" x="4" y="4" rx="2" />
                      <rect width="6" height="6" x="9" y="9" />
                      <path d="M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2" />
                    </svg>
                  </span>
                  <div>
                    <h3>Inference engine</h3>
                    <p>Enterprise terms that prohibit training on submitted data</p>
                  </div>
                </div>
                <div className="lv8 ip" style={cv({ "--k": 3 })}>
                  <span className="badge">ATHENIUM IP</span>
                  <span className="ib">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <ellipse cx="12" cy="5" rx="9" ry="3" />
                      <path d="M3 5v14a9 3 0 0 0 18 0V5" />
                      <path d="M3 12a9 3 0 0 0 18 0" />
                    </svg>
                  </span>
                  <div>
                    <h3>Athenium knowledge base</h3>
                    <p>Methodology, effort models and industry knowledge</p>
                  </div>
                </div>
                <div className="lv8 hr" style={cv({ "--k": 4 })}>
                  <span className="ib">
                    <span className="lot lot-seal" data-lot="seal" aria-hidden="true"></span>
                  </span>
                  <div>
                    <h3>Human review and sign-off</h3>
                    <p>A person approves every output before it is used</p>
                  </div>
                </div>
                <p className="cap">Architecture shown in the abstract, without client detail.</p>
              </div>
            </div>
          </div>
        </section>
        <section className="band" id="cleancore">
          <div className="wrap">
            <div className="cc">
              <div className="l" data-reveal>
                <h2>AOP assesses a clean core and is one.</h2>
                <p>AOP runs side by side with SAP and does not modify the core, it advises on it. For SAP ECC 6 and SAP S/4HANA releases before 2023, where automated clean core checks are not native, AOP follows the SAP-recommended method of running them remotely through a central ABAP Test Cockpit (ATC) instance on SAP Business Technology Platform (SAP BTP).</p>
              </div>
              <div className="r" data-reveal style={cv({ "--i": 1 })} role="img" aria-label="AOP on SAP BTP advises the SAP core, which is not modified.">
                <div className="lot lot-scan" data-lot="scan" aria-hidden="true"></div>
                <div className="bx core">
                  <b>SAP core</b>
                  <span>Not modified</span>
                </div>
                <div className="adv">
                  <span>ADVISES</span>
                  <svg style={cv({ transform: "scaleX(-1)" })} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </div>
                <div className="bx aopb">
                  <b>AOP on SAP BTP</b>
                  <span>Side by side, with remote ABAP Test Cockpit checks</span>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="band bg-off" id="readers">
          <div className="wrap">
            <div className="sechead" data-reveal>
              <h2>What each reader gets.</h2>
            </div>
            <div className="readers8">
              <article className="card" data-reveal style={cv({ "--i": 0 })}>
                <h3>CIO or Head of Digital</h3>
                <p>A governed route to a clean core and a defensible path to Business AI.</p>
              </article>
              <article className="card" data-reveal style={cv({ "--i": 1 })}>
                <h3>Procurement and finance</h3>
                <p>A defined entry assessment, so scope and cost are clear before any further commitment.</p>
              </article>
              <article className="card" data-reveal style={cv({ "--i": 2 })}>
                <h3>SAP architect and security</h3>
                <p>Single sign-on, role-based access, client isolation, full audit and no training on your data.</p>
              </article>
              <article className="card" data-reveal style={cv({ "--i": 3 })}>
                <h3>Consultants and developers</h3>
                <p>A chat interface, an explicit Clean Core level on every code response and a flag-for-review step.</p>
              </article>
            </div>
          </div>
        </section>
        <section className="band" id="proof">
          <div className="wrap">
            <div className="sechead" data-reveal>
              <h2>The evidence is documented and tagged.</h2>
            </div>
            <div className="proof3">
              <article data-reveal style={cv({ "--i": 0 })}>
                <span className="fig">Live</span>
                <p className="tx">AOP is live in production today, with a person reviewing and approving every output before it is used.</p>
                <span className="tag">Delivered</span>
                <p className="src">Athenium delivery record, client not named</p>
              </article>
              <article data-reveal style={cv({ "--i": 1 })}>
                <span className="fig" data-count="19">19</span>
                <p className="tx">The 19-step Clean Core methodology is documented and tender-ready. Eleven steps are SAP standard ABAP Test Cockpit checks, and eight add Athenium&apos;s own judgement layer.</p>
                <span className="tag">Delivered</span>
                <p className="src">Athenium Clean Core methodology</p>
              </article>
              <article data-reveal style={cv({ "--i": 2 })}>
                <span className="fig" data-count="3">3</span>
                <p className="tx">Three consecutive SAP hackathon podium finishes, 2023 to 2025.</p>
                <span className="tag">Delivered</span>
                <p className="src">Public SAP hackathon results</p>
              </article>
            </div>
          </div>
        </section>
        <section className="cta dk">
          <canvas className="net" aria-hidden="true"></canvas>
          <div className="wrap">
            <h2 data-reveal>See how AOP would assess your SAP estate.</h2>
            <div className="ctawrap">
              <div className="lot lot-ripple" data-lot="ripple" aria-hidden="true"></div>
              <a className="btn btn-gold" href="#contact">Request an AOP briefing{" "}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></a>
            </div>
          </div>
        </section>
      </main>
      <PageEffects />
    </>
  );
}
