import type { Todo, StatusType } from "../types/todo"
import TodoCard from "./TodoCard"

interface Props {
  status: StatusType
  todos: Todo[]
}

const COLUMN_LABEL: Record<StatusType, string> = {
  pending: "📋 Pending",
  ongoing: "🔄 Ongoing",
  done: "✅ Done",
}

export default function KanbanColumn({ status, todos }: Props) {
  return (
    <div className="flex-1 min-w-[280px] min-h-[500px] bg-muted/50 rounded-lg p-4 bg-white border border-gray-300 ">
      
      {/* Header kolom */}
      <div className="flex justify-between items-center mb-3 ">
        <h3 className="font-semibold text-sm">{COLUMN_LABEL[status]}</h3>
        <span className="text-xs text-muted-foreground bg-background px-2 py-0.5 rounded-full">
          {todos.length}
        </span>
      </div>

      {/* List card */}
      <div className="flex flex-col gap-2">
        {todos.map(todo => (
          <TodoCard key={todo.id} todo={todo} />
        ))}
      </div>

      {/* Empty state */}
      {todos.length === 0 && (
        <p className="text-xs text-muted-foreground text-center py-8">
          Tidak ada todo
        </p>
      )}

    </div>
  )
}