import Image from "next/image";
import Link from "next/link";

export function SiteFooter() {
  return (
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
                <Link href="/move-to-s4hana">Move to S/4HANA</Link>
              </li>
              <li>
                <Link href="/extend-and-innovate">Extend and Innovate</Link>
              </li>
              <li>
                <Link href="/run-and-support">Run and Support</Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="fh">Company</h3>
            <ul>
              <li>
                <Link href="/about">About</Link>
              </li>
              <li>
                <Link href="/industries">Industries</Link>
              </li>
              <li>
                <Link href="/credentials">Credentials</Link>
              </li>
              <li>
                <Link href="/insights">Insights</Link>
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
                <Link href="/contact-us">Talk to us</Link>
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
  );
}
