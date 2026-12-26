import { createContext, useContext, useMemo, useState } from "react";
import { DEMO_ACCOUNTS } from "../data/demoAccounts";
const AuthContext = createContext(null);
export function AuthProvider({children}) {
 const [user,setUser] = useState(() => { try { return JSON.parse(localStorage.getItem("serveease_user")) || null; } catch { return null; } });
 const login = (email,password) => {
  const normalized = email.trim().toLowerCase(); const account = DEMO_ACCOUNTS[normalized];
  if (!account || account.password !== password) return {success:false,message:"Incorrect email or password."};
  const nextUser = {email:normalized,role:account.role,name:account.name};
  localStorage.setItem("serveease_user",JSON.stringify(nextUser)); setUser(nextUser); return {success:true};
 };
 const logout = () => { localStorage.removeItem("serveease_user"); setUser(null); };
 const value = useMemo(() => ({user,login,logout}),[user]);
 return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
export function useAuth(){ const value=useContext(AuthContext); if(!value) throw new Error("useAuth must be used inside AuthProvider"); return value; }