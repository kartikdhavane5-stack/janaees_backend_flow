import { Search, Bell, Menu, Sun, Moon } from 'lucide-react';

export default function Header({ title, breadcrumb, onMenuToggle, theme, onThemeToggle, currentRole, onRoleChange }) {
    return (
        <header className="top-header">
            <div className="header-left">
                <button className="menu-toggle-btn" onClick={onMenuToggle}>
                    <Menu size={20} />
                </button>
                <div>
                    <h1>{title}</h1>
                    {breadcrumb && (
                        <div className="header-breadcrumb">
                            {breadcrumb.map((item, i) => (
                                <React.Fragment key={i}>
                                    {i > 0 && <span>/</span>}
                                    {item.link ? <a href={item.link}>{item.label}</a> : <span>{item.label}</span>}
                                </React.Fragment>
                            ))}
                        </div>
                    )}
                </div>
            </div>
            <div className="header-right">
                <div className="header-search">
                    <Search size={16} />
                    <input placeholder="Quick search... (⌘K)" />
                </div>
                <div className="role-switcher-inline">
                    <span className="role-switcher-inline-label">Switch:</span>
                    <select
                        value={currentRole}
                        onChange={(e) => onRoleChange?.(e.target.value)}
                        className="role-switcher-inline-select"
                    >
                        <option value="superadmin">Super Admin</option>
                        <option value="admin">Admin</option>
                        <option value="manufacturing-manager">Manufacturing Manager</option>
                        <option value="embroidery-manager">Embroidery Manager</option>
                        <option value="warehouse-manager">Warehouse Manager</option>
                        <option value="production-staff">Production Staff</option>
                        <option value="warehouse-staff">Warehouse Staff</option>
                        <option value="csr-agent">CSR Agent</option>
                    </select>
                </div>
                <button className="notification-btn" onClick={onThemeToggle} title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}>
                    {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
                </button>
                <button className="notification-btn" onClick={() => window.dispatchEvent(new CustomEvent('csr:toggleAssignedReminder'))}>
                    <Bell size={18} />
                    <span className="notification-dot" />
                </button>
            </div>
        </header>
    );
}
