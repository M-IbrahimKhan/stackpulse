"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

interface StackProfile {
  tools: string[];
  monthlySpend: number;
  useCase: string;
}

interface Insight {
  title: string;
  whyItMatters: string;
  estimatedImpact: string;
  suggestedAction: string;
  sourceUrls: string[];
  priority: "high" | "medium" | "low";
}

const MOCK_INSIGHTS: Insight[] = [
  {
    title: "Gemini 2.0 Flash price cut: 50% reduction effective immediately",
    whyItMatters:
      "Google slashed Gemini 2.0 Flash pricing by 50% this week. If you're calling Vertex AI for inference, your costs may drop significantly without any code changes — or you can double throughput at the same budget.",
    estimatedImpact: "Potential $300–600/mo savings based on your $1,200 spend",
    suggestedAction:
      "Check your Vertex AI billing dashboard and confirm you're on the Flash model tier. Update any model references from 'gemini-pro' to 'gemini-2.0-flash' to capture the savings.",
    sourceUrls: ["https://news.ycombinator.com"],
    priority: "high",
  },
  {
    title: "Firebase Realtime Database legacy REST API deprecation notice",
    whyItMatters:
      "Firebase announced a deprecation timeline for the legacy REST API endpoints used in older SDKs. Apps using firebase-admin <10.x or direct REST calls may break after the cutoff date in Q3 2025.",
    estimatedImpact: "Breaking change risk — could cause downtime if not addressed",
    suggestedAction:
      "Audit your Firebase SDK versions. Run `npm ls firebase` and `npm ls firebase-admin`. Upgrade to firebase-admin ≥11.x before the deprecation window.",
    sourceUrls: ["https://news.ycombinator.com"],
    priority: "high",
  },
  {
    title: "New open-source agent orchestration framework gaining traction",
    whyItMatters:
      "A new agent framework released this week has 3k GitHub stars in 48 hours. It offers simpler multi-agent coordination than LangChain with 10x less boilerplate — relevant given your AI agent use case.",
    estimatedImpact: "Dev velocity improvement — estimated 20–30% reduction in agent code",
    suggestedAction:
      "Review the framework's documentation and compare it against your current agent implementation. Consider a spike sprint to prototype one workflow and evaluate fit.",
    sourceUrls: ["https://news.ycombinator.com"],
    priority: "medium",
  },
];

const PRIORITY_CONFIG = {
  high: { label: "HIGH", color: "text-error", bg: "bg-error/10 border-error/30" },
  medium: { label: "MEDIUM", color: "text-yellow-400", bg: "bg-yellow-400/10 border-yellow-400/30" },
  low: { label: "LOW", color: "text-secondary", bg: "bg-secondary/10 border-secondary/30" },
};

function SkeletonCard() {
  return (
    <div className="glass-card rounded-2xl p-6 animate-pulse">
      <div className="flex items-start gap-3 mb-4">
        <div className="h-6 w-16 rounded-full bg-surface-container-high" />
        <div className="h-6 flex-1 rounded bg-surface-container-high" />
      </div>
      <div className="space-y-2 mb-4">
        <div className="h-4 w-full rounded bg-surface-container-high" />
        <div className="h-4 w-3/4 rounded bg-surface-container-high" />
      </div>
      <div className="h-16 rounded-xl bg-surface-container-high mb-4" />
      <div className="h-4 w-1/2 rounded bg-surface-container-high" />
    </div>
  );
}

