import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function AppLayout () {
    return (
        <div>
            <Navbar></Navbar>
            <main>
                <Outlet />
            </main>
                    
        </div>
    )
}