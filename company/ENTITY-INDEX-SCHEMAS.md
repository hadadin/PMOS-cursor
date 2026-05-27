# Entity index schemas

Each folder’s `_index.md` is a **Dataview TABLE**. Rows are entity pages (`file.link`); columns match frontmatter. Maintain **bidirectional wikilinks** when linking entities (see `.cursor/rules/05-link-hygiene.md`).

| Entity | Index columns | Page file prefix |
|--------|---------------|------------------|
| **Stakeholders** | Name, domain, subdomain, projects, details | `person-` |
| **Projects** | Name, status, phase, domain, subdomain, owner, kpis, stakeholders, flc.dev_start, flc.production, deadline, updated | `proj-<slug>/index.md` |
| **Tasks** | Name, assignee, project, flc_step, due, status, source | `task-` |
| **Meetings** | Name, topic, project, participants, action-items | `mtg-` |
| **KPIs** | Name, current, goal, domain, subdomain, projects | `kpi-` |
| **Domains** | Name, owner, subdomains, stakeholders, projects, kpis | `domain-` |
| **Decisions** | Name, project, date, status, stakeholders | `dec-` |

**Relationship model:** Stakeholders belong to a **domain** and **subdomain**; they collaborate on **projects**. Projects sit in a domain/subdomain and link **kpis**, **stakeholders**, **meetings**, and **tasks**. Domains list their **subdomains** and **stakeholders** in frontmatter.

**Papaya PM domains** (owned by [[person-noam-hadadi]]): CX (support, vip), Marketing, Legal, Push notifications, User management (registration, log-in).
