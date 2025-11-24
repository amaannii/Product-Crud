import React from 'react'
import img5 from "../assets/images/bag35.png"
import img6 from "../assets/images/bag36.jpg"
import img7 from "../assets/images/bag37.jpg"
import img8 from "../assets/images/bag16.jpg"
import img9 from "../assets/images/bag40.jpg"
import img10 from "../assets/images/bag39.jpg"
import img11 from "../assets/images/bag28.jpg"
import img12 from "../assets/images/bag38.jpg"
import { useState } from 'react'
import { useEffect } from 'react'
import axios from 'axios'



function Userdashboard() {



  const [products,setproducts]=useState([])
  const [category,setcategory]=useState("all")
     useEffect(() => {
        axios.post("http://localhost:3000/admin/prodall",{cat:category}).then((response) => {
            setproducts(response.data.users)
        })


    }, [category])

  
  return (
    <>

      <div className='h-[100vh] w-full '>

        <div className='flex items-center h-[8vh] w-full bg-gradient-to-r from-stone-700 via-stone-600 to-stone-800 fixed z-50'>
          <div className='flex w-[250px] items-center justify-center'>
            <h3 className="h-[100%] font-extrabold text-xl tracking-widest bg-gradient-to-r from-stone-400 via-stone-500 to-stone-200 text-transparent bg-clip-text drop-shadow-lg "> SANTAKH</h3>
          </div>
          <div className='w-[690px]  flex gap-10'>
            <h4 onClick={()=>setcategory("women")} className='font-extrabold text-sm tracking-widest bg-gradient-to-r from-stone-300 via-stone-400 to-stone-500 text-transparent bg-clip-text drop-shadow-lg'>WOMEN</h4>
            <h4 onClick={()=>setcategory("men")} className='font-extrabold text-sm tracking-widest bg-gradient-to-r from-stone-300 via-stone-400 to-stone-500 text-transparent bg-clip-text drop-shadow-lg'>MEN</h4>
            <h4 onClick={()=>setcategory("college")} className='font-extrabold text-sm tracking-widest bg-gradient-to-r from-stone-300 via-stone-400 to-stone-500 text-transparent bg-clip-text drop-shadow-lg'>COLLEGE</h4>
          </div>
          <div className=' p-1 w-[250px] h-[25px] flex bg-gradient-to-r from-stone-500 via-stone-500 to-stone-600  rounded-md gap-2'>
            <img className='w-[15px] h-[15px]' src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACgAAAAoCAYAAACM/rhtAAAACXBIWXMAAAsTAAALEwEAmpwYAAADQklEQVR4nO1YzUtUURS/GUUf9rGvRRBk26JltSn6WGUpQX9ABBkkDJaLhAa1gjTUQApyZJSwZiGSSdBmYNTJxT3nvnfvi6BNoENlUFALx6bwxpkxmbkz0nsztxjIH1x4PN457/fOPed3z3mMrWENhYjFYutdgKMKsVshvlIA8woxk125a7rX5XJ+hJ5l/wrJZHKzRGxVAJ8Uova1AOYVwDWy/avkJOfnFUDKNzEsXBJx1kNstE5Ma71OAdyUAEvlklO/SeZ83NFa19giV6MQn67yss8KccBFPOO6bp3jOFtp0bUUol4hRhTAl1Wi+cQKSQVwu8QLFiRix9uZme1/suec75AAnWRT4gM7K8+54oSfczk/GNgXwCEzf7PbDdBQFjmquKKCAJgTQuwqyyFjzHXd3UUkEWffxeObAjvLSomxreVErlQkJWK6wLcQLSwISFhNnaOcY5agzLwG+BhIzJdPiIJq9VMQfkGFY1a3x/lh3w4k4j2D4CNmGQpg0HjHXf/GdI7mGZPO2SYoOT9rEJz2T9DIP8dx9tkm6LpunZmHvo0lwPeC/PC8WtsEPc+rNSK4WNUEFeJCVW2x4nyvIWPv/RsjJguMhai3ThCgwYhgIohxl2EcsU4Q8aGRgz2+jalNN4WaxNUWOSHETon41TjuTgQ96uattkZ5UABhU2I45xtYENAMYSRxmg56ViFeO84BUyUUwI1yh6NZw1GKWiZWLfAQG4vmEICUjUhaw3K7bs4TaWqZ/BTOm6mpbdSquZwXbiuiHopEdGsodL0igjTY0IBTavDJtkwAg6STkvP9dDpwzrcIIfYogHMkJRLgWynb2MiIbgmF9K32dv2gv98CSYBOW2NndGDgR6i5WXeEw7q/r0+PDA8vvZyYuMJsqH9R4QRZACmK9tWmppPhtrb0/Z4e/Tga1S/Gx/XM5CR9/OWKSdKAQzMEaZfvqCF+ICnJbzp6u7tPDUUii8/HxnQykViJrgS4xGyAtp3adOqEJcA0ESZ9y+olEUJMKIBeOiE8z9tYysez0dHTk/H4opkCnhAXWbVA5v5AZIyo//QQL7BqgcpVfMb4c3GcVRNUrv3KVCW5/F8tLsCxlRtr+J/wCw0iqmO05VOvAAAAAElFTkSuQmCC" alt="search" />
            <input className='text-stone-50 text-sm font-semibold' placeholder='search' type="text" />
          </div>
        </div>
        <div className='flex items-center h-[8vh] w-full bg-gradient-to-r from-stone-700 via-stone-600 to-stone-800 '>
          <div className='flex w-[250px] items-center justify-center'>
            <h3 className="h-[100%] font-extrabold text-xl tracking-widest bg-gradient-to-r from-stone-400 via-stone-500 to-stone-200 text-transparent bg-clip-text drop-shadow-lg "> SANTAKH</h3>
          </div>
          <div className='w-[690px]  flex gap-10'>
            <h4 onClick={()=>setcategory("women")} className='font-extrabold text-sm tracking-widest bg-gradient-to-r from-stone-300 via-stone-400 to-stone-500 text-transparent bg-clip-text drop-shadow-lg'>WOMEN</h4>
            <h4 onClick={()=>setcategory("men")} className='font-extrabold text-sm tracking-widest bg-gradient-to-r from-stone-300 via-stone-400 to-stone-500 text-transparent bg-clip-text drop-shadow-lg'>MEN</h4>
            <h4 onClick={()=>setcategory("college")} className='font-extrabold text-sm tracking-widest bg-gradient-to-r from-stone-300 via-stone-400 to-stone-500 text-transparent bg-clip-text drop-shadow-lg'>COLLEGE</h4>
          </div>
          <div className=' p-1 w-[250px] h-[25px] flex bg-gradient-to-r from-stone-500 via-stone-500 to-stone-600  rounded-md gap-2'>
            <img className='w-[15px] h-[15px]' src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACgAAAAoCAYAAACM/rhtAAAACXBIWXMAAAsTAAALEwEAmpwYAAADQklEQVR4nO1YzUtUURS/GUUf9rGvRRBk26JltSn6WGUpQX9ABBkkDJaLhAa1gjTUQApyZJSwZiGSSdBmYNTJxT3nvnfvi6BNoENlUFALx6bwxpkxmbkz0nsztxjIH1x4PN457/fOPed3z3mMrWENhYjFYutdgKMKsVshvlIA8woxk125a7rX5XJ+hJ5l/wrJZHKzRGxVAJ8Uova1AOYVwDWy/avkJOfnFUDKNzEsXBJx1kNstE5Ma71OAdyUAEvlklO/SeZ83NFa19giV6MQn67yss8KccBFPOO6bp3jOFtp0bUUol4hRhTAl1Wi+cQKSQVwu8QLFiRix9uZme1/suec75AAnWRT4gM7K8+54oSfczk/GNgXwCEzf7PbDdBQFjmquKKCAJgTQuwqyyFjzHXd3UUkEWffxeObAjvLSomxreVErlQkJWK6wLcQLSwISFhNnaOcY5agzLwG+BhIzJdPiIJq9VMQfkGFY1a3x/lh3w4k4j2D4CNmGQpg0HjHXf/GdI7mGZPO2SYoOT9rEJz2T9DIP8dx9tkm6LpunZmHvo0lwPeC/PC8WtsEPc+rNSK4WNUEFeJCVW2x4nyvIWPv/RsjJguMhai3ThCgwYhgIohxl2EcsU4Q8aGRgz2+jalNN4WaxNUWOSHETon41TjuTgQ96uattkZ5UABhU2I45xtYENAMYSRxmg56ViFeO84BUyUUwI1yh6NZw1GKWiZWLfAQG4vmEICUjUhaw3K7bs4TaWqZ/BTOm6mpbdSquZwXbiuiHopEdGsodL0igjTY0IBTavDJtkwAg6STkvP9dDpwzrcIIfYogHMkJRLgWynb2MiIbgmF9K32dv2gv98CSYBOW2NndGDgR6i5WXeEw7q/r0+PDA8vvZyYuMJsqH9R4QRZACmK9tWmppPhtrb0/Z4e/Tga1S/Gx/XM5CR9/OWKSdKAQzMEaZfvqCF+ICnJbzp6u7tPDUUii8/HxnQykViJrgS4xGyAtp3adOqEJcA0ESZ9y+olEUJMKIBeOiE8z9tYysez0dHTk/H4opkCnhAXWbVA5v5AZIyo//QQL7BqgcpVfMb4c3GcVRNUrv3KVCW5/F8tLsCxlRtr+J/wCw0iqmO05VOvAAAAAElFTkSuQmCC" alt="search" />
            <input className='text-stone-50 text-sm font-semibold' placeholder='search' type="text" />
          </div>
        </div>
        <div className=' bg-gradient-to-r from-stone-200 via-stone-400 to-stone-600 h-[80vh] w-full flex '>
          <div style={{ backgroundImage: `url(${img5})`, backgroundPosition: "centre", backgroundSize: "100% 100%" }} className="relative h-[482px] w-full  flex items-center justify-center ">
            <h1
              className="font-serif text-6xl font-semibold tracking-[0.20em] uppercase bg-gradient-to-r from-stone-600 via-stone-600 to-stone-700 text-transparent bg-clip-text drop-shadow-lg relative"
              style={{
                WebkitTextStroke: "1px white",
                WebkitTextFillColor: "transparent"
              }}
            >
              Style <br /> in every strap
            </h1>
          </div>
        </div>
         {/* Grid of Products */}
      <div className="w-full  flex justify-center bg-gradient-to-r from-stone-200 via-stone-400 to-stone-600">
        <div className="w-full grid grid-cols-4 gap-x-[1px] gap-y-[30px] max-sm:grid-cols-2 max-md:grid-cols-3 max-lg:grid-cols-4 ">
          {products.map((product, index) => (
            <div key={index} className="relative  group w-full fade-in zoom-in" data-aos="zoom-in"
              data-aos-duration="1000"
              data-aos-delay={`${index * 200 + 200}`}
            >
              {/* Default Image */}
              <img
                src={product.Image}
                alt="default"
                className="w-full rounded-md aspect-[180/256] object-cover transition-opacity duration-300  z-0 relative"
              />

       
              <p className="mt-5 text-sm">{product.Name}</p>

              {/* Animated Price & CTA */}
              <div className="group overflow-hidden relative h-[25px]">
                <p className="absolute top-0 left-0 text-sm text-stone-700 font-bold transition-all duration-300 transform  group-hover:opacity-0">
                  {product.Price}
                </p>
                   <p className="absolute top-full left-0 text-stone-700 font-bold transition-all duration-300 transform group-hover:translate-y-[-100%] group-hover:opacity-100 text-sm">
                ADD TO CART
                </p>
              </div>

            </div>
          ))}

        </div>
      </div>


      </div>
    </>
  )
}

export default Userdashboard