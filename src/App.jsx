
import { createBrowserRouter, RouterProvider } from 'react-router'
import './App.css'
import { Layout } from './components/Layout'
import { Home } from './pages/Home'
import { Products } from './pages/Products'
import { Cart } from './pages/Cart'
import { CartProvider } from './components/context/CartContext'

const myRouter=createBrowserRouter([{
  path:'/',
  element:<Layout/>,
  children:[
    {index:true,element:<Home/>},
    {path:'products',element:<Products/>},
    {path:'products/:categId',element:<Products/>},
    {path:'cart',element:<Cart/>},
  ]
}])

function App() {

  return(
   <CartProvider> 
    <RouterProvider router={myRouter}/>
   </CartProvider>
  ) 
}

export default App
