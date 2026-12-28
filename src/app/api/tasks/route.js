import { NextResponse } from "next/server";

let tasksStore = [
  { id: "vb-101", title: "AI-Assisted Customer Portal & Next.js API", client: "Milano Tech Studio", stack: "Next.js • LLM API • REST", priority: "high", status: "in_progress", budgetEur: 2400 },
  { id: "vb-102", title: "Responsive Design System & Tailwind UI Components", client: "Torino FinTech Lab", stack: "React • Tailwind CSS", priority: "medium", status: "review", budgetEur: 1650 },
  { id: "vb-103", title: "HTTP Security Headers, Rate Limiting & GDPR Consent", client: "Roma Health Portal", stack: "Next.js • Web Security", priority: "high", status: "todo", budgetEur: 1300 },
  { id: "vb-104", title: "Bilingual i18n Localization (English / Italiano)", client: "Firenze Travel Tech", stack: "JavaScript • React i18n", priority: "low", status: "done", budgetEur: 950 }
];

const sanitize = (v, m = 120) => String(v || "").replace(/[<>]/g, "").trim().slice(0, m);

export async function GET() {
  return NextResponse.json({ ok: true, tasks: tasksStore });
}

export async function POST(request) {
  const body = await request.json();
  const title = sanitize(body.title, 120);
  if (!title) return NextResponse.json({ ok: false, error: "Title required" }, { status: 400 });
  const task = {
    id: `vb-${Date.now().toString().slice(-5)}`,
    title,
    client: sanitize(body.client || "Italy Digital Sprint", 80),
    stack: sanitize(body.stack || "Next.js • React • Tailwind", 80),
    priority: ["high", "medium", "low"].includes(body.priority) ? body.priority : "medium",
    status: "todo",
    budgetEur: Math.max(0, Math.min(100000, Number(body.budgetEur) || 1500))
  };
  tasksStore = [task, ...tasksStore];
  return NextResponse.json({ ok: true, task }, { status: 201 });
}

export async function PATCH(request) {
  const { id, status } = await request.json();
  if (!id || !["todo", "in_progress", "review", "done"].includes(status)) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  tasksStore = tasksStore.map((t) => (t.id === id ? { ...t, status } : t));
  return NextResponse.json({ ok: true, tasks: tasksStore });
}

export async function DELETE(request) {
  const id = new URL(request.url).searchParams.get("id");
  tasksStore = tasksStore.filter((t) => t.id !== id);
  return NextResponse.json({ ok: true });
}
