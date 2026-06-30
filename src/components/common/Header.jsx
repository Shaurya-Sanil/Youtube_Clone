import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../../hooks/useTheme';
import { useNotification } from '../../hooks/useNotification';
import '../../styles/header.css';

export default function Header({ onMenuClick }) {
    const { theme, toggleTheme } = useTheme();
    const { notification, showNotification } = useNotification();

    const handleThemeToggle = () => {
        const newTheme = toggleTheme();
        showNotification(`Switched to ${newTheme} mode!`);
    };

    const [query, setQuery] = useState('');
    const [showSearchError, setShowSearchError] = useState(false);
    const searchInputRef = useRef(null);

    const handleSearch = () => {
        if (query.trim()) {
            showNotification(`🔍 Searching for: "${query.trim()}"`);
            setQuery('');
        } else {
            searchInputRef.current?.focus();
            setShowSearchError(true);
            setTimeout(() => setShowSearchError(false), 2000);
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    };

    const handleUploadClick = () => {
        showNotification('Sign in to create content.');
    };

    const handleNotificationClick = () => {
        showNotification('Sign in to get notifications');
    };

    return (
        <>
            <header className="header">
                <div className="left-section">
                    <img className="hamburger-menu" src="icons/hamburger-menu.svg" alt="menu" role="button" aria-label="Toggle sidebar" onClick={onMenuClick} />
                    <Link to="/">
                        <img className="youtube-logo" src="icons/youtube-logo.svg" alt="YouTube" />
                    </Link>
                </div>
                <div className="middle-section">
                    <input
                        ref={searchInputRef}
                        className="search-bar"
                        type="text"
                        placeholder="Search"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        onKeyDown={handleKeyDown}
                        style={showSearchError ? { borderColor: '#ff0000' } : undefined}
                    />
                    <button className="search-button" onClick={handleSearch} aria-label="Search">
                        <img className="search-icon" src="icons/search.svg" alt="search" />
                        <div className="tooltip">Search</div>
                    </button>
                    <button className="voice-search-button" aria-label="Search with your voice">
                        <img className="voice-search-icon" src="icons/voice-search-icon.svg" alt="voice" />
                        <div className="tooltip">Search with your voice</div>
                    </button>
                </div>
                <div className="right-section">
                    <button id="theme-toggle" onClick={handleThemeToggle} aria-label="Toggle dark mode">
                        {theme === 'dark' ? '☀️' : '🌙'}
                    </button>
                    <div className="upload-icon-container" onClick={handleUploadClick}>
                        <img className="upload-icon" src="icons/upload.svg" alt="upload" />
                        <div className="tooltip">Create</div>
                    </div>
                    <img className="youtube-apps-icon" src="icons/youtube-apps.svg" alt="apps" />
                    <div className="notifications-icon-container" onClick={handleNotificationClick}>
                        <img className="notifications-icon" src="icons/notifications.svg" alt="notifications" />
                        <div className="notifications-count">3</div>
                    </div>
                    <img className="current-user-picture" src="channel-pictures/youtube_user.png" alt="user" />
                </div>
            </header>

            {notification && (
                <div className="custom-notification show">
                    {notification}
                </div>
            )}
        </>
    );
}
