import type { ColumnDefinition, Task, TaskStatus } from "@/types/kanban";

export const STORAGE_KEY = "organizeit_kanban_tasks_v1";

export const COLUMNS: ColumnDefinition[] = [
  {
    id: "todo",
    title: "Akan Dikerjakan",
    description: "Tugas yang siap diambil tim",
    accentDotClass: "bg-slate-500",
    badgeClass: "bg-slate-100 text-slate-700 border-slate-200",
    dropRingClass: "border-slate-400 bg-slate-100/70",
  },
  {
    id: "doing",
    title: "Sedang Dikerjakan",
    description: "Tugas yang sedang dalam proses",
    accentDotClass: "bg-blue-600",
    badgeClass: "bg-blue-50 text-blue-700 border-blue-200",
    dropRingClass: "border-blue-400 bg-blue-50/70",
  },
  {
    id: "done",
    title: "Selesai",
    description: "Tugas yang sudah tuntas",
    accentDotClass: "bg-emerald-600",
    badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200",
    dropRingClass: "border-emerald-400 bg-emerald-50/70",
  },
];

export const INITIAL_TASKS: Task[] = [
  {
    id: "task-1",
    title: "Kumpulkan daftar tugas mingguan dari chat tim",
    status: "todo",
    createdAt: 1700000001000,
  },
  {
    id: "task-2",
    title: "Review tampilan landing page sebelum rilis",
    status: "todo",
    createdAt: 1700000002000,
  },
  {
    id: "task-3",
    title: "Rapikan komponen kartu tugas agar mudah dibaca",
    status: "doing",
    createdAt: 1700000003000,
  },
  {
    id: "task-4",
    title: "Inisialisasi proyek Next.js dan deploy ke Vercel",
    status: "done",
    createdAt: 1700000004000,
  },
];

const VALID_STATUSES: ReadonlySet<string> = new Set<TaskStatus>([
  "todo",
  "doing",
  "done",
]);

export function isValidTaskStatus(value: unknown): value is TaskStatus {
  return typeof value === "string" && VALID_STATUSES.has(value);
}

export function createTask(title: string, status: TaskStatus = "todo"): Task {
  const id =
    typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
      ? crypto.randomUUID()
      : `task-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

  return {
    id,
    title: title.trim(),
    status,
    createdAt: Date.now(),
  };
}

export function parseStoredTasks(raw: string | null): Task[] | null {
  if (raw === null) return null;

  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return null;

    return parsed.filter(
      (item): item is Task =>
        typeof item === "object" &&
        item !== null &&
        typeof (item as Task).id === "string" &&
        typeof (item as Task).title === "string" &&
        (item as Task).title.trim().length > 0 &&
        isValidTaskStatus((item as Task).status) &&
        typeof (item as Task).createdAt === "number"
    );
  } catch {
    return null;
  }
}
