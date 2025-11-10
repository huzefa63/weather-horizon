import { Outlet } from "react-router-dom"
import AppNav from "../components/AppNav"
import styles from './AppLayout.module.css'
import boat from '../assets/bg-boat.jpg'
import bgStormySky from '../assets/weather-2.jpg'

function AppLayout() {
    return (
        <div style={{backgroundImage:`url(${bgStormySky})`}} className="flex bg-cover">
            <AppNav />
            <div className={`bg-[#111527]/30 relative h-screen overflow-y-auto  flex-grow text-white text-5xl text-center ${styles.scroll}`}>
                <Outlet />
            </div>
        </div>
    )
}

export default AppLayout