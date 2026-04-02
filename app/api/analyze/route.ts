import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const bodySchema = z.object({
  youtubeUrl: z.string().url().refine((url) => /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be)\//.test(url), {
    message: "Invalid YouTube URL"
  })
});

const OPENAI_URL = "https://api.openai.com/v1/responses";

export async function POST(req: NextRequest) {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    return NextResponse.json({ error: "OPENAI_API_KEY is not configured" }, { status: 500 });
  }

  try {
    const json = await req.json();
    const parsed = bodySchema.safeParse(json);

    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Invalid request" }, { status: 400 });
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15_000);

    const prompt = `Analyze this YouTube video URL and return JSON with keys summary, telegramPost, shortsIdeas (array): ${parsed.data.youtubeUrl}`;

    const response = await fetch(OPENAI_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "gpt-4.1-mini",
        input: prompt,
        max_output_tokens: 500
      }),
      signal: controller.signal,
      cache: "no-store"
    });

    clearTimeout(timeout);

    if (!response.ok) {
      return NextResponse.json({ error: "Analysis provider request failed" }, { status: 502 });
    }

    const data = (await response.json()) as { output_text?: string };

    return NextResponse.json({
      result: data.output_text ?? ""
    });
  } catch {
    return NextResponse.json({ error: "Unexpected server error" }, { status: 500 });
  }
}

export function GET() {
  return NextResponse.json({ error: "Method not allowed" }, { status: 405 });
}
