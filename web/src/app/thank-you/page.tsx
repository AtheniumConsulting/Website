import type { Metadata } from "next";
import Link from "next/link";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Thank you | Athenium",
  robots: { index: false, follow: false },
};

// The copy is a proposal for the team to approve. The approval sits with Brodie and Francois.
export default function ThankYou() {
  return (
    <main id="main">
      <section className={styles.hero}>
        <div className={styles.inner}>
          <p className={styles.eyebrow}>Message received</p>
          <h1 className={styles.title}>Thank you. We have your message.</h1>
          <p className={styles.lede}>
            A member of the Athenium team will read it and reply to you by email.
          </p>
          <div className={styles.actions}>
            <Link className={styles.button} href="/">Back to home</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
