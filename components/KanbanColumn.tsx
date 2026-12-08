"use client";

import { Inbox } from "lucide-react";
import { TaskCard } from "@/components/TaskCard";
import type { ColumnDefinition, Task, TaskStatus } from "@/types/kanban";

interface KanbanColumnProps {
  column: ColumnDefinition;
  tasks: Task[];
  isLoaded: boolean;
  isDragOver: boolean;
  draggedTaskId: string | null;
  onDragOver: (e: React.DragEvent<HTMLElement>, status: TaskStatus) => void;
  onDragLeave: (e: React.DragEvent<HTMLElement>) => void;
  onDrop: (e: React.DragEvent<HTMLElement>, status: TaskStatus) => void;
  onDragStartTask: (e: React.DragEvent<HTMLElement>, taskId: string) => void;
  onDragEndTask: () => void;
  onUpdateTitle: (id: string, newTitle: string) => void;
  onChangeStatus: (id: string, newStatus: TaskStatus) => void;
  onDeleteTask: (id: string) => void;
}

export function KanbanColumn({
  column,
  tasks,
  isLoaded,
  isDragOver,
  draggedTaskId,
  onDragOver,
  onDragLeave,
  onDrop,
  onDragStartTask,
  onDragEndTask,
  onUpdateTitle,
  onChangeStatus,
  onDeleteTask,
}: KanbanColumnProps) {
  const headingId = `column-heading-${column.id}`;

  return (
    <section
      aria-labelledby={headingId}
      onDragOver={(e) => onDragOver(e, column.id)}
      onDragLeave={onDragLeave}
      onDrop={(e) => onDrop(e, column.id)}
      className={[
        "flex min-h-[340px] flex-col rounded-2xl border p-3.5 transition-colors duration-150 sm:p-4",
        isDragOver
          ? `${column.dropRingClass} border-dashed`
          : "border-slate-200/90 bg-slate-100/70",
      ].join(" ")}
    >
      {/* Column Header */}
      <header className="mb-3.5 flex items-center justify-between gap-2 px-0.5">
        <div className="flex items-center gap-2.5">
          <span
            className={`h-2.5 w-2.5 shrink-0 rounded-full ${column.accentDotClass}`}
            aria-hidden="true"
          />
          <div>
            <h2
              id={headingId}
              className="text-sm font-semibold tracking-tight text-slate-800"
            >
              {column.title}
            </h2>
            <p className="text-xs text-slate-500">{column.description}</p>
          </div>
        </div>
        <span
          className={`inline-flex min-w-[28px] items-center justify-center rounded-full border px-2 py-0.5 text-xs font-semibold tabular-nums ${column.badgeClass}`}
          aria-label={`${tasks.length} tugas di ${column.title}`}
        >
          {isLoaded ? tasks.length : "–"}
        </span>
      </header>

      {/* Cards Stack */}
      <div className="flex flex-1 flex-col gap-2.5">
        {!isLoaded ? (
          <div className="space-y-2.5" aria-hidden="true">
            <div className="h-20 animate-pulse rounded-xl border border-slate-200 bg-white/80" />
            <div className="h-20 animate-pulse rounded-xl border border-slate-200 bg-white/60" />
          </div>
        ) : tasks.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-white/50 px-4 py-10 text-center">
            <Inbox
              className="mb-2 h-6 w-6 text-slate-300"
              aria-hidden="true"
            />
            <p className="text-xs font-medium text-slate-500">
              Belum ada tugas di kolom ini
            </p>
            <p className="mt-0.5 text-[11px] text-slate-400">
              Seret kartu ke sini atau ubah status dari kartu
            </p>
          </div>
        ) : (
          tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              isDragging={draggedTaskId === task.id}
              onUpdateTitle={onUpdateTitle}
              onChangeStatus={onChangeStatus}
              onDelete={onDeleteTask}
              onDragStart={onDragStartTask}
              onDragEnd={onDragEndTask}
            />
          ))
        )}
      </div>
    </section>
  );
}
