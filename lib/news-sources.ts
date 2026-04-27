export interface NewsItem {
  title: string;
  url: string;
  source: "HackerNews";
  publishedAt: string;
  points: number;
  rawText: string;
}

interface HNHit {
  title?: string;
  story_title?: string;
  url?: string;
  story_url?: string;
  created_at?: string;
  points?: number;
  story_text?: string;
  objectID: string;
}

interface CacheEntry {
  items: NewsItem[];
  timestamp: number;
}

const CACHE_TTL_MS = 10 * 60 * 1000;

export function buildCache(): Map<string, CacheEntry> {
  return new Map();
}

export async function fetchHNStories(tool: string): Promise<NewsItem[]> {
  const sevenDaysAgo = Math.floor((Date.now() - 7 * 24 * 60 * 60 * 1000) / 1000);
  const url = `https://hn.algolia.com/api/v1/search?query=${encodeURIComponent(tool)}&tags=story&numericFilters=created_at_i>${sevenDaysAgo}&hitsPerPage=20`;

  const res = await fetch(url, { next: { revalidate: 600 } });
  if (!res.ok) return [];

  const data = await res.json();
  const hits: HNHit[] = data.hits || [];

  return hits
    .filter((h) => h.url || h.story_url)
    .map((h) => ({
      title: h.title || h.story_title || "Untitled",
      url: (h.url || h.story_url)!,
      source: "HackerNews" as const,
      publishedAt: h.created_at || new Date().toISOString(),
      points: h.points || 0,
      rawText: h.story_text || h.title || "",
    }));
}

export function deduplicateByUrl(items: NewsItem[]): NewsItem[] {
  const seen = new Set<string>();
  return items.filter((item) => {
    if (seen.has(item.url)) return false;
    seen.add(item.url);
    return true;
  });
}

export function isCacheValid(entry: CacheEntry): boolean {
  return Date.now() - entry.timestamp < CACHE_TTL_MS;
}
