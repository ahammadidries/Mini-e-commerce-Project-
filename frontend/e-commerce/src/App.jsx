import {createBrowserRouter} from "react-router-dom"
import { RouterProvider } from "react-router-dom"
import Navbar from './Components/Navbar'
import Products from './Components/Products'
import NotFound from "./Components/NotFound"
import AddProduct from "./Components/AddProduct"
import ProductView from "./Pages/ProductDetails"
import ProductDetails from "./Pages/ProductDetails"

function App() {
 
  const router = createBrowserRouter(
    [
      {path :'/', element: <Products/>},
      {path :'/products', element: <Products/>},
      {path :'/add-product', element: <AddProduct/>},
      {path :'/product/:id',element: <ProductDetails/>},
      {path: '*', element: <NotFound/>}

    ]
  )

  return (
      <RouterProvider router={router}/>
  )
}

export default App
