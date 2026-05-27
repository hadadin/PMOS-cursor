import { getWeeklyNotes, getDailyNotes, getDecisions, getTasks } from "@/lib/vault";
import { format, getISOWeek, startOfISOWeek, endOfISOWeek } from "date-fns";
import Link from "next/link";

export default function WeekPage() {
  const now = new Date();
  const weekNum = getISOWeek(now);
  const year = now.getFullYear();
  const weekKey = `${year}-W${String(weekNum).padStart(2, "0")}`;
  const weekStart = startOfISOWeek(now);
  const weekEnd = endOfISOWeek(now);

  const weeklies = getWeeklyNotes();
  const currentWeek = weeklies.find((w) => w.week === weekKey);
  const dailies = getDailyNotes().filter((d) => d.week === weekKey);
  const decisions = getDecisions().filter((d) => {
    if (!d.date) return false;
    return d.date >= format(weekStart, "yyyy-MM-dd") && d.date <= format(weekEnd, "yyyy-MM-dd");
  });
  const tasks = getTasks();
  const completedThisWeek = tasks.filter((t) => t.status === "done");

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Week {weekNum}</h1>
          <p className="text-[var(--muted-foreground)]">
            {format(weekStart, "MMM d")} – {format(weekEnd, "MMM d, yyyy")}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex gap-1 text-sm border border-[var(--border)] rounded-lg overflow-hidden">
            <Link href="/day" className="px-3 py-1.5 hover:bg-[var(--muted)]">Day</Link>
            <Link href="/week" className="px-3 py-1.5 bg-[var(--accent)] text-white">Week</Link>
            <Link href="/month" className="px-3 py-1.5 hover:bg-[var(--muted)]">Month</Link>
          </div>
        </div>
      </div>

      {/* Weekly narrative */}
      {currentWeek && (
        <section className="border border-[var(--border)] rounded-lg p-5">
          <h2 className="font-medium mb-2">Weekly Summary</h2>
          <div className="text-sm text-[var(--muted-foreground)] whitespace-pre-wrap">
            {currentWeek.content.slice(0, 600)}
          </div>
        </section>
      )}

      {/* Day strip */}
      <section>
        <h2 className="text-sm font-medium text-[var(--muted-foreground)] uppercase tracking-wide mb-3">Days this week</h2>
        <div className="grid grid-cols-7 gap-2">
          {Array.from({ length: 7 }, (_, i) => {
            const day = new Date(weekStart);
            day.setDate(day.getDate() + i);
            const dateStr = format(day, "yyyy-MM-dd");
            const daily = dailies.find((d) => d.date === dateStr);
            const isToday = dateStr === format(now, "yyyy-MM-dd");
            return (
              <div key={i} className={`border rounded-lg p-3 text-center ${isToday ? "border-[var(--accent)] bg-blue-50" : "border-[var(--border)]"}`}>
                <p className="text-xs font-medium">{format(day, "EEE")}</p>
                <p className="text-xs text-[var(--muted-foreground)]">{format(day, "MMM d")}</p>
                {daily && <p className="text-xs mt-1 text-[var(--accent)]">●</p>}
              </div>
            );
          })}
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Decisions */}
        <section>
          <h2 className="text-sm font-medium text-[var(--muted-foreground)] uppercase tracking-wide mb-3">
            Decisions this week ({decisions.length})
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

        {/* Tasks */}
        <section>
          <h2 className="text-sm font-medium text-[var(--muted-foreground)] uppercase tracking-wide mb-3">
            Tasks completed ({completedThisWeek.length})
          </h2>
          <div className="space-y-2">
            {completedThisWeek.length === 0 && <p className="text-sm text-[var(--muted-foreground)]">None yet</p>}
            {completedThisWeek.slice(0, 10).map((t) => (
              <div key={t.slug} className="flex items-center gap-2 py-1">
                <span className="text-green-500">✓</span>
                <span className="text-sm">{t.title || t.slug}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
