import styles from './Hero.module.css';

export default function Hero() {
    return (
        <section className={styles.hero}>
            <h1 className={styles.glitchTitle}>News Anti</h1>
            <p className={styles.subtitle}>
                The last news aggregator you will ever need. <br />
                Powered by Artificial Intelligence. Uncensored. Global.
            </p>

            <div className={styles.stats}>
                <div className={styles.statItem}>
                    <span className={styles.statValue}>4</span>
                    <span className={styles.statLabel}>Global Sources</span>
                </div>
                <div className={styles.statItem}>
                    <span className={styles.statValue}>Real-time</span>
                    <span className={styles.statLabel}>Updates</span>
                </div>
                <div className={styles.statItem}>
                    <span className={styles.statValue}>AI</span>
                    <span className={styles.statLabel}>Summaries</span>
                </div>
            </div>
        </section>
    );
}
