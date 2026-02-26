import { Outlet } from "react-router-dom";

export default function ProductsLayout () {
    return (
        <div>
            <div className="bg-blue-200 my-12 mx-12 px-4 py-2 rounded-md shadow-md">
                <div className="my-4">
                    <h1 className="text-xl font-semibold text-blue-900">Products</h1>
                    <p className="text-md text-blue-500 my-1">Here you can explore different products!</p>
                </div>
                <main>
                    <Outlet></Outlet>
                </main>
            </div>
        </div>
    )
}