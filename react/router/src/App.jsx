// npm i react-router-dom

import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "./pages/Home"
import About from "./pages/About"
import Service from "./pages/Service"
import Contact from "./pages/Contact"
import Navigation from "./pages/Navigation"
import AdminContact from "./pages/AdminContact"
import UserContact from "./pages/UserContact"

export default function App() {
  return (
    <BrowserRouter>

      <Navigation />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="chagan" element={<Service />} />
          <Route path="contact" element={<Contact />}>
            <Route path="/contact/admin" element={<AdminContact />} />
            <Route path="/contact/user" element={<UserContact />} />
          </Route>
        </Routes>
      </main>

      {/* <footer>THis is a footer</footer> */}

    </BrowserRouter>
  )
}