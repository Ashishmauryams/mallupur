

import React, { useState, useEffect, useRef } from 'react';
import './NotificationBell.scss';
import { getMarkAllAsRead, getMarkAsRead, getNotifications, getUnreadCount } from '../../api/apiService';
import { useNavigate } from 'react-router';

const isNotificationRead = (notif) =>
    Boolean(notif?.read || notif?.isRead || notif?.status === 'READ');

const NotificationBell = () => {
    const [notifications, setNotifications] = useState([]);
    const [unreadCount, setUnreadCount] = useState(0);
    const [isOpen, setIsOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const dropdownRef = useRef(null);
    const navigate = useNavigate();

    const fetchUnreadCount = async () => {
        try {
            const response = await getUnreadCount();
            const count =
                typeof response.data === 'number'
                    ? response.data
                    : response.data?.count ?? 0;
            setUnreadCount(count);
        } catch (error) {
            console.error('Unread count fetch karne me error:', error);
        }
    };

    const fetchNotifications = async () => {
        setLoading(true);
        try {
            const response = await getNotifications();
            const rawList = Array?.isArray(response?.data)
                ? response?.data
                : response?.data?.notifications ?? [];

            // Read notifications hide karne ke liye client-side safety filter
            const unreadOnly = rawList.filter((item) => !isNotificationRead(item));
            setNotifications(unreadOnly);
        } catch (error) {
            console.error('Notifications fetch karne me error:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUnreadCount();

        const interval = setInterval(() => {
            fetchUnreadCount();
        }, 15000);

        return () => clearInterval(interval);
    }, []);

    const handleToggle = () => {
        if (!isOpen) {
            fetchNotifications();
            fetchUnreadCount();
        }
        setIsOpen((prev) => !prev);
    };

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleItemClick = async (notif) => {
        if (isNotificationRead(notif)) return;

        try {
            await getMarkAsRead(notif.id);

            // Read hone ke baad item ko list se hata dein
            setNotifications((prev) => prev?.filter((item) => item?.id !== notif?.id));
            setUnreadCount((prev) => Math?.max(0, prev - 1));
            navigate(`/news/details/${notif?.newsId}`);
            setIsOpen(false);

        } catch (error) {
            console.error('Mark as read error:', error);
        }
    };

    const handleMarkAllRead = async () => {
        try {
            const resp = await getMarkAllAsRead();
            console.log('response', resp);

            // Saare notifications list se clear
            setNotifications([]);
            setUnreadCount(0);
            setIsOpen(false);
        } catch (error) {
            console.error('Mark all read error:', error);
        }
    };

    const formatDate = (dateString) => {
        if (!dateString) return '';
        const date = new Date(dateString);
        return date.toLocaleString('hi-IN', {
            day: 'numeric',
            month: 'short',
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    return (
        <div className="notification-wrapper" ref={dropdownRef}>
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
                        ) : notifications?.length === 0 ? (
                            <div className="empty-state">No notifications yet</div>
                        ) : (
                            notifications?.map((notif) => (
                                <div
                                    key={notif?.id}
                                    className="notification-item unread"
                                    onClick={() => handleItemClick(notif)}
                                >
                                    <div className="notif-indicator"></div>
                                    <div className="notif-body">
                                        <div className="notif-title">{notif?.title || 'New Announcement'}</div>
                                        <div className="notif-message">{notif?.message || notif?.content}</div>
                                        <div className="notif-time">{formatDate(notif?.createdAt || notif?.timestamp)}</div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default NotificationBell;