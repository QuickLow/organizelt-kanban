import { KanbanBoard } from "@/components/KanbanBoard";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <KanbanBoard />
    </div>
  );
}
