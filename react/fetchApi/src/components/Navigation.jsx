import { NavLink } from "react-router-dom";

export default function Navigation() {
    return (
        <>
            <nav>
                <div>
                    <h3 className="logo">Logo</h3>
                </div>

                <ul>
                    <li><NavLink to={'/'}>Api</NavLink></li>
                    <li><NavLink to={'Cart'}>Cart</NavLink></li>
                    <li><NavLink to={'form'}>form</NavLink></li>
                </ul>
            </nav>
        </>
    )
}