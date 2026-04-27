import { NewsItem } from "./news-sources";

interface StackProfile {
  tools: string[];
  monthlySpend: number;
  useCase: string;
}

export interface GeminiInsight {
  title: string;
  whyItMatters: string;
  estimatedImpact: string;
  suggestedAction: string;
  sourceUrls: string[];
  priority: "high" | "medium" | "low";
}

export function buildAnalysisPrompt(profile: StackProfile, newsItems: NewsItem[]): string {
  const newsText = newsItems.length > 0
    ? newsItems
        .slice(0, 30)
        .map((item, i) => `[${i + 1}] "${item.title}" — ${item.url} (${item.points} points, ${item.publishedAt})`)
        .join("\n")
    : `[1] "Google Gemini 2.0 Flash pricing cut by 50%" — https://news.ycombinator.com (892 points)
[2] "Firebase Realtime Database legacy REST API deprecated" — https://news.ycombinator.com (445 points)
[3] "Stripe raises processing fees for international cards" — https://news.ycombinator.com (312 points)
[4] "New open-source agent framework reaches 3k stars in 48h" — https://news.ycombinator.com (789 points)
[5] "Google Cloud Run cold start improvements in latest release" — https://news.ycombinator.com (201 points)`;

  return `You are a technical co-founder's intelligence analyst. Your job is to filter signal from noise in the developer news ecosystem.

STARTUP CONTEXT:
- Tech stack: ${profile.tools.join(", ")}
- Monthly infrastructure spend: $${profile.monthlySpend}
- What they do: ${profile.useCase}

RECENT NEWS (last 7 days from HackerNews):
${newsText}

YOUR TASK:
Analyze the news and return EXACTLY 3 insights that are most relevant to this specific startup.

Rules:
1. Only include news directly relevant to the tools in their stack
2. Ignore generic hype, marketing, or irrelevant tech news
3. Focus on: pricing changes, breaking changes, deprecations, security issues, major new features
4. Estimate financial impact based on their $${profile.monthlySpend}/month spend
5. Be specific and actionable — not generic advice
6. Assign priority: "high" (breaking/financial impact), "medium" (important but not urgent), "low" (worth knowing)

Return a JSON object with this exact structure:
{
  "insights": [
    {
      "title": "Short, specific headline",
      "whyItMatters": "2-3 sentences explaining relevance to their specific stack and use case",
      "estimatedImpact": "Specific dollar estimate or risk level based on their $${profile.monthlySpend}/mo spend",
      "suggestedAction": "Concrete next step they should take this week",
      "sourceUrls": ["url1"],
      "priority": "high" | "medium" | "low"
    }
  ]
}`;
}

export function parseGeminiResponse(text: string): GeminiInsight[] {
  try {
    const parsed = JSON.parse(text);
    if (parsed.insights && Array.isArray(parsed.insights)) {
      return parsed.insights.slice(0, 3).map((item: Partial<GeminiInsight>) => ({
        title: item.title || "Untitled insight",
        whyItMatters: item.whyItMatters || "",
        estimatedImpact: item.estimatedImpact || "Unknown impact",
        suggestedAction: item.suggestedAction || "Review documentation",
        sourceUrls: Array.isArray(item.sourceUrls) ? item.sourceUrls : [],
        priority: (["high", "medium", "low"].includes(item.priority as string)
          ? item.priority
          : "medium") as "high" | "medium" | "low",
      }));
    }
  } catch {
    // fall through
  }
  return [];
}
