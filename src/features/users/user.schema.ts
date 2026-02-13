import { z } from "zod"

export const editUser = {
  fullName: z.string().nonempty('Name is required').min(3, "Full name is required"),
  email: z.string().nonempty('Email is required').email('Invalid email'),
  role: z.enum(["ADMIN", "MANAGER", "SALES"], {
    error: () => ({ message: "Invalid role" }),
  }),
}

export const addUser = {
  clerkUserId: z.string().nonempty('Clerk User Id is required').min(3, "Clerk User Id is required"),
  ...editUser
}

export const editUserSchema = z.object(editUser)
export const addUserSchema = z.object(addUser)

export type EditUserFormValues = z.infer<typeof editUserSchema>
export type AddUserFormValues = z.infer<typeof addUserSchema>

export type UserFormValues = {
  fullName: string
  email: string
  role: "ADMIN" | "MANAGER" | "SALES"
  clerkUserId?: string
}
