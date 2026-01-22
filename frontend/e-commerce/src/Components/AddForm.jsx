import React from 'react'
import {Formik , Form , Field , ErrorMessage} from "formik"
import * as Yup from "yup"
import { useState } from 'react'

const Schema = Yup.object({
    name:Yup.string().required("Name is required"),
    price:Yup.number().required("Price is required").typeError("Price must be a number").positive("Price must be greater than 0"),
    category:Yup.string().required("select a category"),
    image:Yup.mixed().required("Image is required").test('fileType',"only image files are allowed", (value)=> value && value.type.startsWith('image/'))
  })

const AddForm = ({setSuccessMsg,setErrorMsg}) => {

  const [preview, setPreview] = useState(null);


  return (
    <>
     <Formik
  initialValues={{ name: "", price: "", category: "", image: null }}
  validationSchema={Schema}
  onSubmit={async (values,{resetForm}) => {
  try {
    setSuccessMsg("");
    setErrorMsg("");

  const formData = new FormData();

  formData.append("name", values.name);
  formData.append("price", values.price);
  formData.append("category", values.category);
  formData.append("image", values.image);

  const res = await fetch("http://localhost:5001/api/products", {
    method: "POST",
    body: formData
  });

  const data = await res.json();

  if (!res.ok){
      throw new Error(data.message || "Something went wrong");
  }
  setSuccessMsg("Product added successfully");
  resetForm();

  setPreview(null);
  } catch (err) {
    setErrorMsg(err.message || "Failed to add product");
  }
}}
>
  {({ setFieldValue }) => (
    <Form className="mt-12 w-full flex justify-center">

      {/* PAGE GRID */}
      <div className="grid grid-cols-[400px_300px] gap-x-20 items-center">

        {/* FORM COLUMN */}
        <div className="space-y-6">

          {/* NAME */}
          <div>
            <label className="font-bold text-2xl">Name:</label>
            <Field
              name="name"
              className="w-full h-10 border-2 p-2 rounded focus:outline-none focus:border-indigo-400"
            />
            <ErrorMessage name="name">
              {msg => <div className="text-red-500 text-sm mt-1">{msg}</div>}
            </ErrorMessage>
          </div>

          {/* PRICE */}
          <div>
            <label className="font-bold text-2xl">Price:</label>
            <Field
              name="price"
              className="w-full h-10 border-2 p-2 rounded focus:outline-none focus:border-indigo-400"
            />
            <ErrorMessage name="price">
              {msg => <div className="text-red-500 text-sm mt-1">{msg}</div>}
            </ErrorMessage>
          </div>

          {/* CATEGORY */}
          <div>
            <label className="font-bold text-2xl">Category:</label>
            <Field
              as="select"
              name="category"
              className="w-full h-10 border-2 p-2 rounded focus:outline-none focus:border-indigo-400"
            >
              <option value="">Select category</option>
              <option value="electronics">Electronics</option>
              <option value="fashion">Fashion</option>
              <option value="beauty">Beauty & Personal Care</option>
              <option value="home-kitchen">Home & Kitchen</option>
              <option value="groceries">Groceries</option>
              <option value="sports">Sports & Fitness</option>
              <option value="books">Books & Stationery</option>
              <option value="toys">Toys & Baby</option>
              <option value="footwear">Footwear</option>
              <option value="accessories">Accessories</option>
            </Field>
            <ErrorMessage name="category">
              {msg => <div className="text-red-500 text-sm mt-1">{msg}</div>}
            </ErrorMessage>
          </div>

          {/* IMAGE INPUT */}
          <div>
            <label className="font-bold text-2xl">Image:</label>
            <input
              type="file"
              accept="image/*"
              className="mt-2 block w-full border-2 p-2 rounded
                         file:mr-4 file:py-2 file:px-4 file:rounded
                         file:border-0 file:bg-indigo-500 file:text-white
                         hover:file:bg-indigo-600"
              onChange={(e) => {
                const file = e.currentTarget.files[0];
                setFieldValue("image", file);
                if (file) {
                  setPreview(URL.createObjectURL(file));
                }
              }}
            />
            <ErrorMessage name="image">
              {msg => <div className="text-red-500 text-sm mt-1">{msg}</div>}
            </ErrorMessage>
          </div>

          {/* SUBMIT */}
          <button
            type="submit"
            className="px-6 py-2 bg-indigo-600 text-white font-semibold rounded hover:bg-indigo-700"
          >
            Submit
          </button>

        </div>

        {/* PREVIEW COLUMN */}
        <div className="flex justify-center items-center">
          {preview && (
            <img
              src={preview}
              alt="Preview"
              className="w-90 h-60 object-fill rounded border"
            />
          )}
        </div>

      </div>
    </Form>
  )}
</Formik>


    </>

  )
}

export default AddForm ;