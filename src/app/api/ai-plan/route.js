import { NextResponse } from "next/server";

export async function POST(request) {
  const { prompt, lang = "en" } = await request.json();
  const clean = String(prompt || "").replace(/[<>]/g, "").trim().slice(0, 200);
  if (!clean) return NextResponse.json({ ok: false }, { status: 400 });
  const isIt = lang === "it";
  const client = isIt ? "Milano AI Sprint" : "Milan AI Sprint";
  const suggestions = isIt
    ? [
        { title: `Architettura UI Next.js: ${clean.slice(0, 34)}`, client, stack: "Next.js 14 • React • Tailwind", priority: "high", budgetEur: 1800 },
        { title: "Integrazione Endpoint Agente LLM & Validazione API", client, stack: "AI Agents • REST API • Security", priority: "high", budgetEur: 2200 },
        { title: "Localizzazione Bilingue (IT/EN) & Core Web Vitals", client, stack: "React i18n • Performance • Git", priority: "medium", budgetEur: 1100 }
      ]
    : [
        { title: `Next.js App Router UI: ${clean.slice(0, 34)}`, client, stack: "Next.js 14 • React • Tailwind", priority: "high", budgetEur: 1800 },
        { title: "LLM Agent Workflow Endpoint & Hardened API Validation", client, stack: "AI Agents • REST API • Security", priority: "high", budgetEur: 2200 },
        { title: "Bilingual Localization (EN/IT) & Lighthouse Optimization", client, stack: "React i18n • Performance • Git", priority: "medium", budgetEur: 1100 }
      ];
  return NextResponse.json({ ok: true, suggestions });
}
