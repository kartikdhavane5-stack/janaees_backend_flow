import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';

const pageTitles = {
    '/superadmin': 'Enterprise Dashboard',
    '/admin': 'Operations Dashboard',
    '/manufacturing-manager': 'Manufacturing Dashboard',
    '/embroidery-manager': 'Embroidery Dashboard',
    '/warehouse-manager': 'Warehouse Dashboard',
    '/production-staff': 'My Dashboard',
    '/warehouse-staff': 'My Dashboard',
};

export default function Layout({ role, theme, onThemeToggle, currentRole, onRoleChange }) {
    const location = useLocation();
    const [sidebarOpen, setSidebarOpen] = React.useState(false);

    const pathParts = location.pathname.split('/').filter(Boolean);
    const lastPart = pathParts[pathParts.length - 1] || '';
    const decodedLast = lastPart ? decodeURIComponent(lastPart) : '';
    const title = pageTitles[location.pathname]
        || decodedLast.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())
        || 'Dashboard';

    // Close sidebar on route change on mobile
    React.useEffect(() => {
        setSidebarOpen(false);
    }, [location.pathname]);

    return (
        <div className={`app-layout ${sidebarOpen ? 'sidebar-open' : ''}`}>
            <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)} />
            <Sidebar role={role} isOpen={sidebarOpen} />
            <Header
                title={title}
                onMenuToggle={() => setSidebarOpen(!sidebarOpen)}
                theme={theme}
                onThemeToggle={onThemeToggle}
                currentRole={currentRole}
                onRoleChange={onRoleChange}
            />
            <main className="main-content">
                <div className="page-container">
                    <Outlet />
                </div>
            </main>
        </div>
    );
}
