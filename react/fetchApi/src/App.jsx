import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Api from './components/Api'
import Cart from './components/Cart'
import Navigation from './components/Navigation'
import Form from './components/Form'

export default function App() {
  return (

    <BrowserRouter>
      <Navigation />
      <main>
        <Routes>
          <Route path='/' element={<Api />} />
          <Route path='Cart' element={<Cart />} />
          <Route path='form' element={<Form />} />
        </Routes>
      </main>
    </BrowserRouter>

  )
}