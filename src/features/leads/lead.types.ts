export type LeadStatus = "NEW" | "CONTACTED" | "CONVERTED" | "QUALIFIED"

export type Lead = {
  id: number
  name: string
  contactInfo: string
  source: string
  status: LeadStatus
  assignedTo: number
  createdAt?: string
}
