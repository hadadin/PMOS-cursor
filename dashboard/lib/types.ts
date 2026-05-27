export interface Project {
  slug: string;
  title: string;
  status: string;
  phase: string;
  kpis: string[];
  stakeholders: string[];
  meetings: string[];
  tasks: string[];
  domain: string;
  subdomain: string;
  deadline: string | null;
  flcDevStart: string | null;
  flcProduction: string | null;
  flcCurrentStep: string;
  created: string;
  updated: string;
  content: string;
}

export interface Task {
  slug: string;
  title: string;
  assignee: string;
  project: string;
  flcStep: string;
  due: string | null;
  status: string;
  source: string;
  created: string;
  updated: string;
  content: string;
}

export interface Meeting {
  slug: string;
  topic: string;
  project: string;
  participants: string[];
  date: string;
  actionItems: string[];
  created: string;
  updated: string;
  content: string;
}

export interface KPI {
  slug: string;
  name: string;
  current: number | null;
  goal: number | null;
  domain: string;
  subdomain: string;
  projects: string[];
  trend: Array<{ date: string; value: number }>;
  created: string;
  updated: string;
  content: string;
}

export interface Stakeholder {
  slug: string;
  name: string;
  domain: string;
  subdomain: string;
  projects: string[];
  details: string;
  created: string;
  updated: string;
  content: string;
}

export interface Domain {
  slug: string;
  name: string;
  owner: string;
  subdomains: string[];
  stakeholders: string[];
  projects: string[];
  kpis: string[];
  created: string;
  updated: string;
  content: string;
}

export interface Decision {
  slug: string;
  title: string;
  project: string;
  date: string;
  alternatives: string[];
  stakeholders: string[];
  status: string;
  created: string;
  updated: string;
  content: string;
}

export interface DailyNote {
  slug: string;
  date: string;
  week: string;
  content: string;
  updated: string;
}

export interface WeeklyNote {
  slug: string;
  week: string;
  month: string;
  content: string;
  updated: string;
}

export interface MonthlyNote {
  slug: string;
  month: string;
  quarter: string;
  content: string;
  updated: string;
}
