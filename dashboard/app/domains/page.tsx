import { getDomains } from "@/lib/vault";
import { EntityTable, LinkPills } from "@/components/EntityTable";

export default function DomainsPage() {
  const domains = getDomains();

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <h1 className="text-3xl font-bold">Domains</h1>
      <p className="text-sm text-[var(--muted-foreground)]">
        Domains group subdomains, stakeholders, projects, and KPIs.
      </p>

      <EntityTable
        rows={domains}
        emptyMessage="No domains yet."
        columns={[
          { header: "Name", cell: (d) => <span className="font-medium">{d.name}</span> },
          { header: "Owner", cell: (d) => d.owner || "—" },
          {
            header: "Subdomains",
            cell: (d) => <LinkPills items={d.subdomains} />,
          },
          { header: "Stakeholders", cell: (d) => <LinkPills items={d.stakeholders} /> },
          { header: "Projects", cell: (d) => <LinkPills items={d.projects} /> },
          { header: "KPIs", cell: (d) => <LinkPills items={d.kpis} /> },
          { header: "Updated", cell: (d) => d.updated || "—" },
        ]}
      />
    </div>
  );
}
