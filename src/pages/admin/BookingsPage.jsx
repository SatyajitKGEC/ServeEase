import {useAuth} from "../../context/AuthContext";
import {useAppData} from "../../context/AppDataContext";
import PageHeader from "../../components/common/PageHeader";
import BookingTable from "../../components/dashboard/BookingTable";
export default function BookingsPage({technicianView=false}){const{user}=useAuth();
const{bookings,updateBooking}=useAppData();
const role=technicianView?"Technician":user.role;
const list=role==="Admin"?bookings:role==="Technician"?bookings.filter(b=>b.technician==="Satyajit maiti"||b.technician==="Unassigned"):bookings.filter(b=>b.customer===user.name);
return <><PageHeader kicker="BOOKING MANAGEMENT" title={role==="Admin"?"All bookings":role==="Technician"?"Job requests":"My bookings"} description={role==="Admin"?"Review and monitor every service booking.":role==="Technician"?"Accept requests and update your job progress.":"See the status of your service requests."}/><section className="panel"><div className="panel-head"><div><h3>Booking list</h3><p>{list.length} booking records</p></div><span className="tag">Pay after service</span></div><BookingTable bookings={list} role={role} onUpdate={updateBooking}/></section></>;}