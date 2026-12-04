import Image from "next/image";
import Link from "next/link";
import { HeaderEffects } from "@/components/page-effects";

export function SiteHeader() {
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
              <Link href="/solutions">Solutions</Link>
              <Link href="/products">Products</Link>
              <Link href="/industries">Industries</Link>
              <Link href="/about">About</Link>
              <Link href="/credentials">Credentials</Link>
              <Link href="/insights">Insights</Link>
            </nav>
            <div className="bar-r">
              <Link className="btn btn-line" href="/contact-us">Talk to us</Link>
              <button className="menu-btn" aria-expanded="false" aria-controls="mnav" aria-label="Open menu">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
          <div className="mnav" id="mnav">
            <nav aria-label="Mobile">
              <Link href="/solutions">Solutions</Link>
              <Link href="/products">Products</Link>
              <Link href="/industries">Industries</Link>
              <Link href="/about">About</Link>
              <Link href="/credentials">Credentials</Link>
              <Link href="/insights">Insights</Link>
              <Link href="/contact-us">Talk to us</Link>
            </nav>
          </div>
        </div>
      </header>
      <HeaderEffects />
    </>
  );
}
