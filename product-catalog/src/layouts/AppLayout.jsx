import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import "../index.css"
import Footer from "../components/Footer";

export default function AppLayout () {
    return (
        <div className="min-h-screen flex flex-col">
            <Navbar></Navbar>
            <main className="flex-grow">
                <Outlet />
            </main>
            <Footer></Footer>     
        </div>
    )
}