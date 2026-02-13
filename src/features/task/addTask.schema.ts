import { z } from "zod"

export const addTaskSchema = z.object({
  title: z.string().min(3, "Title is required"),
  description: z.string().min(3, "Description is required"),
  dueDate: z
  .string()
  .min(1, "Due date is required")
  .refine((value) => {
    const selectedDate = new Date(value)
    const today = new Date()

    // remove time part
    today.setHours(0, 0, 0, 0)

    return selectedDate >= today
  }, {
    message: "Past dates are not allowed",
  }),

  priority: z.enum(["LOW", "MEDIUM", "HIGH"], "Priority is required"),
  status: z.enum(["OPEN", "IN_PROGRESS", "DONE"], "Status is required"),
  assignedTo: z.coerce.number({ 
    error: "AssignedTo must be a valid number" 
  })
})

export type AddTaskFormValues = z.infer<typeof addTaskSchema>
