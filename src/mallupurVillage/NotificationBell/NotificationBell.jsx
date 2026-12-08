// src/components/NotificationBell.jsx
import React, { useState, useEffect, useRef } from 'react';
import './NotificationBell.scss'; // ya CSS
import { getMarkAllAsRead, getMarkAsRead, getNotifications, getUnreadCount } from '../../api/apiService';

const NotificationBell = () => {
    const [notifications, setNotifications] = useState([]);
    const [unreadCount, setUnreadCount] = useState(0);
    const [isOpen, setIsOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const dropdownRef = useRef(null);

    // 1. Initial Unread Count Fetching & Polling (har 10-15 sec me sync ke liye)
    const fetchUnreadCount = async () => {
        try {
            const response = await getUnreadCount();
            // backend agar integer bhejta hai ya object { count: X }
            setUnreadCount(typeof response.data === 'number' ? response.data : response.data.count || 0);
        } catch (error) {
            console.error("Unread count fetch karne me error:", error);
        }
    };

    // 2. All Notifications Fetching
    const fetchNotifications = async () => {
        setLoading(true);
        try {
            const response = await getNotifications();
            setNotifications(response.data || []);
        } catch (error) {
            console.error("Notifications fetch karne me error:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUnreadCount();

        // Browser open hone par regular interval pe fetch kar sakte hain (Polling)
        const interval = setInterval(() => {
            fetchUnreadCount();
        }, 15000); // Har 15 seconds me check karega

        return () => clearInterval(interval);
    }, []);

    // Dropdown Toggle handling
    const handleToggle = () => {
        if (!isOpen) {
            fetchNotifications();
            fetchUnreadCount();
        }
        setIsOpen(!isOpen);
    };

    // Outside click handler dropdown close karne ke liye
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // 3. Mark Single Notification as Read
    const handleItemClick = async (notif) => {
        if (!notif.read && !notif.isRead) {
            try {
                await getMarkAsRead(notif.id);

                // Local state update
                setNotifications(prev =>
                    prev.map(item => item.id === notif.id ? { ...item, read: true, isRead: true } : item)
                );
                setUnreadCount(prev => Math.max(0, prev - 1));
            } catch (error) {
                console.error("Mark as read error:", error);
            }
        }
    };

    // 4. Mark All Notifications as Read
    const handleMarkAllRead = async () => {
        try {
            await getMarkAllAsRead();

            // Update UI locally
            setNotifications(prev => prev.map(item => ({ ...item, read: true, isRead: true })));
            setUnreadCount(0);
        } catch (error) {
            console.error("Mark all read error:", error);
        }
    };

    // Helper date formatter
    const formatDate = (dateString) => {
        if (!dateString) return '';
        const date = new Date(dateString);
        return date.toLocaleString('hi-IN', {
            day: 'numeric',
            month: 'short',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    return (
        <div className="notification-wrapper" ref={dropdownRef}>
            {/* Bell Icon & Badge */}
            <button className="bell-btn" onClick={handleToggle} aria-label="Notifications">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
                    <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
                </svg>

                {unreadCount > 0 && (
                    <span className="badge">
                        {unreadCount > 99 ? '99+' : unreadCount}
                    </span>
                )}
            </button>

            {/* Notifications Dropdown Panel */}
            {isOpen && (
                <div className="notification-dropdown">
                    <div className="dropdown-header">
                        <h3>Notifications</h3>
                        {unreadCount > 0 && (
                            <button className="mark-all-btn" onClick={handleMarkAllRead}>
                                Mark all as read
                            </button>
                        )}
                    </div>

                    <div className="dropdown-content">
                        {loading ? (
                            <div className="loading-state">Loading notifications...</div>
                        ) : notifications.length === 0 ? (
                            <div className="empty-state">No notifications yet</div>
                        ) : (
                            notifications.map((notif) => {
                                const isRead = notif.read || notif.isRead || notif.status === 'READ';
                                return (
                                    <div
                                        key={notif.id}
                                        className={`notification-item ${!isRead ? 'unread' : 'read'}`}
                                        onClick={() => handleItemClick(notif)}
                                    >
                                        <div className="notif-indicator"></div>
                                        <div className="notif-body">
                                            <div className="notif-title">{notif.title || 'New Announcement'}</div>
                                            <div className="notif-message">{notif.message || notif.content}</div>
                                            <div className="notif-time">{formatDate(notif.createdAt || notif.timestamp)}</div>
                                        </div>
                                    </div>
                                );
                            })
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default NotificationBell;