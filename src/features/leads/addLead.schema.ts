import { z } from "zod"

export const addLeadSchema = z.object({
  name: z.string().min(1, "Name is required"),
  contactInfo: z.string().email("Invalid email"),
  source: z.string().min(1, "Source is required"),
  status: z.enum(["NEW", "CONTACTED", "CONVERTED"], "Status is required"),
  assignedTo: z.coerce.number({ 
    error: "AssignedTo must be a valid number" 
  })
  // assignedTo: z.preprocess(
  //   (val) => (val === "" ? undefined : Number(val)),
  //   z.number().min(1, "AssignedTo is required")
  // ),
  
})

export type AddLeadFormData = z.infer<typeof addLeadSchema>

