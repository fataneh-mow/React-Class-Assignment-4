import { Outlet } from "react-router-dom";

export default function ProductsLayout () {
    return (
        <div>
            <h1>Products</h1>
            <p>This is description</p>
            <main>
                <Outlet></Outlet>
            </main>
        </div>
    )
}