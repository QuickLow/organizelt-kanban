"use client";

import { useCallback, useSyncExternalStore } from "react";
import {
  INITIAL_TASKS,
  STORAGE_KEY,
  createTask,
  parseStoredTasks,
} from "@/lib/kanban";
import type { Task, TaskStatus } from "@/types/kanban";

type Listener = () => void;

const listeners = new Set<Listener>();
const SERVER_SNAPSHOT: Task[] | null = null;

let cachedRaw: string | null | undefined = undefined;
let cachedTasks: Task[] = INITIAL_TASKS;

function emitChange() {
  for (const listener of listeners) {
    listener();
  }
}

function subscribe(listener: Listener): () => void {
  listeners.add(listener);

  const handleStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY || e.key === null) {
      cachedRaw = undefined;
      emitChange();
    }
  };

  window.addEventListener("storage", handleStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", handleStorage);
  };
}

function getSnapshot(): Task[] | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) {
      return cachedTasks;
    }
    cachedRaw = raw;
    const parsed = parseStoredTasks(raw);
    cachedTasks = parsed !== null ? parsed : INITIAL_TASKS;
    return cachedTasks;
  } catch {
    return cachedTasks;
  }
}

function getServerSnapshot(): Task[] | null {
  return SERVER_SNAPSHOT;
}

function persistTasks(nextTasks: Task[]) {
  const serialized = JSON.stringify(nextTasks);
  cachedRaw = serialized;
  cachedTasks = nextTasks;
  try {
    window.localStorage.setItem(STORAGE_KEY, serialized);
  } catch {
    // Ignore storage quota or private mode errors silently
  }
  emitChange();
}

export function useKanbanTasks() {
  const snapshot = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  const isLoaded = snapshot !== null;
  const tasks = snapshot ?? [];

  const addTask = useCallback((title: string) => {
    const current = getSnapshot() ?? INITIAL_TASKS;
    const created = createTask(title, "todo");
    persistTasks([created, ...current]);
  }, []);

  const updateTaskTitle = useCallback((id: string, updatedTitle: string) => {
    const current = getSnapshot() ?? INITIAL_TASKS;
    persistTasks(
      current.map((task) =>
        task.id === id ? { ...task, title: updatedTitle } : task
      )
    );
  }, []);

  const changeTaskStatus = useCallback((id: string, nextStatus: TaskStatus) => {
    const current = getSnapshot() ?? INITIAL_TASKS;
    persistTasks(
      current.map((task) =>
        task.id === id ? { ...task, status: nextStatus } : task
      )
    );
  }, []);

  const deleteTask = useCallback((id: string) => {
    const current = getSnapshot() ?? INITIAL_TASKS;
    persistTasks(current.filter((task) => task.id !== id));
  }, []);

  return {
    tasks,
    isLoaded,
    addTask,
    updateTaskTitle,
    changeTaskStatus,
    deleteTask,
  };
}
