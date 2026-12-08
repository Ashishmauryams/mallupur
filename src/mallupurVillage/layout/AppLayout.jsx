
import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import "./AppLayout.scss";
import Breadcrumb from "../Breadcrumb/Breadcrumb";
import Footer from "../footer/Footer";
import AppHeader from "./AppHeader";
import { useAuth } from "../../contextApi/AuthContext";
import ChatbotAI from "../ChatbotAI/ChatbotAI";

function AppLayout() {
    const [collapsed, setCollapsed] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    const { user } = useAuth();

    const role = user?.role;


    const toggleSidebar = () => {
        if (window.innerWidth <= 768) {
            setMobileOpen((prev) => !prev);
        } else {
            setCollapsed((prev) => !prev);
        }
    };

    return (
        <div
            className={`app-layout ${collapsed ? "sidebar-collapsed" : ""} ${mobileOpen ? "mobile-sidebar-open" : ""
                }`}
        >

            <AppHeader mobileOpen={mobileOpen} toggleSidebar={toggleSidebar} />

            {/* 2. App Body (Sidebar + Scrollable Main Content & Footer Area) */}
            <div className="app-body">
                <Sidebar
                    collapsed={collapsed}
                    onNavigate={() => setMobileOpen(false)}
                    userRole={role}
                />

                {mobileOpen && (
                    <button
                        className="sidebar-overlay"
                        aria-label="Close sidebar"
                        onClick={() => setMobileOpen(false)}
                    />
                )}

                {/* Main Content & Footer dono is scrollable wrapper me rahenge */}
                <div className="main-content-wrapper">
                    <main className="app-main">
                        <Breadcrumb />
                        <Outlet />
                    </main>
                    <Footer />
                    <ChatbotAI/>
                </div>
            </div>
        </div>
    );
}

export default AppLayout;
