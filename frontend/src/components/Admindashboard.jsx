import React, { useEffect, useState } from 'react'

import Sidebar from './Sidebar';
import axios from 'axios';



function Admindashboard() {

    const [admin, setadmin] = useState(false)
    const [Edit, setEdit] = useState(false)
    const [users, setusers] = useState([])
    const [Name, setName] = useState("")
    const [Email, setEmail] = useState("")
    const [Password, setPassword] = useState("")
    const [ename, setename] = useState("")
    const [eemail, seteemail] = useState("")
    const [epassword, setepassword] = useState("")
    const [selected, setselected] = useState()
    const [deleted, setdeleted] = useState(0)
    const [sidebar, setsidebar] = useState(0)
    const [Price, setPrice] = useState("")
    const [Description, setDescription] = useState("")
    const [Image, setImage] = useState("")
    const [eprice, seteprice] = useState("")
    const [edescription, setedescription] = useState("")
    const [eimage, seteimage] = useState("")
    const [product, setproduct] = useState([])
    const [category, setcategory] = useState("")


    useEffect(() => {
        axios.post("http://localhost:3000/admin/all").then((response) => {
            setusers(response.data.users)
        })
        axios.post("http://localhost:3000/admin/aprodall").then((response) => {
            setproduct(response.data.users)
        })


    }, [admin, Edit, deleted])

    const handlesubmit = async () => {
        if(Name.length==0){
             alert("Enter your Name")
            return
        }
        if(Email.length==0){
             alert("Enter your Email")
            return
        }
        if(Password.length==0){
             alert("Enter your Password")
            return
        }
        const response = await axios.post("http://localhost:3000/admin/add", { Name, Email, Password })
        if (response.data.success == true) {
            setadmin(false)
        }
    }



    const handleImageUpload = async (e) => {
        const file = e.target.files[0];

        const data = new FormData();
        data.append("file", file);
        data.append("upload_preset", "newuploads"); // Replace with your actual preset
        data.append("cloud_name", "dlxxxangl"); // Replace with your Cloudinary cloud name

        try {
            const res = await fetch(`https://api.cloudinary.com/v1_1/dlxxxangl/image/upload`, {
                method: "POST",
                body: data,
            });

            const result = await res.json();
            console.log(result.secure_url);

            setImage(result.secure_url); // ✅ store Cloudinary URL
        } catch (err) {
            console.error("Cloudinary upload failed:", err);

        }
    };

    const handleprodsubmit = async () => {
        if(Name.length==0){
            alert("Enter your Name")
            return
        }
        if(Price.length==0){
            alert("Enter your Price")
            return
        }
        if(Description.length==0){
            alert("Enter your Description")
            return
        }
        if(Image.length==0){
            alert("Enter your Image")
            return
        }
        if(category.length==0){
            alert("Enter your Category")
            return
        }
        const response = await axios.post("http://localhost:3000/admin/addprod", { Name, Price, Description, Image, category })
        if (response.data.success == true) {
            setadmin(false)
        }
    }


    const handleedit = async () => {
        if(ename.length==0){
             alert("Enter your ename")
            return
        }
        if(eemail.length==0){
             alert("Enter your eemail")
            return
        }
        if(epassword.length==0){
             alert("Enter your epassword")
            return
        }
       
        const sEmail = selected.Email
        const response = await axios.post("http://localhost:3000/admin/edit", { ename, eemail, sEmail, epassword })
        if (response.data.success == true) {
            setEdit(false)
        }
    }


    const handleprodedit = async () => {
          if(ename.length==0){
             alert("Enter your ename")
            return
        }
          if(eprice.length==0){
             alert("Enter your eprice")
            return
        }
          if(edescription.length==0){
             alert("Enter your edescription")
            return
        }
          if(eimage.length==0){
             alert("Enter your eimage")
            return
        }
         
        const sName = selected.Name
        const response = await axios.post("http://localhost:3000/admin/prodedit", { ename, eprice, edescription, eimage, sName })
        if (response.data.success == true) {
            setEdit(false)
        }
    }
    const handledelete = async (Email) => {
        const response = await axios.post("http://localhost:3000/admin/deleted", { Email })
        if (response.data.success == true) {
            setdeleted(deleted + 1)
        }
    }
    const handleproddelete = async (Name) => {
        const response = await axios.post("http://localhost:3000/admin/proddelete", { Name })
        if (response.data.success == true) {
            setdeleted(deleted + 1)
        }
    }



    return (
        <>
            <div className='bg-gradient-to-r from-stone-200 via-stone-400 to-stone-600 flex h-[100vh] w-full'>
                <Sidebar  option={setsidebar} />
                {
                    sidebar == 0 ? (
                        <>
                            <div className='w-[80%]'>
                                <div className="w-full flex justify-center h-[70px]">
                                    <div className='h-[40px] w-[80%]   flex shadow-2xl  justify-between items-center'>
                                        <button onClick={() => setadmin(true)} className="w-[250px] mt-4 shadow-md text-sm font-semibold text-stone-100 bg-gradient-to-r from-stone-700 via-stone-600 to-stone-800 px-6 py-2 rounded-md hover:scale-105 hover:shadow-lg hover:from-stone-600 hover:to-stone-900 active:scale-95 transition-all duration-300"> + ADD USERS</button>
                                    </div>
                                </div>
                                <div className='w-auto h-[90vh] overflow-y-scroll overflow-x-hidden'>

                                <div className='w-[100%] flex justify-center items-center h-auto'>
                                    <table className=' w-[80%] '>
                                        <thead>
                                            <tr className='bg-gradient-to-r from-stone-700 via-stone-600 to-stone-800 text-white pl-5 h-[40px]'>
                                                <th className='w-1/4 text-start pl-5'>ID</th>
                                                <th className='w-1/4 text-start'>Name</th>
                                                <th className='w-1/4 text-start'>Email</th>
                                                <th className='w-1/4 text-start'>Action</th>
                                            </tr>
                                        </thead>
                                        <tbody className='h-auto'>
                                            {users.map((user, index) => (
                                                <tr key={index} className='hover:bg-stone-100 border-b  transform transition-all duration-300  hover:scale-95 '>
                                                    <td className='pl-5 h-[60px]'>{index + 1}</td>
                                                    <td className='h-[60px]'>{user.Name}</td>
                                                    <td className='h-[60px]'>{user.Email}</td>

                                                    <td className='h-[60px]'>
                                                        <div className='flex gap-2 items-center h-full'>
                                                            <button onClick={() => {
                                                                setename(user.Name);
                                                                seteemail(user.Email);
                                                                setepassword(user.Password);
                                                                setEdit(true);
                                                                setselected(user);
                                                            }}
                                                                className='bg-gradient-to-r from-stone-700 via-stone-600 to-stone-800 h-[30px] w-[80px] text-sm text-white font-bold rounded-sm'> EDIT</button>
                                                            <button onClick={() => handledelete(user.Email)} className='bg-red-700 h-[30px] w-[80px] text-sm text-white font-bold rounded-sm' >DELETE </button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                                </div>
                            </div>

                            {admin && (
                                <div style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)' }} className='w-full h-[100vh] absolute top-0 flex justify-center items-center '>
                                    <div className='h-[70%] w-[55%]  rounded-xl bg-gradient-to-r from-stone-400 via-stone-300 to-stone-500'>
                                        <div className='w-full flex justify-end pr-2 h-[30px] items-center'>
                                            <img onClick={() => setadmin(false)} className='h-[20px]' src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAACXBIWXMAAAsTAAALEwEAmpwYAAACxklEQVR4nO2ay27TQBSGrSIBK2AFbwAsUOENuiBp7fOPyZlU3tCgCp6AsgKpwhJIgEB9CKCwBRQplPcgvEZViXLrIujkIrUQp+O09oyb+aWzsXw8/r+5ecYTBF5eXl5eXl5eXl5eXlMqSZJTt5aWrrBSi0zU0kRrTLTOwItjCaL14TNbUoaUlabpXGBbDaIbGnivgR0N9EqOHQbeLcfxvBXzDNzTwJ4F4weCgT9aqbs2an7Ptvn9EEptCXrQ7HuOxdvSBjxtp89PDqLtUgbGplJXrZvNCJkdCgfASi3aNpoVTaBWOIAm0R3bRifESuEAWKkHDhgdH0RrxQMgSnO+2Hcm+srAT9McuVdyJDdPWUz0uHAAGniao0Y+hGF4rp9Xr19koi0DE1tyr+Qktdp5eUYOAE/KAPDctOZH5kdKkuS0BtoTctpyz4GcAYRdQ+DPCgfAwCtDAN1x+RMg/Gd+JA18MyzzZeEANNGGaT8eNWUDCJnm4zi+pIFfhi1gwxkAetifs4ztg5BpXq6bjBvOAtCH1K5cNwDUqzqAHgOfVxcWzpqWMaz5T3nLcRaAzgFhavOuA9AGEI5kvgoANNA5DIAGPp5UAB3TLjA1BIcBdGZ5EGxPMw2GYXim8tMgH/FDqA+B6EslAfBJ/RRmw8WQrOcNzVdsMQTD5TDRrixlDc1nQmg0GheY6Iczy2Gdc0NkBEGact4NETGfZ0osZUOE826JDTYzukz0O0ee9Pmu8UZImVti7PKmKHC/eABELQeMjo1mFN0uHICOorpto1nRUOpm4QCas/5rLE3TuZn+OSpiok3rhv8JJnodlCUNXO+fzHDF/OBdrpUGQCTHUlyAIO/AwGpgQ8txPC8nM6T/lW6eaJuBN6XX/DjJ4MNRdHk4Ra70j7QBj47xmNxD+ciRZ8sZACnLiWNyXl5eXl5eXl5eXl5BVfUXg6viUWmtvxYAAAAASUVORK5CYII=" alt="close-window" ></img>

                                        </div>
                                        <div className='flex justify-center items-center h-[140px] '>
                                            <h2 className='font-serif text-3xl font-extrabold tracking-widest bg-gradient-to-r from-stone-800 via-stone-600 to-stone-500 text-transparent bg-clip-text drop-shadow-lg'>CREATE USERS</h2>
                                        </div>

                                        <div className='flex flex-col w-[100%] gap-4 items-center justify-center text-sm '>
                                            <input onChange={(e) => setName(e.target.value)} className="w-[500px] h-[45px] px-4 rounded-md border border-stone-300 bg-stone-50 text-stone-700 placeholder-stone-400 shadow-inner focus:outline-none focus:ring-2 focus:ring-stone-500 focus:bg-stone-100 transition-all duration-300" type="text" required placeholder='Enter User Name'/>
                                            <input onChange={(e) => setEmail(e.target.value)} className="w-[500px] h-[45px] px-4 rounded-md border border-stone-300 bg-stone-50 text-stone-700 placeholder-stone-400 shadow-inner focus:outline-none focus:ring-2 focus:ring-stone-500 focus:bg-stone-100 transition-all duration-300" type="text" required placeholder='Enter Email' />
                                            <input onChange={(e) => setPassword(e.target.value)} className="w-[500px] h-[45px] px-4 rounded-md border border-stone-300 bg-stone-50 text-stone-700 placeholder-stone-400 shadow-inner focus:outline-none focus:ring-2 focus:ring-stone-500 focus:bg-stone-100 transition-all duration-300" type="text" required placeholder='Enter Password' />
                                        </div>

                                        <div className='flex justify-center items-center h-[100px]'>
                                            <button onClick={handlesubmit} className='bg-gradient-to-r from-stone-700 via-stone-600 to-stone-800 h-[40px] w-[50%] text-sm text-stone-50 font-bold rounded-sm'>SUBMIT </button>

                                        </div>



                                    </div>
                                </div>
                            )}

                            {Edit && (
                                <div style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)' }} className='w-full h-[100vh] absolute top-0 flex justify-center items-center '>
                                    <div className='h-[70%] w-[55%]  rounded-xl bg-gradient-to-r from-stone-400 via-stone-300 to-stone-500'>
                                        <div className='w-full flex justify-end pr-2 h-[30px] items-center'>
                                            <img onClick={() => setEdit(false)} className='h-[20px]' src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAACXBIWXMAAAsTAAALEwEAmpwYAAACxklEQVR4nO2ay27TQBSGrSIBK2AFbwAsUOENuiBp7fOPyZlU3tCgCp6AsgKpwhJIgEB9CKCwBRQplPcgvEZViXLrIujkIrUQp+O09oyb+aWzsXw8/r+5ecYTBF5eXl5eXl5eXl5eXlMqSZJTt5aWrrBSi0zU0kRrTLTOwItjCaL14TNbUoaUlabpXGBbDaIbGnivgR0N9EqOHQbeLcfxvBXzDNzTwJ4F4weCgT9aqbs2an7Ptvn9EEptCXrQ7HuOxdvSBjxtp89PDqLtUgbGplJXrZvNCJkdCgfASi3aNpoVTaBWOIAm0R3bRifESuEAWKkHDhgdH0RrxQMgSnO+2Hcm+srAT9McuVdyJDdPWUz0uHAAGniao0Y+hGF4rp9Xr19koi0DE1tyr+Qktdp5eUYOAE/KAPDctOZH5kdKkuS0BtoTctpyz4GcAYRdQ+DPCgfAwCtDAN1x+RMg/Gd+JA18MyzzZeEANNGGaT8eNWUDCJnm4zi+pIFfhi1gwxkAetifs4ztg5BpXq6bjBvOAtCH1K5cNwDUqzqAHgOfVxcWzpqWMaz5T3nLcRaAzgFhavOuA9AGEI5kvgoANNA5DIAGPp5UAB3TLjA1BIcBdGZ5EGxPMw2GYXim8tMgH/FDqA+B6EslAfBJ/RRmw8WQrOcNzVdsMQTD5TDRrixlDc1nQmg0GheY6Iczy2Gdc0NkBEGact4NETGfZ0osZUOE826JDTYzukz0O0ee9Pmu8UZImVti7PKmKHC/eABELQeMjo1mFN0uHICOorpto1nRUOpm4QCas/5rLE3TuZn+OSpiok3rhv8JJnodlCUNXO+fzHDF/OBdrpUGQCTHUlyAIO/AwGpgQ8txPC8nM6T/lW6eaJuBN6XX/DjJ4MNRdHk4Ra70j7QBj47xmNxD+ciRZ8sZACnLiWNyXl5eXl5eXl5eXl5BVfUXg6viUWmtvxYAAAAASUVORK5CYII=" alt="close-window" ></img>

                                        </div>
                                        <div className='flex justify-center items-center h-[140px] '>
                                            <h2 className='font-serif text-3xl font-extrabold tracking-widest bg-gradient-to-r from-stone-800 via-stone-600 to-stone-500 text-transparent bg-clip-text drop-shadow-lg'>EDIT USERS</h2>
                                        </div>

                                        <div className='flex flex-col w-[100%] gap-4 items-center justify-center text-sm '>
                                            <input value={ename} onChange={(e) => setename(e.target.value)} className="w-[500px] h-[45px] px-4 rounded-md border border-stone-300 bg-stone-50 text-stone-700 placeholder-stone-400 shadow-inner focus:outline-none focus:ring-2 focus:ring-stone-500 focus:bg-stone-100 transition-all duration-300" required type="text" placeholder='Enter User Name' />
                                            <input value={eemail} onChange={(e) => seteemail(e.target.value)} className="w-[500px] h-[45px] px-4 rounded-md border border-stone-300 bg-stone-50 text-stone-700 placeholder-stone-400 shadow-inner focus:outline-none focus:ring-2 focus:ring-stone-500 focus:bg-stone-100 transition-all duration-300" required type="text" placeholder='Enter Email' />
                                            <input value={epassword} onChange={(e) => setepassword(e.target.value)} className="w-[500px] h-[45px] px-4 rounded-md border border-stone-300 bg-stone-50 text-stone-700 placeholder-stone-400 shadow-inner focus:outline-none focus:ring-2 focus:ring-stone-500 focus:bg-stone-100 transition-all duration-300" required type="text" placeholder='Enter Password' />
                                        </div>

                                        <div className='flex justify-center items-center h-[100px]'>
                                            <button onClick={handleedit} className='bg-gradient-to-r from-stone-700 via-stone-600 to-stone-800 h-[40px] w-[50%] text-sm text-stone-50 font-bold rounded-sm'>SUBMIT </button>

                                        </div>



                                    </div>
                                </div>
                            )}
                        </>
                    ) : (
                        <>
                            <div className='w-[100%] h-[100vh]'>
                                <div className="w-full flex justify-center h-[70px]">
                                    <div className='h-[40px] w-[80%]   flex shadow-2xl  items-center'>
                                        <button onClick={() => setadmin(true)} className="w-[250px] mt-4 shadow-md text-sm font-semibold text-stone-100 bg-gradient-to-r from-stone-700 via-stone-600 to-stone-800 px-6 py-2 rounded-md hover:scale-105 hover:shadow-lg hover:from-stone-600 hover:to-stone-900 active:scale-95 transition-all duration-300"> + ADD PRODUCTS</button>
                                    </div>
                                </div>
                                <div className='w-auto h-[90vh] overflow-y-scroll overflow-x-hidden'>

                                <div className='w-[100%] flex justify-center items-center  h-auto'>
                                    <table className=' w-[90%] border-collapse'>
                                        <thead>
                                            <tr className='bg-gradient-to-r from-stone-700 via-stone-600 to-stone-800 text-white pl-5 h-[50px]'>
                                                <th className='w-1/6 text-start pl-5'>ID</th>
                                                <th className='w-1/6 text-start'>Name</th>
                                                <th className='w-1/6 text-start'>Price</th>
                                                <th className='w-1/6 text-start'>Description</th>
                                                <th className='w-1/6 text-start'>Image</th>
                                                <th className='w-1/6 text-start'>Action</th>
                                            </tr>
                                        </thead>
                                        <tbody className='h-auto'>
                                            {product.map((product, index) => (
                                                <tr key={index} className='hover:bg-stone-100 border-b  transform transition-all duration-300  hover:scale-95 '>
                                                    <td className='pl-5 h-[60px]'>{index + 1}</td>
                                                    <td className='h-[60px]'>{product.Name}</td>
                                                    <td className='h-[60px]'>{product.Price}</td>
                                                    <td className='h-[60px]'>{product.Description}</td>
                                                    <td className='h-[60px]'><img className='h-[40px] w-[40px]' src={product.Image} alt="" /></td>

                                                    <td className='h-[60px]'>
                                                        <div className='flex gap-2 items-center h-full'>
                                                            <button onClick={() => {
                                                                setename(product.Name);
                                                                seteprice(product.Price);
                                                                setedescription(product.Description);
                                                                seteimage(product.Image);
                                                                setEdit(true);
                                                                setselected(product);
                                                            }}
                                                                className='bg-gradient-to-r from-stone-700 via-stone-600 to-stone-800 h-[30px] w-[80px] text-sm text-white font-bold rounded-sm'> EDIT</button>
                                                            <button onClick={() => handleproddelete(product.Name)} className='bg-red-700 h-[30px] w-[80px] text-sm text-white font-bold rounded-sm' >DELETE </button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                                </div>
                            </div>
                            {admin && (
                                <div
                                    style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)' }}
                                    className="w-full h-[100vh] absolute top-0 flex justify-center items-center"
                                >
                                    <div className="h-auto w-[55%] rounded-xl bg-gradient-to-r from-stone-400 via-stone-300 to-stone-500">
                                        <div className="w-full flex justify-end pr-2 h-[30px] items-center">
                                            <img onClick={()=>setadmin(false)} className='h-[20px]'  src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAACXBIWXMAAAsTAAALEwEAmpwYAAABmklEQVR4nO2ZS07DMBCGvedxBB6HCU1nnOBBygHoCjbtnnIOKLejcAJYhwRN1FSQJm2cNLYj+Zdm04zr/4sfsTxCeHl5eTmt28nkihDfFOKnAkgJMR8yFEBa9IW44r57mVdS3hDA99CmqSm47+k06GQ+iqJrq+ZxG193AJfaADxtHDCfb0biVRuA56F147hdF2t9AAMLltoDpNoAtk1TJTwAeQB0FuApCIIThbhQAD+H8oscgHnRBuDZOkCSJKdlG4U42wfBzzinzA/D8Nw6AL/Nv+2aIKrmN7kL+wCImUJ8/NdWyvsKRKakfGgDSpYW8T6I3ubJxC7UMEVmtb9pmieD2+jOSBzDPBn+DtRC9DFPxgEqc75hYTsJUGv+GBBiaICxL+Jsz1bZ5juR2wRos8/v5OhCCBePEgQwtw7Ap8pD5psg4jg+G/txeukCgJEQHgA9QG4UQI3+YgvgwxkAxHf9EUBc2TZOZQC8dCtsOHK9nkh5IbqIiwv8BzbNU9cCRykuLvD9PF9xGysxAax52nR+815eXl7ClH4BBta/U35cROsAAAAASUVORK5CYII=" alt="close-window"/>
                                        </div>

                                        <div className="flex justify-center items-center h-[140px]">
                                            <h2 className="font-serif text-3xl font-extrabold tracking-widest bg-gradient-to-r from-stone-800 via-stone-600 to-stone-500 text-transparent bg-clip-text drop-shadow-lg">
                                                CREATE PRODUCTS
                                            </h2>
                                        </div>

                                        <div className="flex flex-col w-[100%] gap-4 items-center justify-center text-sm">
                                            <input
                                                onChange={(e) => setName(e.target.value)}
                                                className="w-[500px] h-[45px] px-4 rounded-md border border-stone-300 bg-stone-50 text-stone-700 placeholder-stone-400 shadow-inner focus:outline-none focus:ring-2 focus:ring-stone-500 focus:bg-stone-100 transition-all duration-300"
                                                type="text"
                                                placeholder="Enter Name"
                                                required
                                            />
                                            <input
                                                onChange={(e) => setPrice(e.target.value)}
                                                className="w-[500px] h-[45px] px-4 rounded-md border border-stone-300 bg-stone-50 text-stone-700 placeholder-stone-400 shadow-inner focus:outline-none focus:ring-2 focus:ring-stone-500 focus:bg-stone-100 transition-all duration-300"
                                                type="text"
                                                placeholder="Enter Price"
                                                required
                                            />
                                            <input
                                                onChange={(e) => setcategory(e.target.value)}
                                                className="w-[500px] h-[45px] px-4 rounded-md border border-stone-300 bg-stone-50 text-stone-700 placeholder-stone-400 shadow-inner focus:outline-none focus:ring-2 focus:ring-stone-500 focus:bg-stone-100 transition-all duration-300"
                                                type="text"
                                                placeholder="Enter Category"
                                                required
                                            />
                                            <input
                                                onChange={(e) => setDescription(e.target.value)}
                                                className="w-[500px] h-[45px] px-4 rounded-md border border-stone-300 bg-stone-50 text-stone-700 placeholder-stone-400 shadow-inner focus:outline-none focus:ring-2 focus:ring-stone-500 focus:bg-stone-100 transition-all duration-300"
                                                type="text"
                                                placeholder="Enter Description"
                                                required
                                            />

                                            {/* ✅ Change here: use file upload instead of text */}
                                            <input
                                                onChange={handleImageUpload}
                                                className="w-[500px] h-[45px] px-4 rounded-md border border-stone-300 bg-stone-50 text-stone-700 placeholder-stone-400 shadow-inner focus:outline-none focus:ring-2 focus:ring-stone-500 focus:bg-stone-100 transition-all duration-300"
                                                type="file"
                                                accept="image/*"
                                                required
                                            />

                                            {/* Optional: Show image preview */}
                                            {Image && (
                                                <img
                                                    src={Image}
                                                    alt="Preview"
                                                    className="w-[120px] h-[120px] object-cover rounded-md border border-stone-400 shadow-md"
                                                />
                                            )}
                                        </div>

                                        <div className="flex justify-center items-center h-[100px]">
                                            <button
                                                onClick={handleprodsubmit}
                                                className="bg-gradient-to-r from-stone-700 via-stone-600 to-stone-800 h-[40px] w-[50%] text-sm text-stone-50 font-bold rounded-sm"
                                            >
                                                SUBMIT
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            )}


                            {Edit && (
                                <div style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)' }} className='w-full h-[100vh] absolute top-0 flex justify-center items-center '>
                                    <div className='h-[70%] w-[55%]  rounded-xl bg-gradient-to-r from-stone-400 via-stone-300 to-stone-500'>
                                        <div className='w-full flex justify-end pr-2 h-[30px] items-center'>
                                           <img onClick={() => setEdit(false)} className=' h-[20px]' src="data:image/png;base64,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"/>


                                        </div>
                                        <div className='flex justify-center items-center h-[140px] '>
                                            <h2 className='font-serif text-3xl font-extrabold tracking-widest bg-gradient-to-r from-stone-800 via-stone-600 to-stone-500 text-transparent bg-clip-text drop-shadow-lg'>EDIT PRODUCTS</h2>
                                        </div>

                                        <div className='flex flex-col w-[100%] gap-4 items-center justify-center text-sm '>
                                            <input required value={ename} onChange={(e) => setename(e.target.value)} className="w-[500px] h-[45px] px-4 rounded-md border border-stone-300 bg-stone-50 text-stone-700 placeholder-stone-400 shadow-inner focus:outline-none focus:ring-2 focus:ring-stone-500 focus:bg-stone-100 transition-all duration-300" type="text" placeholder='Enter User Name' />
                                            <input required  value={eprice} onChange={(e) => seteprice(e.target.value)} className="w-[500px] h-[45px] px-4 rounded-md border border-stone-300 bg-stone-50 text-stone-700 placeholder-stone-400 shadow-inner focus:outline-none focus:ring-2 focus:ring-stone-500 focus:bg-stone-100 transition-all duration-300" type="text" placeholder='Enter Email' />
                                            <input required value={edescription} onChange={(e) => setedescription(e.target.value)} className="w-[500px] h-[45px] px-4 rounded-md border border-stone-300 bg-stone-50 text-stone-700 placeholder-stone-400 shadow-inner focus:outline-none focus:ring-2 focus:ring-stone-500 focus:bg-stone-100 transition-all duration-300" type="text" placeholder='Enter Password' />
                                            <input required value={eimage} onChange={(e) => seteimage(e.target.value)} className="w-[500px] h-[45px] px-4 rounded-md border border-stone-300 bg-stone-50 text-stone-700 placeholder-stone-400 shadow-inner focus:outline-none focus:ring-2 focus:ring-stone-500 focus:bg-stone-100 transition-all duration-300" type="text" placeholder='Add Image' />
                                        </div>

                                        <div className='flex justify-center items-center h-[100px]'>
                                            <button onClick={handleprodedit} className='bg-gradient-to-r from-stone-700 via-stone-600 to-stone-800 h-[40px] w-[50%] text-sm text-stone-50 font-bold rounded-sm'>SUBMIT </button>

                                        </div>



                                    </div>
                                </div>
                            )}
                        </>
                    )
                }


            </div >
        </>
    )
}

export default Admindashboard;