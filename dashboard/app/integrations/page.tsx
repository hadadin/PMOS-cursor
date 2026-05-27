import { Plug, Calendar, MessageSquare, BookOpen, ClipboardList } from "lucide-react";

const integrations = [
  { name: "Jira", icon: ClipboardList, status: "not configured", description: "Tasks and epics mirror", cadence: "Every 5 min" },
  { name: "Confluence", icon: BookOpen, status: "not configured", description: "Knowledge base mirror", cadence: "Daily" },
  { name: "Slack", icon: MessageSquare, status: "not configured", description: "Channel transcripts", cadence: "Hourly" },
  { name: "Google Calendar", icon: Calendar, status: "not configured", description: "Meeting sync", cadence: "Every 15 min" },
];

export default function IntegrationsPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <h1 className="text-3xl font-bold">Integrations</h1>
      <p className="text-[var(--muted-foreground)]">
        MCP-driven connectors that feed the vault. Configure via <code className="text-xs bg-[var(--muted)] px-1 py-0.5 rounded">connectors/config.yaml</code>.
      </p>

      <div className="space-y-4">
        {integrations.map((i) => (
          <div key={i.name} className="border border-[var(--border)] rounded-lg p-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-[var(--muted)] flex items-center justify-center">
                <i.icon size={20} className="text-[var(--muted-foreground)]" />
              </div>
              <div>
                <h3 className="font-medium">{i.name}</h3>
                <p className="text-sm text-[var(--muted-foreground)]">{i.description}</p>
              </div>
            </div>
            <div className="text-right">
              <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-600">{i.status}</span>
              <p className="text-xs text-[var(--muted-foreground)] mt-1">{i.cadence}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
