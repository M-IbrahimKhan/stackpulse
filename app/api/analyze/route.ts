import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { buildAnalysisPrompt, parseGeminiResponse } from "@/lib/gemini";
import { NewsItem } from "@/lib/news-sources";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { stackProfile, newsItems = [] } = body as {
      stackProfile: { tools: string[]; monthlySpend: number; useCase: string };
      newsItems: NewsItem[];
    };

    if (!stackProfile || !stackProfile.tools?.length) {
      return NextResponse.json({ error: "Missing stack profile" }, { status: 400 });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === "placeholder_replace_with_real_key") {
      return NextResponse.json({ error: "Gemini API key not configured" }, { status: 500 });
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({
      model: "gemini-2.0-flash",
      generationConfig: {
        responseMimeType: "application/json",
        temperature: 0.4,
      },
    });

    const prompt = buildAnalysisPrompt(stackProfile, newsItems);
    const result = await model.generateContent(prompt);
    const text = result.response.text();

    const insights = parseGeminiResponse(text);

    if (insights.length === 0) {
      return NextResponse.json({ error: "Failed to parse Gemini response" }, { status: 500 });
    }

    return NextResponse.json({ insights });
  } catch (err) {
    console.error("analyze error:", err);
    return NextResponse.json({ error: "Analysis failed" }, { status: 500 });
  }
}
