"use client";

import { useEffect, useRef, useState } from "react";
import {
  Check,
  CheckCircle2,
  ChevronDown,
  GripVertical,
  Pencil,
  Trash2,
  X,
} from "lucide-react";
import { COLUMNS, isValidTaskStatus } from "@/lib/kanban";
import type { Task, TaskStatus } from "@/types/kanban";

interface TaskCardProps {
  task: Task;
  isDragging: boolean;
  onUpdateTitle: (id: string, newTitle: string) => void;
  onChangeStatus: (id: string, newStatus: TaskStatus) => void;
  onDelete: (id: string) => void;
  onDragStart: (e: React.DragEvent<HTMLElement>, taskId: string) => void;
  onDragEnd: () => void;
}

export function TaskCard({
  task,
  isDragging,
  onUpdateTitle,
  onChangeStatus,
  onDelete,
  onDragStart,
  onDragEnd,
}: TaskCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [draftTitle, setDraftTitle] = useState(task.title);
  const [editError, setEditError] = useState<string | null>(null);
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false);

  const editInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditing && editInputRef.current) {
      editInputRef.current.focus();
      editInputRef.current.select();
    }
  }, [isEditing]);

  function startEdit() {
    setDraftTitle(task.title);
    setEditError(null);
    setIsConfirmingDelete(false);
    setIsEditing(true);
  }

  function cancelEdit() {
    setDraftTitle(task.title);
    setEditError(null);
    setIsEditing(false);
  }

  function handleSaveEdit(e?: React.FormEvent) {
    if (e) e.preventDefault();
    const trimmed = draftTitle.trim();
    if (!trimmed) {
      setEditError("Judul tugas tidak boleh kosong.");
      editInputRef.current?.focus();
      return;
    }
    if (trimmed !== task.title) {
      onUpdateTitle(task.id, trimmed);
    }
    setEditError(null);
    setIsEditing(false);
  }

  function handleStatusSelect(e: React.ChangeEvent<HTMLSelectElement>) {
    const nextStatus = e.target.value;
    if (isValidTaskStatus(nextStatus) && nextStatus !== task.status) {
      onChangeStatus(task.id, nextStatus);
    }
  }

  const isDone = task.status === "done";

  return (
    <article
      draggable={!isEditing && !isConfirmingDelete}
      onDragStart={(e) => onDragStart(e, task.id)}
      onDragEnd={onDragEnd}
      className={[
        "group rounded-xl border bg-white p-3.5 transition-all duration-150",
        isDragging
          ? "border-blue-400 opacity-50 ring-2 ring-blue-200"
          : "border-slate-200 hover:border-slate-300",
        !isEditing && !isConfirmingDelete
          ? "cursor-grab active:cursor-grabbing"
          : "",
      ].join(" ")}
    >
      {isEditing ? (
        <form onSubmit={handleSaveEdit} className="space-y-2.5">
          <div>
            <label htmlFor={`edit-task-${task.id}`} className="sr-only">
              Edit judul tugas
            </label>
            <input
              id={`edit-task-${task.id}`}
              ref={editInputRef}
              type="text"
              value={draftTitle}
              maxLength={140}
              onChange={(e) => {
                setDraftTitle(e.target.value);
                if (editError) setEditError(null);
              }}
              onKeyDown={(e) => {
                if (e.key === "Escape") {
                  cancelEdit();
                }
              }}
              placeholder="Masukkan judul tugas..."
              className="w-full rounded-lg border border-blue-400 bg-slate-50 px-3 py-2 text-sm text-slate-800 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/30"
            />
            {editError && (
              <p className="mt-1 text-xs font-medium text-rose-600" role="alert">
                {editError}
              </p>
            )}
          </div>
          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={cancelEdit}
              className="inline-flex min-h-[34px] cursor-pointer items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              Batal
            </button>
            <button
              type="submit"
              className="inline-flex min-h-[34px] cursor-pointer items-center gap-1 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-1"
            >
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
              Simpan
            </button>
          </div>
        </form>
      ) : (
        <div className="space-y-3">
          {/* Card Header: Drag indicator, Title, Edit/Delete actions */}
          <div className="flex items-start gap-2">
            <span
              className="mt-0.5 shrink-0 text-slate-300 transition-colors group-hover:text-slate-400"
              aria-hidden="true"
              title="Seret untuk memindahkan kolom"
            >
              <GripVertical className="h-4 w-4" />
            </span>

            <p
              className={[
                "min-w-0 flex-1 text-sm font-medium leading-relaxed break-words",
                isDone
                  ? "text-slate-500 line-through decoration-slate-300"
                  : "text-slate-800",
              ].join(" ")}
            >
              {isDone && (
                <CheckCircle2
                  className="mr-1.5 inline-block h-4 w-4 -translate-y-0.5 text-emerald-600"
                  aria-hidden="true"
                />
              )}
              {task.title}
            </p>

            <div className="flex shrink-0 items-center gap-1">
              <button
                type="button"
                onClick={startEdit}
                aria-label={`Edit tugas ${task.title}`}
                title="Edit judul tugas"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setIsConfirmingDelete(true)}
                aria-label={`Hapus tugas ${task.title}`}
                title="Hapus tugas"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-rose-50 hover:text-rose-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Inline Delete Confirmation or Status Dropdown */}
          {isConfirmingDelete ? (
            <div className="flex items-center justify-between gap-2 rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-2">
              <span className="text-xs font-medium text-rose-800">
                Hapus tugas ini?
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setIsConfirmingDelete(false)}
                  className="min-h-[30px] cursor-pointer rounded-md border border-rose-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
                >
                  Batal
                </button>
                <button
                  type="button"
                  onClick={() => onDelete(task.id)}
                  className="min-h-[30px] cursor-pointer rounded-md bg-rose-600 px-2.5 py-1 text-xs font-medium text-white transition-colors hover:bg-rose-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
                >
                  Hapus
                </button>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-between gap-2 border-t border-slate-100 pt-2.5">
              <label
                htmlFor={`status-${task.id}`}
                className="text-xs font-medium text-slate-500"
              >
                Status
              </label>
              <div className="relative flex-1 max-w-[190px]">
                <select
                  id={`status-${task.id}`}
                  value={task.status}
                  onChange={handleStatusSelect}
                  aria-label={`Ubah status untuk ${task.title}`}
                  className="w-full cursor-pointer appearance-none rounded-lg border border-slate-200 bg-slate-50 py-1.5 pr-8 pl-2.5 text-xs font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-100 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                >
                  {COLUMNS.map((col) => (
                    <option key={col.id} value={col.id}>
                      {col.title}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="pointer-events-none absolute top-1/2 right-2.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
              </div>
            </div>
          )}
        </div>
      )}
    </article>
  );
}
