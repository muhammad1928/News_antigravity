export const dynamic = 'force-dynamic';

import Hero from '@/components/Hero';
import NewsCard from '@/components/NewsCard';
import { scrapeAllSources } from '@/lib/scraper';
import { ScrapedArticle } from '@/lib/scraper/types';
import styles from './page.module.css'; // Accessing local styles if needed

export default async function Home() {
  // Direct server-side call available in App Router
  // In a real app, might want to fetch from DB instead of live scrape to avoid latency
  // For MVP, live scrape or cached scrape is fine.

  let articles: ScrapedArticle[] = [];
  try {
    articles = await scrapeAllSources();
  } catch (e) {
    console.error("Failed to fetch initial articles", e);
  }

  return (
    <main>
      <Hero />

      <section style={{ padding: '4rem 2rem', maxWidth: '1400px', margin: '0 auto' }}>
        <h2 style={{
          fontSize: '2rem',
          marginBottom: '2rem',
          borderLeft: '4px solid var(--primary)',
          paddingLeft: '1rem'
        }}>
          Latest Feed
        </h2>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
          gap: '2rem'
        }}>
          {articles.map((article, idx) => (
            <NewsCard key={idx} article={article} />
          ))}
        </div>

        {articles.length === 0 && (
          <div style={{ textAlign: 'center', padding: '4rem', color: '#666' }}>
            <p>Initializing Neural Uplink... (No articles found or Scrape failed)</p>
          </div>
        )}
      </section>
    </main>
  );
}
