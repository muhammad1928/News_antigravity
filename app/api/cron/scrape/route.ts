import { NextResponse } from 'next/server';
import { scrapeAllSources } from '@/lib/scraper';

export const dynamic = 'force-dynamic'; // Ensure it's not cached

export async function GET() {
    try {
        console.log("Triggering scrape...");
        const articles = await scrapeAllSources();

        // TODO: Deduplicate and Save to Database
        // For now, just return the scraped data for verification

        return NextResponse.json({
            success: true,
            count: articles.length,
            articles
        });
    } catch (error) {
        console.error("Scrape API Error:", error);
        return NextResponse.json({ success: false, error: 'Scrape failed' }, { status: 500 });
    }
}
