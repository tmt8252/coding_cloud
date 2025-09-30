import React from 'react'
import Home from './pages/Home'
import Cart from './pages/Cart'
import Navigation from './pages/Navigation'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
const App = () => {
  return (
    <>
      <BrowserRouter>
      <Navigation />
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='cart' element={<Cart />} />
          </Routes>
      </BrowserRouter>
    </>

  )
}

export default App