import type { RootState } from "@/app/store"
import type { ReactNode } from "react"
import { useSelector } from "react-redux"
import { Navigate } from "react-router-dom"

const RoleGuard = ( { allowedRoles, children }: {allowedRoles: string[], children: ReactNode}) => {

    const { user } = useSelector((state: RootState)=> state.auth)
    const currentUserRole: string = user?.role ?? ''

    // console.log('currentUserRole', user?.role);
    // console.log('allowedRoles', allowedRoles);
    // console.log('Access', allowedRoles.includes(currentUserRole));
    
  return (user && allowedRoles.includes(currentUserRole)) ? children : <Navigate to='/unauthorized' />
}

export default RoleGuard

