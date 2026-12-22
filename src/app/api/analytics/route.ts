import { NextRequest, NextResponse } from "next/server";
import fs from "node:fs";
import path from "node:path";
import { isAdminAuthenticated } from "@/lib/admin-auth";

interface AnalyticsData {
  totalViews: number;
  totalStarts: number;
  totalCompletions: number;
  totalPassed: number;
  bySlug: Record<string, { views: number; starts: number; completions: number }>;
  byCountry: Record<string, number>;
  byReferrer: Record<string, number>;
  recentEvents: Array<{
    timestamp: string;
    type: string;
    slug: string;
    country: string;
    score?: number;
  }>;
}

const DEFAULT_DATA: AnalyticsData = {
  totalViews: 0,
  totalStarts: 0,
  totalCompletions: 0,
  totalPassed: 0,
  bySlug: {},
  byCountry: {},
  byReferrer: {},
  recentEvents: [],
};

const DATA_FILE = path.join(process.cwd(), "data", "analytics.json");

let memoryStore: AnalyticsData | null = null;

function readStore(): AnalyticsData {
  if (memoryStore) return memoryStore;
  try {
    if (fs.existsSync(DATA_FILE)) {
      const raw = fs.readFileSync(DATA_FILE, "utf-8");
      memoryStore = JSON.parse(raw) as AnalyticsData;
      return memoryStore;
    }
  } catch {
    // Fallback to memory store on serverless read-only filesystem
  }
  memoryStore = structuredClone(DEFAULT_DATA);
  return memoryStore;
}

function writeStore(data: AnalyticsData) {
  memoryStore = data;
  try {
    const dir = path.dirname(DATA_FILE);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), "utf-8");
  } catch {
    // Graceful no-op on serverless read-only filesystem
  }
}

function classifyReferrer(ref: string): string {
  const lower = (ref || "").toLowerCase();
  if (!lower || lower === "directo") return "Directo / Interno";
  if (lower.includes("google.")) return "Google Orgánico";
  if (lower.includes("instagram.") || lower.includes("tiktok.")) return "Reels / Social";
  if (lower.includes("youtube.")) return "YouTube";
  if (lower.includes("chatgpt.") || lower.includes("perplexity.") || lower.includes("claude."))
    return "Buscadores IA";
  return "Otros sitios";
}

export async function GET() {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const data = readStore();
  return NextResponse.json(data);
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const type = body?.type as "view" | "start" | "complete";
    const slug = String(body?.slug || "desconocido").slice(0, 120);
    const country = String(body?.country || "Desconocido").slice(0, 60);
    const referrer = classifyReferrer(String(body?.referrer || ""));

    if (!["view", "start", "complete"].includes(type)) {
      return NextResponse.json({ error: "Invalid event type" }, { status: 400 });
    }

    const store = readStore();

    if (!store.bySlug[slug]) {
      store.bySlug[slug] = { views: 0, starts: 0, completions: 0 };
    }

    if (type === "view") {
      store.totalViews += 1;
      store.bySlug[slug].views += 1;
      store.byCountry[country] = (store.byCountry[country] || 0) + 1;
      store.byReferrer[referrer] = (store.byReferrer[referrer] || 0) + 1;
    } else if (type === "start") {
      store.totalStarts += 1;
      store.bySlug[slug].starts += 1;
    } else if (type === "complete") {
      store.totalCompletions += 1;
      store.bySlug[slug].completions += 1;
      if (body?.passed) store.totalPassed += 1;
    }

    store.recentEvents.unshift({
      timestamp: new Date().toISOString(),
      type,
      slug,
      country,
      score: typeof body?.score === "number" ? body.score : undefined,
    });
    store.recentEvents = store.recentEvents.slice(0, 25);

    writeStore(store);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Malformed payload" }, { status: 400 });
  }
}
