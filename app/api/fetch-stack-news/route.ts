import { NextRequest, NextResponse } from "next/server";
import {
  fetchHNStories,
  deduplicateByUrl,
  buildCache,
  isCacheValid,
  NewsItem,
} from "@/lib/news-sources";

const cache = buildCache();

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const tools: string[] = body.tools || [];

    if (tools.length === 0) {
      return NextResponse.json({ items: [], fetchedAt: new Date().toISOString(), cached: false });
    }

    const cacheKey = tools.slice().sort().join(",");
    const cached = cache.get(cacheKey);
    if (cached && isCacheValid(cached)) {
      return NextResponse.json({ items: cached.items, fetchedAt: new Date().toISOString(), cached: true });
    }

    const results = await Promise.all(tools.map((tool) => fetchHNStories(tool)));
    let allItems: NewsItem[] = results.flat();
    allItems = deduplicateByUrl(allItems);
    allItems = allItems.filter((item) => !!item.url);
    allItems.sort((a, b) => b.points - a.points);
    allItems = allItems.slice(0, 30);

    cache.set(cacheKey, { items: allItems, timestamp: Date.now() });

    return NextResponse.json({ items: allItems, fetchedAt: new Date().toISOString(), cached: false });
  } catch (err) {
    console.error("fetch-stack-news error:", err);
    return NextResponse.json({ items: [], fetchedAt: new Date().toISOString(), cached: false }, { status: 200 });
  }
}
