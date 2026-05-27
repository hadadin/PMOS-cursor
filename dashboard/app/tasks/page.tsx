import { getTasks } from "@/lib/vault";
import { EntityTable } from "@/components/EntityTable";

const COLUMNS = ["backlog", "next", "in-progress", "blocked", "done"];

export default function TasksPage() {
  const tasks = getTasks();

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <h1 className="text-3xl font-bold">Tasks</h1>

      <EntityTable
        rows={tasks}
        emptyMessage="No tasks yet."
        columns={[
          { header: "Name", cell: (t) => <span className="font-medium">{t.title || t.slug}</span> },
          { header: "Assignee", cell: (t) => t.assignee || "—" },
          { header: "Project", cell: (t) => t.project || "—" },
          { header: "FLC step", cell: (t) => t.flcStep?.replace("flc-", "") || "—" },
          { header: "Due", cell: (t) => t.due || "—" },
          { header: "Status", cell: (t) => t.status },
          { header: "Source", cell: (t) => t.source || "—" },
          { header: "Updated", cell: (t) => t.updated || "—" },
        ]}
      />

      <h2 className="text-lg font-semibold">By status</h2>
      <div className="grid grid-cols-5 gap-4">
        {COLUMNS.map((col) => {
          const colTasks = tasks.filter((t) => t.status === col);
          return (
            <div key={col} className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-medium capitalize">{col.replace("-", " ")}</h3>
                <span className="text-xs text-[var(--muted-foreground)]">{colTasks.length}</span>
              </div>
              <div className="space-y-2">
                {colTasks.map((t) => (
                  <div key={t.slug} className="border border-[var(--border)] rounded-lg p-3 bg-white">
                    <p className="text-sm font-medium">{t.title || t.slug}</p>
                    {t.project && (
                      <p className="text-xs text-[var(--muted-foreground)] mt-1">{t.project}</p>
                    )}
                    {t.due && (
                      <p className="text-xs text-[var(--muted-foreground)] mt-1">Due: {t.due}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
