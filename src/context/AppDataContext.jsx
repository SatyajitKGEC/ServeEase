import {createContext,useContext,useMemo,useState} from "react";
import {INITIAL_BOOKINGS,INITIAL_SERVICES,INITIAL_USERS} from "../data/initialData";
const DataContext=createContext(null);
export function AppDataProvider({children}){
 const [services,setServices]=useState(INITIAL_SERVICES),[bookings,setBookings]=useState(INITIAL_BOOKINGS),[users,setUsers]=useState(INITIAL_USERS);
 const updateBooking=(id,status)=>setBookings(rows=>rows.map(row=>row.id===id?{...row,status}:row));
 const addBooking=(service,customer)=>setBookings(rows=>[{id:`SE-${1001+rows.length}`,customer,service:service.name,technician:"Unassigned",date:"2026-12-31",slot:"10:00 AM",status:"Requested",amount:service.price},...rows]);
 const value=useMemo(()=>({services,setServices,bookings,setBookings,users,setUsers,updateBooking,addBooking}),[services,bookings,users]);
 return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}
export function useAppData(){const value=useContext(DataContext);if(!value)throw new Error("useAppData must be used inside AppDataProvider");return value;}