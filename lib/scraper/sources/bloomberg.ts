import { NewsScraper, ScrapedArticle } from "../types";
import axios from "axios";
import * as cheerio from "cheerio";

export const BloombergScraper: NewsScraper = {
    name: "Bloomberg",
    baseUrl: "https://www.bloomberg.com",
    async scrape(): Promise<ScrapedArticle[]> {
        // Bloomberg has heavy anti-bot protections.
        // This is a basic attempt. Real production usage requires proxies/API.
        try {
            const { data } = await axios.get(this.baseUrl, {
                headers: {
                    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
                    'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8'
                }
            });
            const $ = cheerio.load(data);
            const articles: ScrapedArticle[] = [];

            // Selectors for Bloomberg
            $('article, [data-component="story-card"]').each((_, element) => {
                const title = $(element).find('h3, [class*="headline"]').text().trim();
                const link = $(element).find('a').attr('href');

                if (title && link) {
                    articles.push({
                        title,
                        url: link.startsWith('http') ? link : `https://www.bloomberg.com${link}`,
                        source: "Bloomberg",
                        content: "",
                        publishedAt: new Date(),
                    });
                }
            });

            return articles.slice(0, 10);
        } catch (error) {
            console.error("Bloomberg Scrape Failed (Expected due to Bot/Paywall protection):", error);
            return [];
        }
    }
};
