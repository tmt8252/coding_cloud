import { NavLink } from "react-router-dom";

export default function Navigation() {
  return (
    <nav>
      <div>
        <h3 className="Logo">Logo</h3>
      </div>

      <ul>
        <li><NavLink to={'/'}>Home</NavLink></li>
        <li><NavLink to={'about'}>About</NavLink></li>
        <li><NavLink to={'chagan'}>Service</NavLink></li>
        <li><NavLink to={'contact'}>Contact</NavLink></li>
      </ul>
    </nav>
  )
}