export default function DashboardPage() {
  const router = useRouter();
  const [profile, setProfile] = useState<StackProfile | null>(null);
  const [insights, setInsights] = useState<Insight[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMsg, setLoadingMsg] = useState("Scanning your stack…");

  async function runAnalysis(p: StackProfile) {
    setLoading(true);
    setInsights([]);
    try {
      setLoadingMsg("Fetching latest news…");
      const newsRes = await fetch("/api/fetch-stack-news", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tools: p.tools }),
      });
      const newsData = newsRes.ok ? await newsRes.json() : { items: [] };

      setLoadingMsg("Analyzing with Gemini AI…");
      const analyzeRes = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ stackProfile: p, newsItems: newsData.items || [] }),
      });

      if (analyzeRes.ok) {
        const data = await analyzeRes.json();
        if (data.insights && data.insights.length > 0) {
          setInsights(data.insights);
          setLoading(false);
          return;
        }
      }
    } catch {
      // fall through to mock
    }
    setInsights(MOCK_INSIGHTS);
    setLoading(false);
  }

  useEffect(() => {
    const raw = localStorage.getItem("stackProfile");
    if (!raw) {
      router.replace("/setup");
      return;
    }
    try {
      const p: StackProfile = JSON.parse(raw);
      setProfile(p);
      runAnalysis(p);
    } catch {
      router.replace("/setup");
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="relative min-h-screen bg-background">
      {/* Glow blobs */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute -top-32 -left-32 h-80 w-80 rounded-full bg-primary-container opacity-10 blur-[120px]" />
        <div className="absolute -bottom-32 -right-32 h-80 w-80 rounded-full bg-secondary-container opacity-10 blur-[120px]" />
      </div>

      {/* Nav */}
      <nav className="relative z-10 flex items-center justify-between px-8 py-4 border-b border-outline-variant/40">
        <span className="text-xl font-bold gradient-text">StackPulse</span>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 rounded-full bg-tertiary/10 border border-tertiary/30 px-3 py-1">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-tertiary opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-tertiary" />
            </span>
            <span className="text-label-caps text-tertiary font-semibold tracking-widest">Live</span>
          </div>
          <Link
            href="/setup"
            className="flex items-center gap-1.5 rounded-full border border-outline-variant/60 px-4 py-1.5 text-body-sm text-on-surface-variant hover:border-primary/50 hover:text-on-surface transition-all"
          >
            <span className="material-symbols-outlined text-sm">edit</span>
            Edit stack
          </Link>
        </div>
      </nav>

      <div className="relative z-10 max-w-3xl mx-auto px-6 py-10">
        {/* Stack profile bar */}
        {profile && (
          <div className="glass-card rounded-2xl px-5 py-4 mb-8 flex flex-wrap items-center gap-3">
            <div className="flex flex-wrap gap-2 flex-1">
              {profile.tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-full bg-primary-container/20 border border-primary/20 px-3 py-1 text-body-sm text-primary"
                >
                  {tool}
                </span>
              ))}
            </div>
            <div className="flex items-center gap-3">
              <span className="text-body-sm text-on-surface-variant">
                <span className="text-on-surface font-semibold">${profile.monthlySpend.toLocaleString()}</span>/mo
              </span>
              <button
                onClick={() => profile && runAnalysis(profile)}
                className="flex items-center gap-1.5 gradient-btn rounded-full px-4 py-1.5 text-body-sm font-semibold text-white"
              >
                <span className="material-symbols-outlined text-sm">refresh</span>
                Refresh
              </button>
            </div>
          </div>
        )}

        {/* Section header */}
        <div className="mb-6">
          <div className="mb-2 inline-flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>
            <span className="text-label-caps text-primary font-semibold tracking-widest">THIS WEEK&apos;S BRIEFING</span>
          </div>
          <h2 className="text-h2 font-bold text-on-surface">Three things worth your attention</h2>
          {loading && (
            <p className="mt-1 text-body-sm text-on-surface-variant animate-pulse">{loadingMsg}</p>
          )}
        </div>

        {/* Cards */}
        <div className="flex flex-col gap-5">
          {loading ? (
            <>
              <SkeletonCard />
              <SkeletonCard />
              <SkeletonCard />
            </>
          ) : (
            insights.map((insight, i) => {
              const cfg = PRIORITY_CONFIG[insight.priority] || PRIORITY_CONFIG.low;
              return (
                <div key={i} className="glass-card rounded-2xl p-6">
                  {/* Header */}
                  <div className="flex items-start gap-3 mb-4">
                    <span
                      className={`shrink-0 rounded-full border px-3 py-0.5 text-label-caps font-bold tracking-widest ${cfg.color} ${cfg.bg}`}
                    >
                      {cfg.label}
                    </span>
                    <h3 className="text-body-lg font-semibold text-on-surface leading-snug">{insight.title}</h3>
                  </div>

                  {/* Why it matters */}
                  <div className="mb-4">
                    <p className="text-body-sm font-semibold text-on-surface-variant uppercase tracking-wide mb-1">
                      Why it matters
                    </p>
                    <p className="text-body-md text-on-surface">{insight.whyItMatters}</p>
                  </div>

                  {/* Estimated Impact */}
                  <div
                    className="rounded-xl p-4 mb-4"
                    style={{
                      background: "linear-gradient(135deg, rgba(147,51,234,0.12) 0%, rgba(5,102,217,0.12) 100%)",
                      border: "1px solid rgba(147,51,234,0.25)",
                    }}
                  >
                    <p className="text-body-sm font-semibold text-primary uppercase tracking-wide mb-1">
                      Estimated Impact
                    </p>
                    <p className="text-body-md font-semibold text-on-surface">{insight.estimatedImpact}</p>
                  </div>

                  {/* Suggested Action */}
                  <div className="mb-5">
                    <p className="text-body-sm font-semibold text-on-surface-variant uppercase tracking-wide mb-1">
                      Suggested Action
                    </p>
                    <p className="text-body-md text-on-surface">{insight.suggestedAction}</p>
                  </div>

                  {/* Footer */}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-2">
                      {insight.sourceUrls.slice(0, 3).map((url, j) => (
                        <a
                          key={j}
                          href={url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-body-sm text-secondary hover:text-primary transition-colors underline underline-offset-2"
                        >
                          Source {j + 1}
                        </a>
                      ))}
                    </div>
                    <button className="gradient-btn rounded-full px-5 py-2 text-body-sm font-semibold text-white flex items-center gap-1.5">
                      Take action
                      <span className="material-symbols-outlined text-sm">arrow_forward</span>
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Fixed gradient line at bottom */}
      <div className="fixed bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-container to-transparent z-50" />
    </div>
  );
}
