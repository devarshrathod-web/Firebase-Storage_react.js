import Home from "../component/Home"
import Product from "../component/Product"
import AddProduct from "../component/AddProduct"
 import { Routes, Route } from "react-router-dom"
import Privetpag from "../component/Privetpag"
import Login from "../component/Login"

                      

function AllRoutes () {
  return (
<>
   <Routes> 
       <Route path='/home' element={<Home/>}></Route>
      <Route path="/product" element={<Product/>}></Route>
        <Route path="/addproduct" element={<Privetpag><AddProduct/></Privetpag>}></Route>
         <Route path="/Login" element={<Login/>}></Route>
          
   </Routes>
</>
  )
}

export default AllRoutes