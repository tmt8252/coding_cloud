import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './components/Home';
import Navigation from './components/Navigation';
import MyUseRef from './components/MyUseRef';
import MyProps from './components/MyProps';
import MyUseState from './components/MyUseState';
export default function App() {

  return (

    <BrowserRouter>
      <Navigation />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path='useRef' element={<MyUseRef />} />
          <Route path='props' element={<MyProps />} />
          <Route path='useState' element={<MyUseState />} />
        </Routes>

      </main>
    </BrowserRouter>

  )
}
 