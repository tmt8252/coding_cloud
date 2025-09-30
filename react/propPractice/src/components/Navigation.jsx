import React from 'react'
import { NavLink } from 'react-router-dom'

const Navigation = () => {

    return (
      <nav>
        <div>
          <h3 className="Logo">Logo</h3>
        </div>
  
        <ul>
          <li>
            <NavLink to={"/"}>Home</NavLink>
          </li>
          <li>
            <NavLink to={"useRef"}>useRef</NavLink>
          </li>
          <li>
            <NavLink to={'props'}>Props</NavLink>
          </li>
          <li>
            <NavLink to={'useState'}>UseState</NavLink>
          </li>
        </ul>
      </nav>
  )
}

export default Navigation