import { z } from "zod"

export const updateCustomerSchema = z.object({
  id: z.number(),
  name: z.string().min(3),
  email: z.string().email(),
  phone: z.string().min(10),
  company: z.string().min(2),
  address: z.string().min(3),
  notes: z.string().optional(),
  assignedTo: z.number(),
})

export type UpdateCustomerInput = z.infer<typeof updateCustomerSchema>
