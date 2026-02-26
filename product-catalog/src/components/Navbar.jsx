import { NavLink } from 'react-router-dom';

export default function Navbar () {
  return (
    <nav className="flex items-center justify-center gap-4 p-4 bg-blue-900 text-blue-50 text-lg shadow-md">
        <NavLink to="/"
            className={({ isActive }) =>
                isActive
                ? "text-blue-600  bg-white px-2 py-1 rounded-md font-semibold"
                : "text-blue-50 px-2 py-1"
            }
        > Home </NavLink>
        <NavLink to="/products"
            className={({ isActive }) =>
                isActive
                ? "text-blue-600 bg-white px-2 py-1 rounded-md font-semibold"
                : "text-blue-50 px-2 py-1"
            }
        >Products</NavLink>
    </nav>
  );
}