"use client";
import { useEffect, useMemo, useState } from "react";
import { dictionary } from "../lib/i18n";

const STAGES = ["todo", "in_progress", "review", "done"];

export default function HomePage() {
  const [lang, setLang] = useState("en");
  const [tasks, setTasks] = useState([]);
  const [query, setQuery] = useState("");
  const [aiOpen, setAiOpen] = useState(false);
  const [aiPrompt, setAiPrompt] = useState("");
  const [aiResults, setAiResults] = useState([]);
  const t = dictionary[lang];

  useEffect(() => {
    fetch("/api/tasks").then((r) => r.json()).then((d) => d?.tasks && setTasks(d.tasks));
  }, []);

  const filtered = useMemo(
    () => tasks.filter((x) => !query || x.title.toLowerCase().includes(query.toLowerCase()) || x.stack.toLowerCase().includes(query.toLowerCase())),
    [tasks, query]
  );

  async function advance(item) {
    const next = STAGES[(STAGES.indexOf(item.status) + 1) % 4];
    setTasks((p) => p.map((x) => (x.id === item.id ? { ...x, status: next } : x)));
    await fetch("/api/tasks", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: item.id, status: next }) });
  }

  async function generateAi(e) {
    e.preventDefault();
    const res = await fetch("/api/ai-plan", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ prompt: aiPrompt, lang }) });
    const data = await res.json();
    if (data?.suggestions) setAiResults(data.suggestions);
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-6 space-y-6">
      <header className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Veloce<span className="text-teal-400">Board</span></h1>
          <p className="text-xs text-slate-400">{t.brandSubtitle}</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setLang("en")} className="px-3 py-1.5 rounded-lg bg-slate-800 text-xs">EN</button>
          <button onClick={() => setLang("it")} className="px-3 py-1.5 rounded-lg bg-slate-800 text-xs">IT</button>
          <button onClick={() => setAiOpen(true)} className="px-4 py-1.5 rounded-lg bg-violet-600 text-xs font-semibold">{t.aiBtn}</button>
        </div>
      </header>
      <main className="max-w-7xl mx-auto space-y-6">
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t.searchPlaceholder} className="w-full rounded-xl bg-slate-900 border border-slate-800 px-4 py-2.5 text-sm" />
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {STAGES.map((st) => (
            <div key={st} className="rounded-2xl bg-slate-900/70 border border-slate-800 p-4 space-y-3">
              <h2 className="font-semibold text-sm">{t.columns[st]}</h2>
              {filtered.filter((x) => x.status === st).map((item) => (
                <div key={item.id} className="rounded-xl bg-slate-950 border border-slate-800 p-3 space-y-2">
                  <div className="flex justify-between text-xs"><span className="text-teal-300">{item.priority.toUpperCase()}</span><span>€{item.budgetEur}</span></div>
                  <h3 className="text-sm font-semibold">{item.title}</h3>
                  <p className="text-xs text-slate-400">{item.stack}</p>
                  <button onClick={() => advance(item)} className="text-xs text-teal-400">{t.advanceBtn}</button>
                </div>
              ))}
            </div>
          ))}
        </div>
      </main>
      {aiOpen && (
        <div className="fixed inset-0 bg-black/75 flex items-center justify-center p-4">
          <form onSubmit={generateAi} className="w-full max-w-md rounded-2xl bg-slate-900 border border-violet-500/40 p-6 space-y-4">
            <h2 className="font-bold text-lg">{t.aiModalTitle}</h2>
            <textarea value={aiPrompt} onChange={(e) => setAiPrompt(e.target.value)} className="w-full rounded-xl bg-slate-950 border border-slate-700 p-3 text-sm" rows={3} />
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setAiOpen(false)} className="px-3 py-1.5 text-xs">Close</button>
              <button type="submit" className="px-4 py-1.5 rounded-lg bg-teal-400 text-slate-950 font-bold text-xs">{t.aiGenerateBtn}</button>
            </div>
            {aiResults.map((r, i) => (<div key={i} className="text-xs border-t border-slate-800 pt-2">{r.title} — €{r.budgetEur}</div>))}
          </form>
        </div>
      )}
    </div>
  );
}
