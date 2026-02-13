import { useClerk } from '@clerk/clerk-react'
import { useDispatch } from 'react-redux'
import { logout } from '../features/auth/authSlice'

export default function LogoutButton() {
  const { signOut } = useClerk()
  const dispatch = useDispatch()

  // console.log('logout');

  const handleLogout = async () => {
    await signOut()        //  logout (session + token)
    dispatch(logout())     // clear redux (optional cleanup)
  }

  return <button className='btn btn-danger' onClick={handleLogout}>Logout</button>
}
