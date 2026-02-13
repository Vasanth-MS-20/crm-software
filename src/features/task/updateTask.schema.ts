import { z } from "zod"

export const updateTaskSchema = z.object({
  title: z.string().min(3, "Title is required"),
  description: z.string().min(3, "Description is required"),
  dueDate: z.string().min(1, "Due date is required"),
  priority: z.enum(["LOW", "MEDIUM", "HIGH"], "Priority is required"),
  status: z.enum(["OPEN", "IN_PROGRESS", "DONE"], "Status is required"),
  assignedTo: z.coerce.number({ 
    error: "AssignedTo must be a valid number" 
  })
})

export type UpdateTaskFormValues = z.infer<typeof updateTaskSchema>
