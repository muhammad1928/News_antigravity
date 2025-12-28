import { NewsScraper, ScrapedArticle } from "../types";
import axios from "axios";
import * as cheerio from "cheerio";

export const SVTScraper: NewsScraper = {
    name: "SVT Nyheter",
    baseUrl: "https://www.svt.se",
    async scrape(): Promise<ScrapedArticle[]> {
        try {
            const { data } = await axios.get(this.baseUrl, {
                headers: {
                    'User-Agent': 'Mozilla/5.0'
                }
            });
            const $ = cheerio.load(data);
            const articles: ScrapedArticle[] = [];

            // SVT selectors (approximate, subject to change)
            $('h1, h2, h3').each((_, element) => {
                const linkElement = $(element).closest('a');
                if (linkElement.length > 0) {
                    const title = $(element).text().trim();
                    const link = linkElement.attr('href');

                    if (title && link && link.includes('/nyheter/')) {
                        articles.push({
                            title,
                            url: link.startsWith('http') ? link : `https://www.svt.se${link}`,
                            source: "SVT Nyheter",
                            content: "",
                            publishedAt: new Date(),
                            language: 'sv' // Swedish
                        });
                    }
                }
            });

            return articles.slice(0, 10);
        } catch (error) {
            console.error("SVT Scrape Failed:", error);
            return [];
        }
    }
};
