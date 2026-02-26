import { useNavigate } from "react-router-dom"

export default function Home () {
    const navigate = useNavigate();

    function handleNavigateToProducts () {
        navigate("/products")
    }

    return (
        <div>
            <div className="bg-blue-200 my-12 mx-12 px-4 py-2 rounded-md shadow-md">
                <div className="my-4 text-center">
                    <h1 className="text-xl font-semibold text-blue-900">Welcome to Product Catalog!</h1>
                    <p className="text-md text-blue-500 my-1">Here you can explore different products!</p>
                </div>

                <div className="flex items-center justify-center my-4">
                    <button 
                        type="button"
                        onClick={handleNavigateToProducts}
                        className="cursor-pointer bg-blue-900 text-white px-3 py-1 rounded-md shadow-md"
                    >
                        Explore
                    </button>
                </div>

            </div>
        </div>
    )
}