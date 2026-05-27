import { getMeetings } from "@/lib/vault";
import { EntityTable, LinkPills } from "@/components/EntityTable";

export default function MeetingsPage() {
  const meetings = getMeetings();

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <h1 className="text-3xl font-bold">Meetings</h1>

      <EntityTable
        rows={meetings}
        emptyMessage="No meetings recorded yet. Drop a transcript into raw/inbox/ to get started."
        columns={[
          {
            header: "Name",
            cell: (m) => (
              <span className="font-medium">{m.topic || m.slug}</span>
            ),
          },
          { header: "Topic", cell: (m) => m.topic || "—" },
          { header: "Project", cell: (m) => m.project || "—" },
          { header: "Participants", cell: (m) => <LinkPills items={m.participants} /> },
          { header: "Action items", cell: (m) => <LinkPills items={m.actionItems} /> },
          { header: "Date", cell: (m) => m.date || "—" },
          { header: "Updated", cell: (m) => m.updated || "—" },
        ]}
      />
    </div>
  );
}
