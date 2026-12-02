import Image from "next/image";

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
  );
}
