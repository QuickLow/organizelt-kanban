export type TaskStatus = "todo" | "doing" | "done";

export interface Task {
  id: string;
  title: string;
  status: TaskStatus;
  createdAt: number;
}

export interface ColumnDefinition {
  id: TaskStatus;
  title: string;
  description: string;
  accentDotClass: string;
  badgeClass: string;
  dropRingClass: string;
}
