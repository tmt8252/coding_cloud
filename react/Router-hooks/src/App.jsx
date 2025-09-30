// npm i react-router-dom

import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Navigation from "./pages/Navigation";
import MyUseState from "./pages/MyUseState";
import MyUseEffect from "./pages/MyUseEffect";
import MyUseRef from "./pages/MyUseRef";
import { createContext } from "react";

export const AppContext = createContext()

export default function App() {

  const title = "Hello World!"

  const heading = "Logo"

  return (
    <BrowserRouter>
      <AppContext.Provider value={{title, heading}}>
        <Navigation />

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="MyUseState" element={<MyUseState />} />
            <Route path="MyUseEffect" element={<MyUseEffect />} />
            <Route path="MyUseRef" element={<MyUseRef />} />
          </Routes>
        </main>

        {/* <footer>THis is a footer</footer> */}
      </AppContext.Provider>
    </BrowserRouter>
  );
}
