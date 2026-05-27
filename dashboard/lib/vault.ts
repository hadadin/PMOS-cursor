import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type {
  Project,
  Task,
  Meeting,
  KPI,
  Stakeholder,
  Decision,
  Domain,
  DailyNote,
  WeeklyNote,
  MonthlyNote,
} from "./types";

const VAULT_ROOT =
  process.env.VAULT_ROOT || path.resolve(process.cwd(), "..");

function readDir(relative: string): string[] {
  const dir = path.join(VAULT_ROOT, relative);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md") && !f.startsWith("_"))
    .map((f) => path.join(dir, f));
}

function readProjectFiles(): string[] {
  const dir = path.join(VAULT_ROOT, "company/projects");
  if (!fs.existsSync(dir)) return [];
  const files: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith("_") || entry.name.startsWith("papaya")) continue;
    const full = path.join(dir, entry.name);
    if (entry.isFile() && entry.name.endsWith(".md")) {
      files.push(full);
    } else if (entry.isDirectory() && entry.name.startsWith("proj-")) {
      const index = path.join(full, "index.md");
      if (fs.existsSync(index)) files.push(index);
    }
  }
  return files;
}

function parseFile(filePath: string) {
  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);
  const slug = path.basename(filePath, ".md");
  return { slug, data, content };
}

function resolveLinks(value: unknown): string[] {
  if (!value) return [];
  if (Array.isArray(value)) {
    return value.map((v) =>
      String(v).replace(/\[\[/g, "").replace(/\]\]/g, "")
    );
  }
  return [String(value).replace(/\[\[/g, "").replace(/\]\]/g, "")];
}

/** gray-matter parses YYYY-MM-DD as Date objects — normalize for React */
function str(value: unknown): string {
  if (value == null || value === "") return "";
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  return String(value);
}

export function getProjects(): Project[] {
  return readProjectFiles().map((f) => {
    const { slug, data, content } = parseFile(f);
    const folderSlug = path.basename(path.dirname(f));
    const projectSlug =
      folderSlug.startsWith("proj-") ? folderSlug : slug;
    const flc = (data.flc || {}) as Record<string, unknown>;
    return {
      slug: projectSlug,
      title: content.match(/^# (.+)$/m)?.[1] || projectSlug,
      status: data.status || "backlog",
      phase: data.phase || "",
      kpis: resolveLinks(data.kpis),
      stakeholders: resolveLinks(data.stakeholders),
      meetings: resolveLinks(data.meetings),
      tasks: resolveLinks(data.tasks),
      domain: String(data.domain || "").replace(/\[\[|\]\]/g, ""),
      subdomain: String(data.subdomain || ""),
      deadline: data.deadline ? str(data.deadline) : null,
      flcDevStart: flc.dev_start ? str(flc.dev_start) : null,
      flcProduction: flc.production ? str(flc.production) : null,
      flcCurrentStep: String(flc.current_step || ""),
      created: str(data.created),
      updated: str(data.updated),
      content,
    };
  });
}

export function getTasks(): Task[] {
  return readDir("company/tasks").map((f) => {
    const { slug, data, content } = parseFile(f);
    return {
      slug,
      title: data.title || content.match(/^# (.+)$/m)?.[1] || slug,
      assignee: String(data.assignee || "").replace(/\[\[|\]\]/g, ""),
      project: String(data.project || "").replace(/\[\[|\]\]/g, ""),
      flcStep: String(data.flc_step || ""),
      due: data.due ? str(data.due) : null,
      status: data.status || "backlog",
      source: String(data.source || ""),
      created: str(data.created),
      updated: str(data.updated),
      content,
    };
  });
}

export function getMeetings(): Meeting[] {
  return readDir("company/meetings").map((f) => {
    const { slug, data, content } = parseFile(f);
    return {
      slug,
      topic: data.topic || content.match(/^# (.+)$/m)?.[1] || slug,
      project: String(data.project || "").replace(/\[\[|\]\]/g, ""),
      participants: resolveLinks(data.participants),
      date: str(data.date),
      actionItems: resolveLinks(data["action-items"]),
      created: str(data.created),
      updated: str(data.updated),
      content,
    };
  });
}

export function getKPIs(): KPI[] {
  return readDir("company/kpis").map((f) => {
    const { slug, data, content } = parseFile(f);
    return {
      slug,
      name: data.name || content.match(/^# (.+)$/m)?.[1] || slug,
      current: data.current ?? null,
      goal: data.goal ?? null,
      domain: String(data.domain || "").replace(/\[\[|\]\]/g, ""),
      subdomain: data.subdomain || "",
      projects: resolveLinks(data.projects),
      trend: Array.isArray(data.trend) ? data.trend : [],
      created: str(data.created),
      updated: str(data.updated),
      content,
    };
  });
}

export function getStakeholders(): Stakeholder[] {
  return readDir("company/stakeholders").map((f) => {
    const { slug, data, content } = parseFile(f);
    return {
      slug,
      name: data.name || content.match(/^# (.+)$/m)?.[1] || slug,
      domain: String(data.domain || "").replace(/\[\[|\]\]/g, ""),
      subdomain: String(data.subdomain || ""),
      projects: resolveLinks(data.projects),
      details: String(data.details || ""),
      created: str(data.created),
      updated: str(data.updated),
      content,
    };
  });
}

export function getDomains(): Domain[] {
  return readDir("company/domains").map((f) => {
    const { slug, data, content } = parseFile(f);
    const subdomains = Array.isArray(data.subdomains)
      ? data.subdomains.map((s: unknown) => String(s))
      : [];
    return {
      slug,
      name: data.name || content.match(/^# (.+)$/m)?.[1] || slug,
      owner: String(data.owner || "").replace(/\[\[|\]\]/g, ""),
      subdomains,
      stakeholders: resolveLinks(data.stakeholders),
      projects: resolveLinks(data.projects),
      kpis: resolveLinks(data.kpis),
      created: str(data.created),
      updated: str(data.updated),
      content,
    };
  });
}

export function getDecisions(): Decision[] {
  return readDir("company/decisions").map((f) => {
    const { slug, data, content } = parseFile(f);
    return {
      slug,
      title: content.match(/^# (.+)$/m)?.[1] || slug,
      project: String(data.project || "").replace(/\[\[|\]\]/g, ""),
      date: str(data.date),
      alternatives: resolveLinks(data.alternatives),
      stakeholders: resolveLinks(data.stakeholders),
      status: data.status || "active",
      created: str(data.created),
      updated: str(data.updated),
      content,
    };
  });
}

export function getDailyNotes(): DailyNote[] {
  return readDir("journal/day")
    .map((f) => {
      const { slug, data, content } = parseFile(f);
      return {
        slug,
        date: str(data.date) || slug,
        week: str(data.week),
        content,
        updated: str(data.updated),
      };
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getWeeklyNotes(): WeeklyNote[] {
  return readDir("journal/week")
    .map((f) => {
      const { slug, data, content } = parseFile(f);
      return {
        slug,
        week: str(data.week) || slug,
        month: str(data.month),
        content,
        updated: str(data.updated),
      };
    })
    .sort((a, b) => b.week.localeCompare(a.week));
}

export function getMonthlyNotes(): MonthlyNote[] {
  return readDir("journal/month")
    .map((f) => {
      const { slug, data, content } = parseFile(f);
      return {
        slug,
        month: str(data.month) || slug,
        quarter: str(data.quarter),
        content,
        updated: str(data.updated),
      };
    })
    .sort((a, b) => b.month.localeCompare(a.month));
}
