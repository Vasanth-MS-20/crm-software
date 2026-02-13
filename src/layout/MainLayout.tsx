import { Outlet } from 'react-router-dom'
import Footer from '@/components/navigation/Footer'
import Header from '@/components/navigation/Header'

const MainLayout = () => {
  return (
    <div>
      <Header />

      <Outlet />

      <Footer />

    </div>
  )
}

export default MainLayout