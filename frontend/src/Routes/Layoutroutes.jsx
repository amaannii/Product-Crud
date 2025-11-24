
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Userlogin from '../components/Userlogin'
import Adminlogin from '../components/Adminlogin'
import Userdashboard from '../components/Userdashboard'
import Admindashboard from "../components/Admindashboard"
import Sidebar from "../components/Sidebar"

function Layoutroutes() {
    return (
        <>
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<Adminlogin/>} />
                     <Route path="/userlogin" element={<Userlogin/>} />
                    <Route path="/dashboard" element={<Userdashboard/>} />
                    <Route path="/admindashboard" element={<Admindashboard/>} />
                    <Route path="/sidebar" element={<Sidebar/>} />
                </Routes>
            </BrowserRouter>

        </>
    )
}

export default Layoutroutes