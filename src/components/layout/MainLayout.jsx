import React, { useState, useEffect } from 'react';
import Header from '../common/Header';
import Sidebar from '../common/Sidebar';

export default function MainLayout({ children }) {
    const [sidebarClosed, setSidebarClosed] = useState(false);

    // general.css shifts the page content using a class on <body>
    useEffect(() => {
        document.body.classList.toggle('sidebar-closed', sidebarClosed);
    }, [sidebarClosed]);

    return (
        <>
            <Header onMenuClick={() => setSidebarClosed((closed) => !closed)} />
            <Sidebar closed={sidebarClosed} />
            {children}
        </>
    );
}
