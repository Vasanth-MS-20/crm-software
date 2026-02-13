export type TaskPriority = "LOW" | "MEDIUM" | "HIGH"
export type TaskStatus = "OPEN" | "IN_PROGRESS" | "DONE"

export type Task = {
  id: number
  title: string
  description: string
  dueDate: string
  priority: TaskPriority
  status: TaskStatus
  assignedTo: number
  createdAt?: string
}
