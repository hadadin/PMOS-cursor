import type { ReactNode } from "react";

export interface ColumnDef<T> {
  header: string;
  cell: (row: T) => ReactNode;
  className?: string;
}

interface EntityTableProps<T> {
  rows: T[];
  columns: ColumnDef<T>[];
  emptyMessage?: string;
}

export function EntityTable<T>({
  rows,
  columns,
  emptyMessage = "No records yet.",
}: EntityTableProps<T>) {
  if (rows.length === 0) {
    return (
      <p className="text-[var(--muted-foreground)]">{emptyMessage}</p>
    );
  }

  return (
    <div className="border border-[var(--border)] rounded-lg overflow-x-auto">
      <table className="w-full text-sm">
        <thead className="bg-[var(--muted)]">
          <tr>
            {columns.map((col) => (
              <th
                key={col.header}
                className={`text-left p-3 font-medium whitespace-nowrap ${col.className ?? ""}`}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr
              key={i}
              className="border-t border-[var(--border)] hover:bg-[var(--muted)] align-top"
            >
              {columns.map((col) => (
                <td key={col.header} className={`p-3 ${col.className ?? ""}`}>
                  {col.cell(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function LinkPills({ items }: { items: string[] }) {
  if (!items.length) return <span className="text-[var(--muted-foreground)]">—</span>;
  return (
    <div className="flex gap-1 flex-wrap">
      {items.map((item) => (
        <span
          key={item}
          className="text-xs bg-[var(--muted)] px-2 py-0.5 rounded whitespace-nowrap"
        >
          {item}
        </span>
      ))}
    </div>
  );
}
