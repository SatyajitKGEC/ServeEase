export const INITIAL_SERVICES = [
 {id:1,name:"Electrical Repair",category:"Electrical",price:499,icon:"⚡",description:"Switches, wiring and electrical repairs."},
 {id:2,name:"Plumbing Service",category:"Plumbing",price:399,icon:"🔧",description:"Leaks, taps, pipes and bathroom fittings."},
 {id:3,name:"Home Cleaning",category:"Cleaning",price:799,icon:"🧹",description:"Reliable cleaning for your home."},
 {id:4,name:"AC Servicing",category:"Appliances",price:699,icon:"❄️",description:"AC inspection and routine servicing."},
 {id:5,name:"Appliance Repair",category:"Appliances",price:599,icon:"🛠️",description:"Help with common home appliances."},
 {id:6,name:"Carpentry",category:"Carpentry",price:449,icon:"🪚",description:"Furniture fitting and small repairs."}
];
export const INITIAL_BOOKINGS = [
 {id:"SE-1001",customer:"Aarav Sen",service:"Electrical Repair",technician:"Rohan Das",date:"2026-12-28",slot:"10:00 AM",status:"Requested",amount:499},
 {id:"SE-1002",customer:"Mira Roy",service:"Plumbing Service",technician:"Rohan Das",date:"2026-12-29",slot:"12:00 PM",status:"Accepted",amount:399},
 {id:"SE-1003",customer:"Ishita Paul",service:"Home Cleaning",technician:"Unassigned",date:"2026-12-30",slot:"03:00 PM",status:"Requested",amount:799}
];
export const INITIAL_USERS = [
 {name:"Aarav Sen",email:"customer@serveease.com",role:"Customer",status:"Active"},
 {name:"Rohan Das",email:"technician@serveease.com",role:"Technician",status:"Approved"},
 {name:"ServeEase Admin",email:"admin@serveease.com",role:"Admin",status:"Active"},
 {name:"Mira Roy",email:"mira@example.com",role:"Customer",status:"Active"}
];