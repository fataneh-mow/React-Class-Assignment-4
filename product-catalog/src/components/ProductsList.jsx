import products from "../data/products";
import { useNavigate } from "react-router-dom";

export default function ProductsList() {
    const navigate = useNavigate();

    function handleNavigateToProductsDetails (id) {
        navigate(`/products/${id}`)
    }

    return (
        <ul className="grid md:grid-cols-2 gap-4 my-6">
        {products.map(product => (
            <li
            key={product.id}
            className="p-4 rounded-md bg-blue-50 hover:shadow-md transition ease-out duration-150"
            >
            <div>
                <h2 className="text-lg font-semibold text-blue-800">
                    {product.name}
                </h2>

                <p className="text-gray-600 text-sm my-1">
                    {product.description}
                </p>

                <p className="font-medium text-blue-600">
                    ${product.price}
                </p>

                <p className="text-xs text-gray-500">
                    Category: {product.category}
                </p>
            </div>
            <div className="flex my-4 items-center justify-center">
                <button
                    onClick={() => handleNavigateToProductsDetails(product.id)} 
                    type="button"
                    className="cursor-pointer bg-blue-900 text-white px-3 py-1 rounded-md shadow-md hover:bg-blue-800"
                >
                    View
                </button>
            </div>
            </li>
        ))}
        </ul>
    );
}