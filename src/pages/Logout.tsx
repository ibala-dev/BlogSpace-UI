import { Navigate } from "react-router-dom"
function logout(){
    localStorage.removeItem('token')
    Navigate('/login')
}
export function LogOut (){
    <button onClick={logout}> Log Out</button>
}           