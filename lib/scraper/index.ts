import { NewsScraper, ScrapedArticle } from "./types";
import { AlJazeeraScraper } from "./sources/aljazeera";
import { BloombergScraper } from "./sources/bloomberg";
import { SkyNewsScraper } from "./sources/skynews";
import { SVTScraper } from "./sources/svt";

const scrapers: NewsScraper[] = [
    AlJazeeraScraper,
    BloombergScraper,
    SkyNewsScraper,
    SVTScraper,
];

export async function scrapeAllSources(): Promise<ScrapedArticle[]> {
    const results = await Promise.allSettled(scrapers.map(s => s.scrape()));

    const allArticles: ScrapedArticle[] = [];

    results.forEach(result => {
        if (result.status === 'fulfilled') {
            allArticles.push(...result.value);
        }
    });

    return allArticles;
}
