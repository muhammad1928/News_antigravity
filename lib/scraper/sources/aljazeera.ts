import { NewsScraper, ScrapedArticle } from "../types";
import axios from "axios";
import * as cheerio from "cheerio";

export const AlJazeeraScraper: NewsScraper = {
    name: "Al Jazeera",
    baseUrl: "https://www.aljazeera.com",
    async scrape(): Promise<ScrapedArticle[]> {
        console.log(`Starting scrape for ${this.name}...`);
        try {
            const { data } = await axios.get(this.baseUrl, {
                headers: {
                    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
                }
            });
            const $ = cheerio.load(data);
            const articles: ScrapedArticle[] = [];

            // Selectors based on Al Jazeera generally (featured articles, latest)
            // Usually h3.article-card__title or generic standard tags
            $('article').each((_, element) => {
                const titleElement = $(element).find('h3').first();
                const title = titleElement.text().trim();
                const linkElement = $(element).find('a').first(); // Adjust if title is link
                let link = linkElement.attr('href') || titleElement.closest('a').attr('href');

                if (!link && titleElement.parent().is('a')) {
                    link = titleElement.parent().attr('href');
                }

                if (title && link) {
                    const fullUrl = link.startsWith('http') ? link : `https://www.aljazeera.com${link}`;

                    // Avoid video links or non-news possibly?
                    if (!fullUrl.includes('/program/')) {
                        articles.push({
                            title,
                            url: fullUrl,
                            source: "Al Jazeera",
                            content: "", // Placeholder - would need separate fetch
                            publishedAt: new Date(), // Placeholder - need to parse date if available
                            language: 'en'
                        });
                    }
                }
            });

            console.log(`Found ${articles.length} articles from Al Jazeera.`);
            return articles.slice(0, 15); // Return top 15
        } catch (error) {
            console.error(`Failed to scrape ${this.name}:`, error);
            return [];
        }
    }
};
