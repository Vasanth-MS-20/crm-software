import { Route, Routes } from "react-router-dom"
import HomePage from "../pages/global/HomePage"
import MainLayout from '@/layout/MainLayout'
import SignIn from "@/auth/SignIn"
import SignUp from "@/auth/SignUp"
import Unauthorized from "@/auth/Unauthorized"
import AfterAuth from "@/auth/AfterAuth"
import PostLoginRedirect from "@/auth/PostLoginRedirect"
import AuthLayout from "@/layout/AuthLayout"
import { ProtectedRoute } from "@/auth/ProtectedRoute"
import RoleGuard from "@/auth/RoleGuard"
import DashboardLayout from "@/layout/DashboardLayout"
import DashboardIndex from "@/pages/private/DashboardIndex"
import NoPage from "@/pages/global/NoPage"
import UsersManagement from "@/pages/private/UsersManagement"
import CustomerManagement from "@/pages/private/CustomerManagement"
import LeadsManagement from "@/pages/private/LeadsManagement"
import TasksManagement from "@/pages/private/TasksManagement"
import SalesManagement from "@/pages/private/SalesManagement"
import ReportsPage from "@/pages/private/ReportsPage"

const AppRouter = () => {
  return (
    <>
        <Routes>

            <Route element={ <MainLayout /> }>
              <Route path="/" element={ <HomePage /> } />
              <Route path="*" element={ <NoPage /> } />
            </Route>

            <Route element={ <AuthLayout /> }>
                <Route path='sign-in' element={ <SignIn /> } />
                <Route path='sign-up' element={ <SignUp /> } />
                <Route path='after-auth' element={
                  <>
                    <AfterAuth />
                    <PostLoginRedirect />
                  </>
                } />
                <Route path='unauthorized' element={ <Unauthorized /> } />
            </Route>

            <Route element={ <ProtectedRoute /> }>
              <Route path='dashboard/index' element={ 
                <RoleGuard allowedRoles={['ADMIN', 'SALES', 'MANAGER']}>
                  <DashboardLayout>
                    <DashboardIndex />
                  </DashboardLayout>
                </RoleGuard>
                }>
              </Route>

              <Route path='users' element={ 
                <RoleGuard allowedRoles={['ADMIN']}>
                  <DashboardLayout>
                    <UsersManagement />
                  </DashboardLayout>
                </RoleGuard>
                }>
              </Route>

              <Route path='customers' element={ 
                <RoleGuard allowedRoles={['ADMIN', 'SALES', 'MANAGER']}>
                  <DashboardLayout>
                    <CustomerManagement />
                  </DashboardLayout>
                </RoleGuard>
                }>
              </Route>

              <Route path='leads' element={ 
                <RoleGuard allowedRoles={['ADMIN', 'SALES', 'MANAGER']}>
                  <DashboardLayout>
                    <LeadsManagement />
                  </DashboardLayout>
                </RoleGuard>
                }>
              </Route>

              <Route path='tasks' element={ 
                <RoleGuard allowedRoles={['ADMIN', 'SALES', 'MANAGER']}>
                  <DashboardLayout>
                    <TasksManagement />
                  </DashboardLayout>
                </RoleGuard>
                }>
              </Route>
              
              <Route path='sales' element={ 
                <RoleGuard allowedRoles={['ADMIN', 'SALES', 'MANAGER']}>
                  <DashboardLayout>
                    <SalesManagement />
                  </DashboardLayout>
                </RoleGuard>
                }>
              </Route>

              <Route path='reports' element={ 
                <RoleGuard allowedRoles={['ADMIN', 'MANAGER']}>
                  <DashboardLayout>
                    <ReportsPage />
                  </DashboardLayout>
                </RoleGuard>
                }>
              </Route>
          </Route>

        </Routes>
    </>
  )
}

export default AppRouter