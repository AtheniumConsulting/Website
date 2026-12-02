import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { HomeEffects } from "@/components/home-effects";

export const metadata: Metadata = {
  title: "Athenium | A clean core is the route to Business AI",
  description:
    "Athenium moves, extends and runs SAP for oil and gas, mining and FMCG, on a clean core that stays clean.",
};

// CSS custom properties set per element, as in the Option 9 design.
const cv = (o: Record<string, string | number>) => o as CSSProperties;

// Sample copy from design Option 9. Final copy comes from Sanity (issues 36 and 37).
export default function Home() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="site dk">
        <div className="wrap">
          <div className="bar">
            <Link href="/" aria-label="Athenium home">
              <Image className="logo-img" src="/brand/white-horizontal-cropped.svg" width={160} height={40} alt="Athenium" />
            </Link>
            <nav className="nav" aria-label="Main">
              <a href="#solutions">Solutions</a>
              <a href="#products">Products</a>
              <a href="#about">About</a>
              <a href="#insights">Insights</a>
            </nav>
            <div className="bar-r">
              <a className="btn btn-line" href="#contact">Talk to us</a>
              <button className="menu-btn" aria-expanded="false" aria-controls="mnav" aria-label="Open menu">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
          <div className="mnav" id="mnav">
            <nav aria-label="Mobile">
              <a href="#solutions">Solutions</a>
              <a href="#products">Products</a>
              <a href="#about">About</a>
              <a href="#insights">Insights</a>
              <a href="#contact">Talk to us</a>
            </nav>
          </div>
        </div>
      </header>
      <main id="main">
        <section className="hero dk">
          <canvas className="net" aria-hidden="true"></canvas>
          <div className="glow" aria-hidden="true"></div>
          <div className="fade" aria-hidden="true"></div>
          <div className="wrap">
            <div className="txt">
              <h1><span className="w" style={cv({ "--i": 0 })}>A</span>{" "}<span className="w" style={cv({ "--i": 1 })}>clean</span>{" "}<span className="w" style={cv({ "--i": 2 })}>core</span>{" "}<span className="w" style={cv({ "--i": 3 })}>is</span>{" "}<span className="w" style={cv({ "--i": 4 })}>the</span>{" "}<span className="w" style={cv({ "--i": 5 })}>route</span>{" "}<span className="w" style={cv({ "--i": 6 })}>to</span>{" "}<span className="w" style={cv({ "--i": 7 })}>Business</span>{" "}<span className="w" style={cv({ "--i": 8 })}>AI.</span></h1>
              <p className="lede">Athenium moves, extends and runs SAP for oil and gas, mining and FMCG, on a clean core that stays clean.</p>
              <div className="hbtn">
                <a className="btn btn-gold" href="#contact">Book a Clean Core Assessment{" "}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></a>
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
        <section className="band bg-off" id="solutions">
          <div className="wrap">
            <div className="sechead" data-reveal>
              <h2>Three routes, one clean core.</h2>
            </div>
            <div className="panel" data-reveal>
              <div className="orbitwrap">
                <div className="lot lot-orbit" data-lot="orbit" aria-hidden="true"></div>
                <svg className="orbit" viewBox="0 0 800 600" role="img" aria-label="Clean core at the centre, with three routes around it: Move to S/4HANA, Extend and Innovate, and Run and Support. Business AI sits beyond the outer ring.">
                  <circle cx="400" cy="290" r="210" fill="none" stroke="rgba(255,255,255,.18)" strokeWidth="1.5" />
                  <circle cx="400" cy="290" r="130" fill="none" stroke="rgba(251,169,26,.6)" strokeWidth="2" />
                  <line className="flow" x1="400" y1="108" x2="400" y2="212" stroke="rgba(255,255,255,.55)" strokeWidth="2" />
                  <line className="flow" x1="332" y1="335" x2="258" y2="378" stroke="rgba(255,255,255,.55)" strokeWidth="2" />
                  <line className="flow" x1="468" y1="335" x2="542" y2="378" stroke="#FBA91A" strokeWidth="2" />
                  <circle cx="400" cy="290" r="82" fill="#2D363F" stroke="#FBA91A" strokeWidth="3" />
                  <text className="tc1" x="400" y="288" textAnchor="middle">Clean core</text>
                  <text className="tc2" x="400" y="312" textAnchor="middle">Not modified</text>
                  <circle cx="400" cy="90" r="16" fill="#0F1419" stroke="#fff" strokeWidth="3" />
                  <circle cx="240" cy="395" r="16" fill="#0F1419" stroke="#fff" strokeWidth="3" />
                  <circle cx="560" cy="395" r="16" fill="#0F1419" stroke="#FBA91A" strokeWidth="3" />
                  <text className="t1" x="400" y="46" textAnchor="middle">Move to S/4HANA</text>
                  <text className="t2" x="400" y="68" textAnchor="middle">Readiness and route</text>
                  <text className="t1" x="240" y="448" textAnchor="middle">Run and Support</text>
                  <text className="t2" x="240" y="472" textAnchor="middle">Managed, measured, kept clean</text>
                  <text className="t1" x="560" y="448" textAnchor="middle">Extend and Innovate</text>
                  <text className="t2" x="560" y="472" textAnchor="middle">Built on SAP BTP, off the core</text>
                  <rect x="316" y="526" width="168" height="40" rx="4" fill="none" stroke="#FBA91A" strokeWidth="1.5" />
                  <text className="tp" x="400" y="551" textAnchor="middle">BUSINESS AI</text>
                  <line className="flow" x1="400" y1="500" x2="400" y2="526" stroke="#FBA91A" strokeWidth="2" />
                </svg>
              </div>
            </div>
            <div className="cards">
              <article className="card" data-reveal style={cv({ "--i": 0 })}>
                <h3>Move to S/4HANA</h3>
                <p>A clear route to SAP S/4HANA, starting with a readiness assessment.</p>
                <a className="tlink" href="#">
                  <span className="u">Explore Move to S/4HANA</span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </a>
              </article>
              <article className="card" data-reveal style={cv({ "--i": 1 })}>
                <h3>Extend and Innovate</h3>
                <p>Keep extensions off the core. Build them on SAP BTP and get ready for Business AI.</p>
                <a className="tlink" href="#">
                  <span className="u">Explore Extend and Innovate</span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </a>
              </article>
              <article className="card" data-reveal style={cv({ "--i": 2 })}>
                <h3>Run and Support</h3>
                <p>Managed SAP services that keep a clean core clean, with service levels you can measure.</p>
                <a className="tlink" href="#">
                  <span className="u">Explore Run and Support</span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </a>
              </article>
            </div>
          </div>
        </section>
        <section className="band" id="transition">
          <div className="wrap">
            <div className="ba">
              <div data-reveal>
                <h2>From a modified core to a clean core.</h2>
                <p className="lead">Custom code moves out of the core and onto SAP BTP. The core stays standard, so upgrades stay simple.</p>
                <div className="tog" role="group" aria-label="Show the core before or after the shift">
                  <button type="button" data-st="before" aria-pressed="false">Before</button>
                  <button type="button" data-st="after" aria-pressed="true">After</button>
                </div>
                <p className="bacap" aria-live="polite" id="bacap">Extensions sit on SAP BTP. The core is standard.</p>
              </div>
              <div className="bapanel after" id="bapanel" data-reveal style={cv({ "--i": 1 })}>
                <div className="lay8 x">
                  <b>Extensions on SAP BTP</b>
                  <span>Built off the core</span>
                </div>
                <div className="lay8 c">
                  <b>SAP core</b>
                  <span id="coresub">Standard, so upgrades stay simple</span>
                  <span className="ok">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </span>
                </div>
                <div className="chip k1" style={cv({ "--i": 0 })}>Custom report</div>
                <div className="chip k2" style={cv({ "--i": 1 })}>Custom interface</div>
                <div className="chip k3" style={cv({ "--i": 2 })}>Custom workflow</div>
              </div>
            </div>
          </div>
        </section>
        <section className="band bg-off" id="phases">
          <div className="wrap">
            <div className="sechead" data-reveal>
              <h2>One route, in four phases.</h2>
            </div>
            <div className="lot lot-track" data-lot="track" aria-hidden="true"></div>
            <div className="phases">
              <article className="ph first" data-reveal style={cv({ "--i": 0, "--w": "25%" })}>
                <span className="num">01</span>
                <h3>Assess</h3>
                <p>A Clean Core Assessment places your estate on SAP&apos;s A to D scale.</p>
                <span className="bar8"></span>
              </article>
              <article className="ph" data-reveal style={cv({ "--i": 1, "--w": "50%" })}>
                <span className="num">02</span>
                <h3>Plan the route</h3>
                <p>Readiness and a clear route to SAP S/4HANA.</p>
                <span className="bar8"></span>
              </article>
              <article className="ph" data-reveal style={cv({ "--i": 2, "--w": "75%" })}>
                <span className="num">03</span>
                <h3>Deliver</h3>
                <p>Move to S/4HANA and build extensions on SAP BTP, off the core.</p>
                <span className="bar8"></span>
              </article>
              <article className="ph last" data-reveal style={cv({ "--i": 3, "--w": "100%" })}>
                <span className="num">04</span>
                <h3>Run</h3>
                <p>Managed SAP services that keep the core clean, with service levels you can measure.</p>
                <span className="bar8"></span>
              </article>
            </div>
            <p className="phnote" data-reveal>Level A on SAP&apos;s scale, released public APIs only, is the target.</p>
          </div>
        </section>
        <section className="band bg-black dk" id="products">
          <div className="wrap">
            <div className="sechead" data-reveal>
              <h2>Built on our own SAP expertise.</h2>
            </div>
            <div className="pgrid">
              <article className="card feat" data-reveal>
                <span className="st"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>Live in production</span>
                <h3>Athenium Orchestration Platform (AOP)</h3>
                <p>A governed agentic platform that grounds AI in Athenium&apos;s SAP expertise. Live in production, audited and reviewed by a person.</p>
                <ul className="subs">
                  <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect width="18" height="11" x="3" y="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>Governed platform layer</li>
                  <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect width="16" height="16" x="4" y="4" rx="2" /><rect width="6" height="6" x="9" y="9" /><path d="M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2" /></svg>Inference engine</li>
                  <li className="ip"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><ellipse cx="12" cy="5" rx="9" ry="3" /><path d="M3 5v14a9 3 0 0 0 18 0V5" /><path d="M3 12a9 3 0 0 0 18 0" /></svg>Athenium knowledge base</li>
                  <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>Human review and sign-off</li>
                </ul>
                <a className="tlink" href="#">
                  <span className="u">View AOP</span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </a>
              </article>
              <div className="pcol">
                <article className="card dash" data-reveal style={cv({ "--i": 1 })}>
                  <span className="st">Demo-ready</span>
                  <h3>ePOD</h3>
                  <p>Delivery management from dispatch to digital sign-off, integrated with SAP and never touching the core.</p>
                  <a className="tlink" href="#">
                    <span className="u">View ePOD</span>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </a>
                </article>
                <article className="card lv" data-reveal style={cv({ "--i": 2 })}>
                  <span className="st"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>Live in production</span>
                  <h3>WSRaaS</h3>
                  <p>Real-time fuel reconciliation from terminal to forecourt, running beside SAP as a managed service.</p>
                  <a className="tlink" href="#">
                    <span className="u">View WSRaaS</span>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </a>
                </article>
              </div>
            </div>
            <div className="more" data-reveal>
              <a className="tlink" href="#">
                <span className="u">See all products</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </a>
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
        <section className="band" id="about">
          <div className="wrap">
            <div className="why" data-reveal>
              <h2>SAP depth, applied with industry judgement.</h2>
              <p>We join SAP depth to industry knowledge in oil and gas, mining and FMCG. We keep the core clean and turn our own methods into governed products that clients can audit.</p>
            </div>
            <div className="proof" aria-label="Proof">
              <article data-reveal style={cv({ "--i": 0 })}>
                <span className="fig" data-count="3">3</span>
                <p className="tx">Consecutive SAP hackathon podium finishes, 2023 to 2025.</p>
                <span className="tag">Delivered</span>
                <p className="src">Public SAP hackathon results</p>
              </article>
              <article data-reveal style={cv({ "--i": 1 })}>
                <span className="fig" data-count="19">19</span>
                <p className="tx">Steps in our Clean Core assessment, 11 of them SAP standard checks.</p>
                <span className="tag">Delivered</span>
                <p className="src">Athenium methodology documentation</p>
              </article>
              <article data-reveal style={cv({ "--i": 2 })}>
                <span className="fig">Live</span>
                <p className="tx">Athenium Orchestration Platform in production.</p>
                <span className="tag">Delivered</span>
                <p className="src">Athenium delivery record</p>
              </article>
              <article data-reveal style={cv({ "--i": 3 })}>
                <span className="fig" data-count="253">253</span>
                <p className="tx">Point of sale sites live on WSRaaS, our fuel reconciliation service.</p>
                <span className="tag">Delivered</span>
                <p className="src">Athenium delivery record</p>
              </article>
            </div>
          </div>
        </section>
        <section className="band bg-off" id="insights">
          <div className="wrap">
            <div className="sechead" data-reveal>
              <h2>Latest insights</h2>
            </div>
            <div className="ins">
              <article data-reveal style={cv({ "--i": 0 })}>
                <p className="meta">Date · Reading time</p>
                <h3>Article title</h3>
                <a className="tlink" href="#">
                  <span className="u">Read article</span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </a>
              </article>
              <article data-reveal style={cv({ "--i": 1 })}>
                <p className="meta">Date · Reading time</p>
                <h3>Article title</h3>
                <a className="tlink" href="#">
                  <span className="u">Read article</span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </a>
              </article>
              <article data-reveal style={cv({ "--i": 2 })}>
                <p className="meta">Date · Reading time</p>
                <h3>Article title</h3>
                <a className="tlink" href="#">
                  <span className="u">Read article</span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </a>
              </article>
            </div>
            <p className="ph-note">Placeholders only. Articles are pulled in automatically from the Insights hub.</p>
          </div>
        </section>
        <section className="cta dk">
          <canvas className="net" aria-hidden="true"></canvas>
          <div className="wrap">
            <h2 data-reveal>Begin with a Clean Core Assessment and see where your estate stands.</h2>
            <div className="ctawrap">
              <div className="lot lot-ripple" data-lot="ripple" aria-hidden="true"></div>
              <a className="btn btn-gold" href="#contact">Book a Clean Core Assessment{" "}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></a>
            </div>
          </div>
        </section>
      </main>
      <footer className="foot dk">
        <div className="wrap">
          <div className="cols">
            <div>
              <Image className="logo-img" src="/brand/white-horizontal-cropped.svg" width={160} height={40} alt="Athenium" />
              <p className="strap">Connected technologies meet industry expertise.</p>
            </div>
            <div>
              <h3 className="fh">Solutions</h3>
              <ul>
                <li>
                  <a href="#">Move to S/4HANA</a>
                </li>
                <li>
                  <a href="#">Extend and Innovate</a>
                </li>
                <li>
                  <a href="#">Run and Support</a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="fh">Company</h3>
              <ul>
                <li>
                  <a href="#">About</a>
                </li>
                <li>
                  <a href="#">Credentials</a>
                </li>
                <li>
                  <a href="#">Insights</a>
                </li>
                <li>
                  <a href="#">Careers</a>
                </li>
              </ul>
            </div>
            <div id="contact">
              <h3 className="fh">Contact</h3>
              <ul>
                <li>
                  <a href="#">Talk to us</a>
                </li>
                <li>
                  <span>Office address, telephone and email</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="legal">
            <span>Copyright line</span>
            <nav aria-label="Legal">
              <a href="#">Privacy notice</a>
              <a href="#">PAIA and POPIA manual</a>
              <a href="#">Website terms</a>
            </nav>
          </div>
        </div>
      </footer>
      <HomeEffects />
    </>
  );
}
