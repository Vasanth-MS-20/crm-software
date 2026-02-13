export type Role = "ADMIN" | "MANAGER" | "SALES"

export interface User {
  id: number
  clerkUserId: string
  fullName: string
  email: string
  role: Role
  permissions: string[]
  createdAt: string
}
