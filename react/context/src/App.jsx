import React, { createContext, useState } from 'react'
import { Products } from './components/Products'
import Home from './components/Home'
import Cart from './components/Cart'
import Singleproduct from './components/Singleproduct'
import { Routes, Route, useNavigate } from 'react-router-dom'
import Navigation from './components/Navigation'
export const ProductsContext = createContext()

const App = () => {
  let [products, setProducts] = useState(Products)
  let [singlepage, setSinglePage] = useState({})
  let navigate = useNavigate()
  let [cartarr, setCartArr] = useState([])


  const singleProductHandler = (id) => {
    let obj = products.find((x) => x.id == id)
    setSinglePage(obj)
    navigate('singleproduct')

  }
  const Add = (id) => {
    let obj = products.find((x) => x.id == id)
    //! trying to correct the mistake of adding same product multiple times
    //  do {
    //    setCartArr([...cartarr, obj])
    // }while(obj.id == id)
    // if (obj.id == id) {
    // }
    // if (obj.id > 1) {
    //   let i = 1
    //   console.log(i++);
    // }
    setCartArr([...cartarr, obj])
    

  }
  const remove = (id) => {
    const updatedCart = cartarr.filter((x) => x.id !== id);
    setCartArr(updatedCart);
  }
  return (
    <>

      <ProductsContext.Provider value={{ products, singleProductHandler, singlepage, Add, cartarr, remove }}>
        <Navigation />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='singleproduct' element={<Singleproduct />} />
          <Route path='cart' element={<Cart />} />
        </Routes>

      </ProductsContext.Provider>
    </>
  )
}

export default App