import { Navigate, Route, Routes } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import PublicLayout from "../layouts/PublicLayout";
import AdminLayout from "../layouts/AdminLayout";
import ProviderLayout from "../layouts/ProviderLayout";
import CustomerLayout from "../layouts/CustomerLayout";
import RoleRoute from "./RoleRoute";
import HomePage from "../pages/public/HomePage";
import LoginPage from "../pages/auth/LoginPage";
import RegisterPage from "../pages/auth/RegisterPage";

import AdminHome from "../pages/admin/DashboardHomePage";
import AdminBookings from "../pages/admin/BookingsPage";
import UsersPage from "../pages/admin/UsersPage";
import TechniciansPage from "../pages/admin/TechniciansPage";
import AdminServices from "../pages/admin/ServicesPage";
import AdminFeedback from "../pages/admin/FeedbackPage";

import ProviderHome from "../pages/provider/DashboardHomePage";
import ProviderJobs from "../pages/provider/BookingsPage";
import ProviderServices from "../pages/provider/ServicesPage";
import AvailabilityPage from "../pages/provider/AvailabilityPage";
import ProviderFeedback from "../pages/provider/FeedbackPage";

import CustomerHome from "../pages/customer/DashboardHomePage";
import CustomerBookings from "../pages/customer/BookingsPage";
import FindServicesPage from "../pages/customer/FindServicesPage";
import CustomerFeedback from "../pages/customer/FeedbackPage";
import ProfilePage from "../pages/customer/ProfilePage";

function LoginRoute(){
  const { user } = useAuth();
  return user ? <Navigate to="/dashboard" replace /> : <LoginPage />;
}
function DashboardRedirect(){
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  const target = user.role === "Admin" ? "/admin" : user.role === "Technician" || user.role === "Provider" ? "/provider" : "/customer";
  return <Navigate to={target} replace />;
}
export default function AppRoutes(){
 return <Routes>
  <Route element={<PublicLayout/>}><Route path="/" element={<HomePage/>}/></Route>
  <Route path="/login" element={<LoginRoute/>}/><Route path="/register" element={<RegisterPage/>}/>
  <Route path="/dashboard" element={<DashboardRedirect/>}/>
  <Route element={<RoleRoute allowed={["Admin"]}/> }><Route path="/admin" element={<AdminLayout/>}>
   <Route index element={<AdminHome/>}/><Route path="bookings" element={<AdminBookings/>}/><Route path="users" element={<UsersPage/>}/><Route path="providers" element={<TechniciansPage/>}/><Route path="services" element={<AdminServices/>}/><Route path="feedback" element={<AdminFeedback/>}/>
  </Route></Route>
  <Route element={<RoleRoute allowed={["Technician","Provider"]}/> }><Route path="/provider" element={<ProviderLayout/>}>
   <Route index element={<ProviderHome/>}/><Route path="jobs" element={<ProviderJobs technicianView/>}/><Route path="services" element={<ProviderServices/>}/><Route path="availability" element={<AvailabilityPage/>}/><Route path="feedback" element={<ProviderFeedback/>}/>
  </Route></Route>
  <Route element={<RoleRoute allowed={["Customer"]}/> }><Route path="/customer" element={<CustomerLayout/>}>
   <Route index element={<CustomerHome/>}/><Route path="find-services" element={<FindServicesPage/>}/><Route path="bookings" element={<CustomerBookings/>}/><Route path="feedback" element={<CustomerFeedback/>}/><Route path="profile" element={<ProfilePage/>}/>
  </Route></Route>
  <Route path="*" element={<Navigate to="/" replace/>}/>
 </Routes>;
}
