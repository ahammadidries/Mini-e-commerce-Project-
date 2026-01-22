import React from 'react'
import { useNavigate } from 'react-router-dom';
import { useState , useEffect } from 'react';
import AddForm from './AddForm'

const AddProduct = () => {
  const navigate = useNavigate();
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
  if (successMsg || errorMsg) {
    const timer = setTimeout(() => {
      setSuccessMsg("");
      setErrorMsg("");
    }, 3000);

    return () => clearTimeout(timer);
  }
}, [successMsg, errorMsg]);

  return (
    <>
          <nav className='w-full h-15 bg-gray-100 flex justify-start items-center sticky top-0 z-50' >
              <h2 className='text-3xl font-bold mx-15 ml-15'>Mini Store</h2>
          <button
              className="inline-block w-35 text-center px-1 py-1 text-white rounded-md bg-violet-700 mx-7"
               onClick={()=> navigate('/products')}>Back to Products
          </button>
          </nav>
        <h2 className='text-3xl font-bold mx-15 ml-25 mt-12'>Add Product</h2>

        <AddForm successMsg = {successMsg} setSuccessMsg = {setSuccessMsg} errorMsg = {errorMsg} setErrorMsg = {setErrorMsg} />

        {successMsg && (
        <p className="text-green-600 font-semibold">
          {successMsg}
        </p>
        )}

        {errorMsg && (
        <p className="text-red-600 font-semibold">
          {errorMsg}
        </p>
        )}


    </>
  )
}

export default AddProduct