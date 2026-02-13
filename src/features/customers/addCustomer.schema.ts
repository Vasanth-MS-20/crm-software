import { z } from "zod"

export const addCustomerSchema = z.object({
  name: z.string().min(3, { message: "Name is required" }),
  email: z.string().email('Invalid email'),
  phone: z
    .string()
    .min(10, { message: "Phone is required and must be 10 digits" })
    .max(10, { message: "Phone is required and must be 10 digits" }),
  company: z.string().min(2, { message: "Company is required" }),
  address: z.string().min(3, { message: "Address is required" }),
  notes: z.string().optional(),
  assignedTo: z.number().min(1, { message: "Assigned To is required" }),
})

export type AddCustomerInput = z.infer<typeof addCustomerSchema>
