export interface ScrapedArticle {
    title: string;
    url: string;
    source: string;
    content: string;
    publishedAt: Date;
    summary?: string;
    imageUrl?: string;
    author?: string;
    language?: string;
}

export interface NewsScraper {
    name: string;
    baseUrl: string;
    scrape(): Promise<ScrapedArticle[]>;
}
