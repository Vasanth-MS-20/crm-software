import { NavLink } from "react-router-dom"
import { type IconType } from "react-icons";
import { IoHome } from "react-icons/io5";
import { FaUserShield } from "react-icons/fa6";
import { FaUsers } from "react-icons/fa6";
import { SiGoogleads } from "react-icons/si";
import { SiGoogletasks } from "react-icons/si";
import { TbReportSearch } from "react-icons/tb";
import { MdCrisisAlert } from "react-icons/md";
import { useSelector } from "react-redux";
import type { RootState } from "@/app/store";

type MenuItemProps = {
  to: string
  icon: IconType 
  isOpen: boolean
  title: string
}
const MenuItem = ({to, icon: Icon, isOpen, title}: MenuItemProps ) => {

  return (
    <li className="mb-2 d-flex align-items-center gap-2">
      <NavLink
        to={to}
        replace
        className="text-decoration-none text-white d-flex justify-content-center align-items-center gap-2"
      >
        <Icon size={20} color="white" className="icon" />
        {isOpen && <span>{title}</span>}
      </NavLink>
    </li> 
  )
}
  
const DashboardMenus = ({isOpen}: {isOpen: boolean}) => {

  const { user } = useSelector((state: RootState) => state.auth)

  return (
    <nav>
      <ul className="list-unstyled ps-1 menus">
        <MenuItem to={'/dashboard/index'} isOpen={isOpen} title={'Index'} icon={IoHome} />
        {user?.role === 'ADMIN' && <MenuItem to={'/users'} isOpen={isOpen} title={'Users'} icon={FaUserShield} />}
        <MenuItem to={'/customers'} isOpen={isOpen} title={'Customers'} icon={FaUsers} />
        <MenuItem to={'/leads'} isOpen={isOpen} title={'Leads'} icon={SiGoogleads} />
        <MenuItem to={'/tasks'} isOpen={isOpen} title={'Tasks'} icon={SiGoogletasks} />
        <MenuItem to={'/sales'} isOpen={isOpen} title={'Sales'} icon={MdCrisisAlert} />
        {(user?.role === 'ADMIN' || user?.role === 'MANAGER') && <MenuItem to={'/reports'} isOpen={isOpen} title={'Reports'} icon={TbReportSearch} />}
      </ul>
    </nav>
  )
}

export default DashboardMenus