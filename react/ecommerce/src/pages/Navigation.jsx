import { NavLink } from "react-router-dom";

export default function Navigation() {
  
  return (
    <nav>
      <div>
        <h3 className="Logo">LOGO</h3>
      </div>

      <ul>
        <li>
          <NavLink to={"/"}>Home</NavLink>
        </li>
        <li>
          <NavLink to={"cart"}>Cart</NavLink>
        </li>
      </ul>
    </nav>
  );
}
