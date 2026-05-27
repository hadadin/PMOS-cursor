import { getProjects } from "@/lib/vault";
import { EntityTable, LinkPills } from "@/components/EntityTable";

export default function ProjectsPage() {
  const projects = getProjects();

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <h1 className="text-3xl font-bold">Projects</h1>

      <EntityTable
        rows={projects}
        emptyMessage="No projects yet."
        columns={[
          { header: "Name", cell: (p) => <span className="font-medium">{p.title}</span> },
          {
            header: "Status",
            cell: (p) => (
              <span
                className={`text-xs px-2 py-0.5 rounded-full whitespace-nowrap ${
                  p.status === "at-risk"
                    ? "bg-red-100 text-red-700"
                    : p.status === "blocked"
                      ? "bg-yellow-100 text-yellow-700"
                      : p.status === "in-progress"
                        ? "bg-blue-100 text-blue-700"
                        : p.status === "done"
                          ? "bg-green-100 text-green-700"
                          : "bg-gray-100 text-gray-700"
                }`}
              >
                {p.status}
              </span>
            ),
          },
          { header: "Phase", cell: (p) => p.phase || "—" },
          { header: "Dev start", cell: (p) => p.flcDevStart || "—" },
          { header: "FLC step", cell: (p) => p.flcCurrentStep?.replace("flc-", "") || "—" },
          { header: "Domain", cell: (p) => p.domain || "—" },
          { header: "Subdomain", cell: (p) => p.subdomain || "—" },
          { header: "KPIs", cell: (p) => <LinkPills items={p.kpis} /> },
          { header: "Stakeholders", cell: (p) => <LinkPills items={p.stakeholders} /> },
          { header: "Meetings", cell: (p) => <LinkPills items={p.meetings} /> },
          { header: "Tasks", cell: (p) => <LinkPills items={p.tasks} /> },
          { header: "Updated", cell: (p) => p.updated || "—" },
        ]}
      />
    </div>
  );
}
