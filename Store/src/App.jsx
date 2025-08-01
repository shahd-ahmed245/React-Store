import Home from "./Component/Home/Home"
import Navbar from "./Component/Navbar/Navbar"
import ProductDetails from "./Component/ProductDetails/ProductDetails"
import Products from "./Component/Products/Products"
import Layout from "./Component/Layout/Layout"
import NotFound from "./Component/NotFound/NotFound"
import {
  createBrowserRouter,
  RouterProvider
} from "react-router-dom";

function App() {
    const routes =createBrowserRouter([
    {
      path: "/", element: <Layout/>, children:[
    { path: "", element: <Home /> },
    {path: "/home" , element: <Home/>},
    {path:"/products", element:<Products/>},
    {path:"/product/:id", element:<ProductDetails/>},
    {path:"*", element: <NotFound/>},
  ],},
])

  return (
    <>
      <RouterProvider router={routes} />
    </>
  )
}

export default App
