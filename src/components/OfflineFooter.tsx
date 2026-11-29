import styles from "./OfflineFooter.module.css";

const columns = [
  { title: "Product", links: [["Atlas", "#atlas"], ["Verse", "#verse"], ["Passport", "#passport"], ["Runtime", "#runtime"]] },
  { title: "Learn", links: [["How it works", "#architecture"], ["Customer stories", "#testimonials"]] },
  { title: "Project", links: [["Source code", "https://github.com/garvit-arora/multiverse"], ["MIT license", "https://github.com/garvit-arora/multiverse/blob/main/LICENSE"]] },
];

export function OfflineFooter() {
  return <footer className={styles.footer}>
    <div className={styles.inner}>
      <div className={styles.top}>
        <div className={styles.intro}>
          <p className={styles.eyebrow}>MULTIVERSE / PRODUCT BEHAVIOUR</p>
          <h2>Know what changes<br/>before it reaches customers.</h2>
          <p className={styles.description}>Explore real user journeys across the feature choices that shape your product.</p>
          <a className={styles.cta} href="/signup">Open your workspace <span aria-hidden="true">&rarr;</span></a>
        </div>
        <div className={styles.columns}>
          {columns.map(column => <nav key={column.title} aria-label={column.title}>
            <h3>{column.title}</h3>
            {column.links.map(([label, href]) => <a href={href} key={label}>{label}</a>)}
          </nav>)}
        </div>
      </div>
      <div className={styles.meta}>
        <small>&#169; 2026 Multiverse</small>
        <a href="/signin">Sign in</a>
      </div>
      <div className={styles.wordmark}>Multiverse</div>
    </div>
  </footer>;
}
