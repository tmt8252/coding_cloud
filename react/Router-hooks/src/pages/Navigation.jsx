import { useContext } from "react";
import { NavLink } from "react-router-dom";
import { AppContext } from "../App";

export default function Navigation() {
  
  const { heading } = useContext(AppContext)
  return (
    <nav>
      <div>
        <h3 className="Logo">{heading}</h3>
      </div>

      <ul>
        <li>
          <NavLink to={"/"}>Home</NavLink>
        </li>
        <li>
          <NavLink to={"MyUseState"}>useState</NavLink>
        </li>
        <li>
          <NavLink to={"MyUseEffect"}>useEffect</NavLink>
        </li>
        <li>
          <NavLink to={"MyUseRef"}>MyUseRef</NavLink>
        </li>
      </ul>
    </nav>
  );
}
