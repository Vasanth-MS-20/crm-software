import { useSelector } from "react-redux"
import type { RootState } from "@/app/store"
import type { ReactNode } from "react"
import { can } from "./auth.services"
import type { User } from "@/features/users/user.types"

type Props = {
  action: string              // e.g. "user:create"
  record?: { assignedTo?: number }
  children: ReactNode
}

export const Can = ({ action, record, children }: Props) => {
  const user = useSelector((state: RootState) => state.auth.user)

  if (!user) return null

  if (!can(user as User, action, record)) return null

  return <>{children}</>
}
