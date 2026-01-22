import React from 'react'
import {useNavigate} from "react-router-dom"

const Navbar = () => {

    const navigate = useNavigate();


  return (
    <>
    <nav className='w-full h-15 bg-gray-100 flex justify-start items-center sticky top-0 z-50' >
        <h2 className='text-3xl font-bold mx-15 ml-15'>Mini Store</h2>
    <button
        className="inline-block w-35 text-center px-1 py-1 text-white rounded-md bg-violet-700 mx-7"
        href="" onClick={()=> navigate('/add-product')}> + Add Products
    </button>
    </nav>
</>
  )
}

export default Navbar