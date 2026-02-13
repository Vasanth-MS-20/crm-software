import LogoutButton from "@/auth/LogoutButton"
import ToggleTheme from "@/features/theme/ToggleTheme"
import { useUser } from "@clerk/clerk-react"
import { Link, NavLink } from "react-router-dom"

const Header = () => {

  const { isSignedIn } =  useUser()

  return (
    <header>
      <div className="navbar bg-primary">
        <div>
          {/* <a href="/" className="logo text-white text-decoration-none h6 ms-1 me-3"> <img src="/assets/logo.jpg" height={30} alt="" /> </a> */}
          <span className="logo me-2 text-info fw-bold">CRM</span>
          <NavLink to={'/'} className={({isActive})=> isActive ? 'text-white fw-bold text-decoration-none' : 'text-white text-decoration-none' }>Home</NavLink>
        </div>
        <div>
          <span className="me-3"><ToggleTheme /></span>
          {isSignedIn ? <LogoutButton /> : <Link to="/sign-in" className="btn btn-dark me-3">SignIn/SignUp</Link>}
        </div>
      </div>
    </header>
  )
}

export default Header