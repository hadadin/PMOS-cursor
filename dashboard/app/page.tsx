import { getProjects, getTasks, getKPIs, getMeetings, getDailyNotes } from "@/lib/vault";
import { BarChart3, FolderKanban, CheckSquare, Calendar } from "lucide-react";

export default function HomePage() {
  const projects = getProjects().filter((p) => p.status !== "done" && p.status !== "archived");
  const tasks = getTasks().filter((t) => t.status !== "done");
  const kpis = getKPIs();
  const meetings = getMeetings().slice(0, 5);
  const dailies = getDailyNotes().slice(0, 7);

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Today</h1>
        <p className="text-[var(--muted-foreground)]">
          {new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" })}
        </p>
      </div>

      {/* KPI Tiles */}
      <section>
        <h2 className="text-sm font-medium text-[var(--muted-foreground)] uppercase tracking-wide mb-3">KPIs</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {kpis.map((kpi) => (
            <div key={kpi.slug} className="border border-[var(--border)] rounded-lg p-4">
              <p className="text-xs font-medium text-[var(--muted-foreground)] uppercase">{kpi.name}</p>
              <p className="text-2xl font-bold mt-1">{kpi.current ?? "—"}</p>
              <p className="text-sm text-[var(--muted-foreground)]">→ {kpi.goal ?? "—"} goal</p>
            </div>
          ))}
        </div>
      </section>

      {/* Two-column: Projects + Today */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Active Projects */}
        <section>
          <h2 className="text-sm font-medium text-[var(--muted-foreground)] uppercase tracking-wide mb-3 flex items-center gap-2">
            <FolderKanban size={14} /> Active Projects
          </h2>
          <div className="space-y-3">
            {projects.map((p) => (
              <div key={p.slug} className="border border-[var(--border)] rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-medium">{p.title}</h3>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    p.status === "at-risk" ? "bg-red-100 text-red-700" :
                    p.status === "blocked" ? "bg-yellow-100 text-yellow-700" :
                    p.status === "in-progress" ? "bg-blue-100 text-blue-700" :
                    "bg-gray-100 text-gray-700"
                  }`}>
                    {p.status}
                  </span>
                </div>
                <p className="text-sm text-[var(--muted-foreground)] mt-1">
                  {p.phase}{p.deadline ? ` · ${p.deadline}` : ""}
                </p>
                {p.kpis.length > 0 && (
                  <div className="flex gap-1 mt-2">
                    {p.kpis.map((k) => (
                      <span key={k} className="text-xs bg-[var(--muted)] px-2 py-0.5 rounded">{k}</span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Today's sidebar */}
        <div className="space-y-6">
          {/* Meetings */}
          <section>
            <h2 className="text-sm font-medium text-[var(--muted-foreground)] uppercase tracking-wide mb-3 flex items-center gap-2">
              <Calendar size={14} /> Recent Meetings
            </h2>
            <div className="space-y-2">
              {meetings.length === 0 && <p className="text-sm text-[var(--muted-foreground)]">No meetings yet</p>}
              {meetings.map((m) => (
                <div key={m.slug} className="flex items-center gap-3 py-2 border-b border-[var(--border)] last:border-0">
                  <span className="text-sm font-mono text-[var(--muted-foreground)]">{m.date}</span>
                  <span className="text-sm">{m.topic || m.slug}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Tasks Due */}
          <section>
            <h2 className="text-sm font-medium text-[var(--muted-foreground)] uppercase tracking-wide mb-3 flex items-center gap-2">
              <CheckSquare size={14} /> Tasks
            </h2>
            <div className="space-y-2">
              {tasks.length === 0 && <p className="text-sm text-[var(--muted-foreground)]">No tasks yet</p>}
              {tasks.slice(0, 5).map((t) => (
                <div key={t.slug} className="flex items-center justify-between py-2 border-b border-[var(--border)] last:border-0">
                  <span className="text-sm">{t.title || t.slug}</span>
                  <span className="text-xs bg-[var(--muted)] px-2 py-0.5 rounded">{t.project || ""}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* Last 7 dailies */}
      {dailies.length > 0 && (
        <section>
          <h2 className="text-sm font-medium text-[var(--muted-foreground)] uppercase tracking-wide mb-3">Last 7 Days</h2>
          <div className="grid grid-cols-7 gap-2">
            {dailies.map((d) => (
              <div key={d.slug} className="border border-[var(--border)] rounded-md p-2 text-center">
                <p className="text-xs font-mono text-[var(--muted-foreground)]">{d.date}</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
