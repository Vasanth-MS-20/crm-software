import { z } from "zod"

export const updateLeadSchema = z.object({
  name: z.string().min(3, "Name is required"),
  contactInfo: z.string().email("Invalid email"),
  source: z.string().min(2),
  status: z.enum(["NEW", "QUALIFIED", "CONTACTED", "CONVERTED"]),
  assignedTo: z.number(),
})

export type UpdateLeadFormData = z.infer<typeof updateLeadSchema>
