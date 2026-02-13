export type SaleStatus = "WON" | "LOST" | "PENDING" | "NEGOTIATION"

export type Sale = {
  id: number
  customerId: number
  amount: number
  status: SaleStatus
  date: string
  assignedTo: number
  createdAt?: string
}
