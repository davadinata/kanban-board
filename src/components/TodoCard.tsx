import type { Todo } from "../types/todo"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface Props {
  todo: Todo
}

export default function TodoCard({ todo }: Props) {
  return (
    <Card className="mb-2 cursor-grab active:cursor-grabbing border border-border shadow-sm hover:shadow-md transition-shadow">
      <CardContent className="p-3 space-y-1">
        
        {/* Title */}
        <p className="font-medium text-sm">{todo.title}</p>
        
        {/* Desc — hanya tampil kalau ada */}
        {todo.desc && (
          <p className="text-xs text-muted-foreground">{todo.desc}</p>
        )}

        {/* Deadline — hanya tampil kalau ada */}
        {todo.deadline && (
          <Badge variant="outline" className="text-xs">
            📅 {todo.deadline}
          </Badge>
        )}

      </CardContent>
    </Card>
  )
}