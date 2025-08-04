import { Outlet } from "react-router-dom"
import AppNav from "../components/AppNav"
import styles from './AppLayout.module.css'
function AppLayout() {
    return (
        <div className="flex">
            <AppNav />
            <div className={`bg-[#111527] relative h-screen overflow-y-auto  flex-grow text-white text-5xl text-center ${styles.scroll}`}>
                <Outlet />
            </div>
        </div>
    )
}

export default AppLayout