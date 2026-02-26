import { NavLink } from 'react-router-dom';

export default function Navbar () {
  return (
    <nav className="">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/products">Products</NavLink>
        <NavLink to="/about">About Us</NavLink>
    </nav>
  );
}