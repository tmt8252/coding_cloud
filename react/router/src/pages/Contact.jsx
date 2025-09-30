import { NavLink, Outlet } from "react-router-dom";

export default function Contact() {
  return (
    <>
      <ul>
        <li><NavLink to="https://react.dev/reference/react" target="_blank">React</NavLink></li>
        <li><NavLink to={'/contact/admin'}>Admin</NavLink></li>
        <li><NavLink to={'/contact/user'}>User</NavLink></li>
      </ul>

      <h1>This is a contact page</h1>
      <Outlet />
    </>
  )
}