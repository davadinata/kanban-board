import { useEffect, useState } from "react"
import { getTodos } from "../api/todos"
import type { Todo, StatusType } from "../types/todo"
import KanbanColumn from "./KanbanColumn"

const COLUMNS: StatusType[] = ["pending", "ongoing", "done"]

export default function KanbanBoard() {
  const [todos, setTodos] = useState<Todo[]>([])

  useEffect(() => {
    getTodos().then(setTodos)
  }, [])

  return (
    <div className="flex gap-4 p-4 ">
      {COLUMNS.map(col => (
        <KanbanColumn
          key={col}
          status={col}
          todos={todos.filter(t => t.status === col)}
        />
      ))}
    </div>
  )
}