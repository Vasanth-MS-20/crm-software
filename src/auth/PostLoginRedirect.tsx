// Redirect

import { useEffect } from 'react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { type RootState } from '../app/store'

export default function PostLoginRedirect() {
  const { user, loading } = useSelector((s: RootState) => s.auth)
  const navigate = useNavigate()

  useEffect(() => {
    // console.log(loading, user?.role);
    
    if (loading || !user?.role) return

    if (user.role === 'ADMIN' || user.role === 'SALES' || user.role === 'MANAGER') {
      navigate('/dashboard/index')
    }
  }, [loading, user?.role, navigate])

  return null
}
