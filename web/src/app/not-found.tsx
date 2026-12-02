import type { Metadata } from "next";
import Link from "next/link";
import styles from "./not-found.module.css";

export const metadata: Metadata = {
  title: "Page not found | Athenium",
};

// The copy is a proposal for the team to approve. The approval sits with Brodie and Francois.
// The Contact link points at the footer anchor until the Contact page exists.
export default function NotFound() {
  return (
    <main id="main">
      <section className={styles.hero}>
        <div className={styles.inner}>
          <p className={styles.eyebrow}>Error 404</p>
          <h1 className={styles.title}>This page could not be found.</h1>
          <p className={styles.lede}>
            The address may have changed or contain a typing error. Return to the Home page or contact the team.
          </p>
          <div className={styles.actions}>
            <Link className={styles.button} href="/">Back to home</Link>
            <Link className={styles.link} href="/#contact">Contact the team</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
