import { getKPIs } from "@/lib/vault";
import { EntityTable, LinkPills } from "@/components/EntityTable";

export default function KPIsPage() {
  const kpis = getKPIs();

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <h1 className="text-3xl font-bold">KPIs</h1>

      <EntityTable
        rows={kpis}
        emptyMessage="No KPIs yet."
        columns={[
          { header: "Name", cell: (k) => <span className="font-medium">{k.name}</span> },
          { header: "Current", cell: (k) => (k.current ?? "—").toString() },
          { header: "Goal", cell: (k) => (k.goal ?? "—").toString() },
          { header: "Domain", cell: (k) => k.domain || "—" },
          { header: "Subdomain", cell: (k) => k.subdomain || "—" },
          { header: "Projects", cell: (k) => <LinkPills items={k.projects} /> },
          { header: "Updated", cell: (k) => k.updated || "—" },
        ]}
      />
    </div>
  );
}
