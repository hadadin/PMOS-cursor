import { getMonthlyNotes, getWeeklyNotes, getDecisions, getProjects } from "@/lib/vault";
import { format, startOfMonth, endOfMonth } from "date-fns";
import Link from "next/link";

export default function MonthPage() {
  const now = new Date();
  const monthKey = format(now, "yyyy-MM");
  const monthStart = startOfMonth(now);
  const monthEnd = endOfMonth(now);

  const monthlies = getMonthlyNotes();
  const currentMonth = monthlies.find((m) => m.month === monthKey);
  const weeklies = getWeeklyNotes().filter((w) => w.month === monthKey);
  const decisions = getDecisions().filter((d) => {
    if (!d.date) return false;
    return d.date >= format(monthStart, "yyyy-MM-dd") && d.date <= format(monthEnd, "yyyy-MM-dd");
  });
  const projects = getProjects().filter((p) => p.status !== "done" && p.status !== "archived");

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">{format(now, "MMMM yyyy")}</h1>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex gap-1 text-sm border border-[var(--border)] rounded-lg overflow-hidden">
            <Link href="/day" className="px-3 py-1.5 hover:bg-[var(--muted)]">Day</Link>
            <Link href="/week" className="px-3 py-1.5 hover:bg-[var(--muted)]">Week</Link>
            <Link href="/month" className="px-3 py-1.5 bg-[var(--accent)] text-white">Month</Link>
          </div>
        </div>
      </div>

      {/* Monthly narrative */}
      {currentMonth && (
        <section className="border border-[var(--border)] rounded-lg p-5">
          <h2 className="font-medium mb-2">Monthly Summary</h2>
          <div className="text-sm text-[var(--muted-foreground)] whitespace-pre-wrap">
            {currentMonth.content.slice(0, 800)}
          </div>
        </section>
      )}

      {/* Week strip */}
      <section>
        <h2 className="text-sm font-medium text-[var(--muted-foreground)] uppercase tracking-wide mb-3">Weeks this month</h2>
        <div className="grid grid-cols-5 gap-2">
          {weeklies.map((w) => (
            <div key={w.slug} className="border border-[var(--border)] rounded-lg p-3 text-center">
              <p className="text-sm font-medium">{w.week}</p>
              <p className="text-xs text-[var(--muted-foreground)] mt-1">
                {w.content.slice(0, 40)}...
              </p>
            </div>
          ))}
          {weeklies.length === 0 && (
            <p className="text-sm text-[var(--muted-foreground)] col-span-5">No weekly notes yet this month</p>
          )}
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top projects */}
        <section>
          <h2 className="text-sm font-medium text-[var(--muted-foreground)] uppercase tracking-wide mb-3">
            Active Projects ({projects.length})
          </h2>
          <div className="space-y-2">
            {projects.map((p) => (
              <div key={p.slug} className="flex items-center justify-between border border-[var(--border)] rounded-lg p-3">
                <div>
                  <p className="text-sm font-medium">{p.title}</p>
                  <p className="text-xs text-[var(--muted-foreground)]">{p.phase}</p>
                </div>
                <span className={`text-xs px-2 py-0.5 rounded-full ${
                  p.status === "at-risk" ? "bg-red-100 text-red-700" :
                  p.status === "blocked" ? "bg-yellow-100 text-yellow-700" :
                  "bg-blue-100 text-blue-700"
                }`}>{p.status}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Decisions this month */}
        <section>
          <h2 className="text-sm font-medium text-[var(--muted-foreground)] uppercase tracking-wide mb-3">
            Decisions this month ({decisions.length})
          </h2>
          <div className="space-y-2">
            {decisions.length === 0 && <p className="text-sm text-[var(--muted-foreground)]">None yet</p>}
            {decisions.map((d) => (
              <div key={d.slug} className="border border-[var(--border)] rounded-lg p-3">
                <p className="text-sm font-medium">{d.title}</p>
                <p className="text-xs text-[var(--muted-foreground)]">{d.date} · {d.project}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
