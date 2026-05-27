import { getStakeholders } from "@/lib/vault";
import { EntityTable, LinkPills } from "@/components/EntityTable";

export default function StakeholdersPage() {
  const stakeholders = getStakeholders();

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <h1 className="text-3xl font-bold">Stakeholders</h1>
      <p className="text-sm text-[var(--muted-foreground)]">
        Each person belongs to a domain and subdomain and connects to the projects you work on together.
      </p>

      <EntityTable
        rows={stakeholders}
        emptyMessage="No stakeholders yet."
        columns={[
          {
            header: "Name",
            cell: (s) => <span className="font-medium">{s.name}</span>,
          },
          { header: "Domain", cell: (s) => s.domain || "—" },
          { header: "Subdomain", cell: (s) => s.subdomain || "—" },
          {
            header: "Projects",
            cell: (s) => <LinkPills items={s.projects} />,
          },
          {
            header: "Details",
            cell: (s) => (
              <span className="text-[var(--muted-foreground)] max-w-md inline-block">
                {s.details || "—"}
              </span>
            ),
          },
        ]}
      />
    </div>
  );
}
