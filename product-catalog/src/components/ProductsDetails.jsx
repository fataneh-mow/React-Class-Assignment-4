import { useNavigate, useParams } from "react-router-dom";
import products from "../data/products";
import { IoIosArrowBack } from "react-icons/io";

export default function ProductDetails() {
    const navigate = useNavigate();
    const { productId } = useParams();

    console.log("productId:", productId);
    console.log("products:", products);

    const product = products.find(
        p => p.id === Number(productId)
    );

    function handleNavigateBack (e) {
        e.preventDefault();
        navigate(-1)
    }

    if (!product) {
        return (
            <div className="">
                <button 
                    onClick={handleNavigateBack}
                    className="flex items-center mb-1 text-blue-500">
                    <IoIosArrowBack></IoIosArrowBack> Back
                </button>
                <p className="text-red-800 font-semibold text-center my-5">
                    Product not found!
                </p>
            </div>
        );
    }

    return (
        <div className="bg-white p-6 rounded-md shadow-md">
            <button 
                onClick={handleNavigateBack}
                className="flex items-center mb-1 text-blue-500">
                <IoIosArrowBack></IoIosArrowBack> Back
            </button>
            <div className="mx-5">
                <div>
                    <h2 className="flex items-center text-2xl font-bold text-blue-900 mb-4">
                        {product.name}
                    </h2>
                    <p className="text-gray-700 mb-3">
                        {product.description}
                    </p>

                    <p className="text-lg font-semibold text-blue-700">
                        Price: ${product.price}
                    </p>

                    <p className="text-sm text-gray-500 mt-2">
                        Category: {product.category}
                    </p>
                </div>
            </div>
        </div>
    );
}