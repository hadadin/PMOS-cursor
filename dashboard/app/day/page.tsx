import { getDailyNotes, getMeetings, getTasks, getDecisions } from "@/lib/vault";
import { format } from "date-fns";
import Link from "next/link";

export default function DayPage() {
  const today = format(new Date(), "yyyy-MM-dd");
  const dailies = getDailyNotes();
  const todayNote = dailies.find((d) => d.date === today);
  const meetings = getMeetings().filter((m) => m.date === today);
  const decisions = getDecisions().filter((d) => d.date === today);

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">
            {format(new Date(), "EEEE, MMMM d")}
          </h1>
          <p className="text-[var(--muted-foreground)]">{today}</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex gap-1 text-sm border border-[var(--border)] rounded-lg overflow-hidden">
            <Link href="/day" className="px-3 py-1.5 bg-[var(--accent)] text-white">Day</Link>
            <Link href="/week" className="px-3 py-1.5 hover:bg-[var(--muted)]">Week</Link>
            <Link href="/month" className="px-3 py-1.5 hover:bg-[var(--muted)]">Month</Link>
          </div>
        </div>
      </div>

      {/* EOD Summary */}
      {todayNote && (
        <section className="border border-[var(--border)] rounded-lg p-5">
          <h2 className="font-medium mb-2">Daily Note</h2>
          <div className="text-sm text-[var(--muted-foreground)] whitespace-pre-wrap">
            {todayNote.content.slice(0, 500)}
          </div>
        </section>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Meetings */}
        <section>
          <h2 className="text-sm font-medium text-[var(--muted-foreground)] uppercase tracking-wide mb-3">Meetings ({meetings.length})</h2>
          <div className="space-y-2">
            {meetings.length === 0 && <p className="text-sm text-[var(--muted-foreground)]">No meetings today</p>}
            {meetings.map((m) => (
              <div key={m.slug} className="border border-[var(--border)] rounded-lg p-3">
                <p className="font-medium text-sm">{m.topic || m.slug}</p>
                {m.participants.length > 0 && (
                  <p className="text-xs text-[var(--muted-foreground)] mt-1">
                    with {m.participants.join(", ")}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Decisions */}
        <section>
          <h2 className="text-sm font-medium text-[var(--muted-foreground)] uppercase tracking-wide mb-3">Decisions ({decisions.length})</h2>
          <div className="space-y-2">
            {decisions.length === 0 && <p className="text-sm text-[var(--muted-foreground)]">No decisions today</p>}
            {decisions.map((d) => (
              <div key={d.slug} className="border border-[var(--border)] rounded-lg p-3">
                <p className="font-medium text-sm">{d.title}</p>
                <p className="text-xs text-[var(--muted-foreground)] mt-1">{d.project}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Last 7 days strip */}
      <section>
        <h2 className="text-sm font-medium text-[var(--muted-foreground)] uppercase tracking-wide mb-3">Recent Days</h2>
        <div className="grid grid-cols-7 gap-2">
          {dailies.slice(0, 7).map((d) => (
            <div key={d.slug} className={`border rounded-md p-2 text-center ${d.date === today ? "border-[var(--accent)] bg-blue-50" : "border-[var(--border)]"}`}>
              <p className="text-xs font-mono">{d.date.slice(5)}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
