import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
      
      <h1 className="text-6xl font-bold text-blue-900 mb-4">
        404
      </h1>

      <h2 className="text-2xl font-semibold text-gray-800 mb-2">
        Page Not Found
      </h2>

      <p className="text-gray-600 mb-6">
        Sorry, the page you are looking for does not exist.
      </p>

      <div className="flex gap-4">
        <Link
          to="/"
          className="bg-blue-900 text-white px-4 py-2 rounded-md hover:bg-blue-800 transition"
        >
          Go Home
        </Link>

        <Link
          to="/products"
          className="border border-blue-900 text-blue-900 px-4 py-2 rounded-md hover:bg-blue-100 transition"
        >
          View Products
        </Link>
      </div>

    </div>
  );
}