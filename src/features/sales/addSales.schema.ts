import { z } from "zod"

export const addSalesSchema = z.object({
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

export type AddSalesFormValues = z.infer<typeof addSalesSchema>