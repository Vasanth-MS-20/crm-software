import { z } from "zod"

export const updateSalesSchema = z.object({
  id: z.number(),
  customerId: z.coerce.number({ 
    error: "Customer Id must be a valid number" 
  }),
  amount: z.number().min(1, "Amount is required"),
  status: z.enum(["WON", "LOST", "PENDING", "NEGOTIATION"], "Status is required"),
  date: z.string().nonempty("Date is required"),
  assignedTo: z.coerce.number({ 
    error: "AssignedTo must be a valid number" 
  })
})

export type UpdateSalesFormValues = z.infer<typeof updateSalesSchema>