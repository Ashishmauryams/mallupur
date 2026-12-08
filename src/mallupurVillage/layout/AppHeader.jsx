
import React, { useEffect, useRef, useState } from 'react';
import './style/appHeader.scss';
import { useAuth } from "../../contextApi/AuthContext";
import { ChevronDown, Menu, X, User, } from 'lucide-react';
import ThemeToggleBtn from '../themes/ThemeToggle';
import { useUser } from '../../contextApi/UserContext';
import Loader from '../reuseableCopmonent/loader/Loader';
import NotificationBell from '../NotificationBell/NotificationBell';
import { useNavigate } from 'react-router-dom';

const AppHeader = ({ toggleSidebar, mobileOpen }) => {
    const { user, logout } = useAuth();
    const { renderImageSource, loading } = useUser();
    const [showDropdown, setShowDropdown] = useState(false);

    const navigate = useNavigate();

    const dropdownRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setShowDropdown(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    return (
        <header className="app-header">
            <button
                type="button"
                className="sidebar-toggle"
                onClick={toggleSidebar}
                aria-label="Toggle sidebar"
            >
                {mobileOpen ? <X /> : <Menu />}
            </button>

            <div className="header-brand">
                <strong>Mallupur</strong>
                <span>Village Portal</span>
            </div>

            <div className="header-search">
                <input
                    type="search"
                    placeholder="Search services, schemes, projects..."
                />
            </div>

            <div
                className="header-user center_1"
                style={{ position: 'relative' }}
                ref={dropdownRef}
            >
                <div className="notification">
                    <NotificationBell />
                </div>

                <div
                    className="center_1"
                    onClick={() => setShowDropdown(!showDropdown)}
                    style={{ cursor: 'pointer' }}
                >
                    {loading ? <Loader /> : <img src={renderImageSource()} alt="image" />}
                    <div className="user">
                        <h6>{user?.fullName}</h6>
                        <p>{user?.role}</p>
                    </div>
                    <div>
                        <ChevronDown
                            color='var(--text-secondary)'
                            style={{
                                transform: showDropdown ? 'rotate(180deg)' : 'rotate(0deg)',
                                transition: 'transform 0.2s'
                            }}
                        />
                    </div>
                </div>

                {showDropdown && (
                    <div
                        className="profile-dropdown-menu"
                        style={{
                            position: 'absolute',
                            top: '100%',
                            right: '50px',
                            background: 'var(--bg-primary)',
                            color: 'var(--text-primary)',
                            border: '1px solid var(--border)',
                            borderRadius: '8px',
                            boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                            width: '180px',
                            zIndex: 1000,
                            padding: '8px 0',
                            marginTop: '10px'
                        }}
                    >
                        <div
                            onClick={() => { navigate('/profile'); setShowDropdown(false); }}
                            style={{ padding: '10px 16px', display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', fontSize: '14px' }}
                            className="dropdown-item"
                        >
                            <User size={16} /> My Profile
                        </div>
                        {/* <div
                            onClick={() => { navigate('/settings'); setShowDropdown(false); }}
                            style={{ padding: '10px 16px', display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', fontSize: '14px' }}
                            className="dropdown-item"
                        >
                            <Settings size={16} /> Settings
                        </div>
                        <hr style={{ border: '0', borderTop: '1px solid var(--border-color, #eee)', margin: '4px 0' }} />
                        <div
                            onClick={() => {
                                // logout(); 
                                setShowDropdown(false);
                            }}
                            style={{ padding: '10px 16px', display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', fontSize: '14px', color: '#e74c3c' }}
                            className="dropdown-item"
                        >
                            <LogOut size={16} /> Logout
                        </div> */}
                    </div>
                )}

                <ThemeToggleBtn />
            </div>
        </header>
    );
};

export default AppHeader;