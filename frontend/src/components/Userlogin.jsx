import React from 'react'
import bag20 from "../assets/images/bag11.jpg"
import axios from "axios"
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'

function Userlogin() {
    const navigate = useNavigate()


    const [Email, setEmail] = useState("")
    const [Password, setPassword] = useState("")

    const handlesubmit = async () => {
        const response = await axios.post("http://localhost:3000/admin/userlogin", { Email, Password })
        if (response.data.success == true) {
            navigate("/dashboard")

        } else {
            alert("invalid credential")
        }
    }

    return (
        <>
            <div className='h-[100vh] w-full flex'>
                <div className="h-full w-[50%] bg-gradient-to-r from-stone-100 via-stone-200 to-stone-300 flex flex-col items-center justify-center gap-10 p-10">

                    <h1 className="font-extrabold text-4xl tracking-widest bg-gradient-to-r from-stone-800 via-stone-600 to-stone-500 text-transparent bg-clip-text drop-shadow-lg">
                        SANTAKH
                    </h1>
                    <h3 className="font-extrabold text-xl tracking-widest bg-gradient-to-r from-stone-800 via-stone-600 to-stone-700 text-transparent bg-clip-text drop-shadow-lg font-serif">Sign in to user account</h3>
                    <div className="flex flex-col gap-6 w-[400px]">
                        <input onChange={(e) => setEmail(e.target.value)} placeholder="Email Address" type="text" className="w-full h-[45px] px-4 rounded-md border border-stone-300 bg-stone-50 text-stone-700 placeholder-stone-400 shadow-inner focus:outline-none focus:ring-2 focus:ring-stone-500 focus:bg-stone-100 transition-all duration-300" />
                        <input onChange={(e) => setPassword(e.target.value)} placeholder="Password" type="password" className="w-full h-[45px] px-4 rounded-md border border-stone-300 bg-stone-50 text-stone-700 placeholder-stone-400 shadow-inner focus:outline-none focus:ring-2 focus:ring-stone-500 focus:bg-stone-100 transition-all duration-300" />
                    </div>

                    <div>
                        <button onClick={handlesubmit} className="w-[150px] mt-4 shadow-md text-sm font-semibold text-stone-100 bg-gradient-to-r from-stone-700 via-stone-600 to-stone-800 px-6 py-2 rounded-md hover:scale-105 hover:shadow-lg hover:from-stone-600 hover:to-stone-900 active:scale-95 transition-all duration-300"> LOG IN </button>
                    </div>
                </div>

                <div style={{ backgroundImage: `url(${bag20})`, backgroundSize: "cover", backgroundPosition: "center", }} className="w-[50%] h-full relative flex justify-center items-center" >

                    <div className="absolute inset-0 bg-gradient-to-t from-stone-400/40 via-transparent to-stone-100/10"></div>


                </div>




            </div>
        </>
    )
}

export default Userlogin