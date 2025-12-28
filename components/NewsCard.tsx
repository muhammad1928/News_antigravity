import styles from './NewsCard.module.css';
import { ScrapedArticle } from '@/lib/scraper/types';

interface NewsCardProps {
    article: ScrapedArticle;
}

export default function NewsCard({ article }: NewsCardProps) {
    // Format date safely
    const dateStr = article.publishedAt
        ? new Date(article.publishedAt).toLocaleDateString()
        : 'Recent';

    return (
        <div className={styles.card}>
            <div className={styles.source}>{article.source}</div>
            <h3 className={styles.title}>{article.title}</h3>
            <p className={styles.summary}>
                {article.summary || article.content.substring(0, 120) + '...'}
            </p>
            <div className={styles.footer}>
                <span>{dateStr}</span>
                <a href={article.url} target="_blank" rel="noopener noreferrer" className={styles.readMore}>
                    Read / Verify
                </a>
            </div>
        </div>
    );
}
