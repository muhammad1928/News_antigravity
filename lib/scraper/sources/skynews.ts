import { NewsScraper, ScrapedArticle } from "../types";
import axios from "axios";
import * as cheerio from "cheerio";

export const SkyNewsScraper: NewsScraper = {
    name: "Sky News",
    baseUrl: "https://news.sky.com",
    async scrape(): Promise<ScrapedArticle[]> {
        try {
            const { data } = await axios.get(this.baseUrl, {
                headers: {
                    'User-Agent': 'Mozilla/5.0'
                }
            });
            const $ = cheerio.load(data);
            const articles: ScrapedArticle[] = [];

            $('.sdc-site-tile__headline').each((_, element) => {
                const linkElement = $(element).find('a');
                const title = linkElement.text().trim();
                const link = linkElement.attr('href');

                if (title && link) {
                    articles.push({
                        title,
                        url: link.startsWith('http') ? link : `https://news.sky.com${link}`,
                        source: "Sky News",
                        content: "",
                        publishedAt: new Date(),
                    });
                }
            });

            return articles.slice(0, 10);
        } catch (error) {
            console.error("Sky News Scrape Failed:", error);
            return [];
        }
    }
};
