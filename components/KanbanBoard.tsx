"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Plus } from "lucide-react";
import { KanbanColumn } from "@/components/KanbanColumn";
import { useKanbanTasks } from "@/hooks/useKanbanTasks";
import { COLUMNS } from "@/lib/kanban";
import type { TaskStatus } from "@/types/kanban";

export function KanbanBoard() {
  const {
    tasks,
    isLoaded,
    addTask,
    updateTaskTitle,
    changeTaskStatus,
    deleteTask,
  } = useKanbanTasks();

  const [newTitle, setNewTitle] = useState("");
  const [formError, setFormError] = useState<string | null>(null);

  const [draggedTaskId, setDraggedTaskId] = useState<string | null>(null);
  const [dragOverColumn, setDragOverColumn] = useState<TaskStatus | null>(null);

  const inputRef = useRef<HTMLInputElement>(null);

  function handleAddTask(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = newTitle.trim();
    if (!trimmed) {
      setFormError("Tuliskan judul tugas terlebih dahulu.");
      inputRef.current?.focus();
      return;
    }

    addTask(trimmed);
    setNewTitle("");
    setFormError(null);
    inputRef.current?.focus();
  }

  // HTML5 Drag & Drop handlers
  function handleDragStartTask(
    e: React.DragEvent<HTMLElement>,
    taskId: string
  ) {
    setDraggedTaskId(taskId);
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", taskId);
  }

  function handleDragEndTask() {
    setDraggedTaskId(null);
    setDragOverColumn(null);
  }

  function handleDragOverColumn(
    e: React.DragEvent<HTMLElement>,
    status: TaskStatus
  ) {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    if (dragOverColumn !== status) {
      setDragOverColumn(status);
    }
  }

  function handleDragLeaveColumn(e: React.DragEvent<HTMLElement>) {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
      setDragOverColumn(null);
    }
  }

  function handleDropOnColumn(
    e: React.DragEvent<HTMLElement>,
    targetStatus: TaskStatus
  ) {
    e.preventDefault();
    const droppedId = e.dataTransfer.getData("text/plain") || draggedTaskId;
    if (droppedId) {
      changeTaskStatus(droppedId, targetStatus);
    }
    setDraggedTaskId(null);
    setDragOverColumn(null);
  }

  const totalCount = tasks.length;
  const doneCount = tasks.filter((t) => t.status === "done").length;
  const progressPercent =
    totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 py-6 sm:px-6 lg:px-8">
      {/* Top Header */}
      <header className="mb-6 flex flex-col gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3.5">
          <Image
            src="/organizeit-logo.jpg"
            alt="Logo OrganizeIt"
            width={56}
            height={56}
            priority
            className="h-12 w-12 shrink-0 rounded-xl border border-slate-200 bg-white object-contain p-0.5 sm:h-14 sm:w-14"
          />
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                OrganizeIt
              </h1>
              <span className="rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-blue-700">
                Mini Kanban
              </span>
            </div>
            <p className="text-sm text-slate-500">
              Papan tugas sederhana agar tim tetap sinkron tanpa tenggelam di chat
            </p>
          </div>
        </div>

        {/* Summary */}
        <div className="flex items-center sm:justify-end">
          <div className="min-w-[180px] flex-1 sm:flex-initial">
            <div className="mb-1 flex items-center justify-between text-xs font-medium text-slate-600">
              <span>Progres Selesai</span>
              <span className="tabular-nums text-slate-800">
                {isLoaded ? `${doneCount}/${totalCount}` : "–"}
              </span>
            </div>
            <div
              className="h-2 w-full overflow-hidden rounded-full bg-slate-200"
              role="progressbar"
              aria-valuenow={progressPercent}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Persentase tugas selesai"
            >
              <div
                className="h-full rounded-full bg-emerald-600 transition-all duration-200"
                style={{ width: `${isLoaded ? progressPercent : 0}%` }}
              />
            </div>
          </div>
        </div>
      </header>

      {/* Quick Create Task Form (Judul Tugas only) */}
      <section aria-label="Tambah tugas baru" className="mb-6">
        <form
          onSubmit={handleAddTask}
          className="rounded-2xl border border-slate-200 bg-white p-3 sm:p-4"
        >
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <div className="flex-1">
              <label htmlFor="new-task-title" className="sr-only">
                Judul Tugas
              </label>
              <input
                id="new-task-title"
                ref={inputRef}
                type="text"
                value={newTitle}
                maxLength={140}
                onChange={(e) => {
                  setNewTitle(e.target.value);
                  if (formError) setFormError(null);
                }}
                placeholder="Tulis judul tugas baru... (contoh: Perbaiki tampilan halaman login)"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 transition-colors focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
            </div>
            <button
              type="submit"
              className="inline-flex min-h-[42px] shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              Tambah Tugas
            </button>
          </div>
          {formError && (
            <p className="mt-2 text-xs font-medium text-rose-600" role="alert">
              {formError}
            </p>
          )}
        </form>
      </section>

      {/* 3 Permanent Kanban Columns */}
      <main
        aria-label="Papan Kanban"
        className="grid flex-1 grid-cols-1 gap-4 md:grid-cols-3 lg:gap-5 items-start"
      >
        {COLUMNS.map((column) => (
          <KanbanColumn
            key={column.id}
            column={column}
            tasks={tasks.filter((task) => task.status === column.id)}
            isLoaded={isLoaded}
            isDragOver={dragOverColumn === column.id}
            draggedTaskId={draggedTaskId}
            onDragOver={handleDragOverColumn}
            onDragLeave={handleDragLeaveColumn}
            onDrop={handleDropOnColumn}
            onDragStartTask={handleDragStartTask}
            onDragEndTask={handleDragEndTask}
            onUpdateTitle={updateTaskTitle}
            onChangeStatus={changeTaskStatus}
            onDeleteTask={deleteTask}
          />
        ))}
      </main>

      {/* Subtle Footer */}
      <footer className="mt-8 border-t border-slate-200/80 pt-4 text-center text-xs text-slate-400">
        OrganizeIt &middot; Data tersimpan otomatis di browser Anda
      </footer>
    </div>
  );
}
