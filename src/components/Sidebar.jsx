import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, ChevronRight, LayoutDashboard, ShoppingCart, Factory, Warehouse, BarChart3, Settings, Package, ClipboardCheck, Truck, Users, FileText, Shield, Cog, CheckSquare, Upload, ListOrdered, AlertTriangle, Calendar, Ship } from 'lucide-react';
import brandLogo from '../assets/janaeeslogo.jpg';

const sidebarConfigs = {
    superadmin: {
        logo: 'SA',
        logoBg: '#313237',
        role: 'Super Admin',
        userName: 'System Administrator',
        sections: [
            {
                title: 'MAIN', items: [
                    { icon: LayoutDashboard, label: 'Dashboard', path: '/superadmin' },
                ]
            },
            {
                title: 'MASTER', items: [
                    {
                        icon: ClipboardCheck, label: 'Master Management', path: '/superadmin/master', submenu: [
                            { label: 'Product', path: '/superadmin/master/product' },
                            { label: 'Category', path: '/superadmin/master/category' },
                            { label: 'Sub-Category', path: '/superadmin/master/sub-category' },
                            { label: 'Size', path: '/superadmin/master/size' },
                            { label: 'Color', path: '/superadmin/master/color' },
                            { label: 'Janaees Assets', path: '/superadmin/master/assets' },
                            { label: 'Genaees Asset Category', path: '/superadmin/master/asset-category' },
                            { label: 'Grade & Size Mapping', path: '/superadmin/master/grade-size-mapping' },
                            { label: 'Mailboat Master', path: '/superadmin/master/mailboat' },
                            { label: 'Mailboat Schedule', path: '/superadmin/master/mailboat-schedule' },
                            { label: 'Settlement Master', path: '/superadmin/master/settlement' },
                            { label: 'School', path: '/superadmin/master/school' },
                            { label: 'Grade', path: '/superadmin/master/grade' },
                        ]
                    },
                ]
            },
            {
                title: 'ORDERS', items: [
                    {
                        icon: ShoppingCart, label: 'Orders', path: '/superadmin/orders', badge: 12, submenu: [
                            { label: 'All Orders', path: '/superadmin/orders' },
                            { label: 'Assigned Orders', path: '/superadmin/orders/assigned' },
                            { label: 'Order Assignment', path: '/superadmin/orders/assignment' },
                            { label: 'Cancellation Approval', path: '/superadmin/orders/cancellation' },
                            { label: 'Refund Approval', path: '/superadmin/orders/refund-approval' },
                            { label: 'Refund Initiation', path: '/superadmin/orders/refund-initiation' },
                        ]
                    },
                ]
            },
            {
                title: 'PRODUCTION', items: [
                    {
                        icon: Factory, label: 'Production', path: '/superadmin/production', submenu: [
                            { label: 'Manufacturing', path: '/superadmin/production/manufacturing' },
                            { label: 'Embroidery', path: '/superadmin/production/embroidery' },
                            { label: 'Custom Orders', path: '/superadmin/production/custom' },
                            { label: 'QC Review', path: '/superadmin/production/qc' },
                        ]
                    },
                ]
            },
            {
                title: 'WAREHOUSE', items: [
                    {
                        icon: Warehouse, label: 'Warehouse', path: '/superadmin/warehouse', submenu: [
                            { label: 'Pack & Pull', path: '/superadmin/warehouse/pack-pull' },
                            { label: 'QC Approval', path: '/superadmin/warehouse/qc' },
                            { label: 'Packaging', path: '/superadmin/warehouse/packaging' },
                            { label: 'Dispatch Approval', path: '/superadmin/warehouse/dispatch' },
                            { label: 'Tracking Updates', path: '/superadmin/warehouse/tracking' },
                        ]
                    },
                ]
            },
            {
                title: 'ANALYTICS', items: [
                    {
                        icon: BarChart3, label: 'Reports', path: '/superadmin/reports', submenu: [
                            { label: 'Order Reports', path: '/superadmin/reports/orders' },
                            { label: 'Department Reports', path: '/superadmin/reports/departments' },
                            { label: 'Refund Reports', path: '/superadmin/reports/refunds' },
                        ]
                    },
                ]
            },
            {
                title: 'SYSTEM', items: [
                    {
                        icon: Settings, label: 'System Settings', path: '/superadmin/settings', submenu: [
                            { label: 'Role Permissions', path: '/superadmin/settings/permissions' },
                            { label: 'Status Config', path: '/superadmin/settings/status' },
                            { label: 'System Config', path: '/superadmin/settings/system' },
                        ]
                    },
                ]
            },
        ]
    },
    admin: {
        logo: 'AD',
        logoBg: '#313237',
        role: 'Admin',
        userName: 'Operations Manager',
        sections: [
            {
                title: 'MAIN', items: [
                    { icon: LayoutDashboard, label: 'Dashboard', path: '/admin' },
                ]
            },
            {
                title: 'ORDERS', items: [
                    {
                        icon: ShoppingCart, label: 'Orders', path: '/admin/orders', badge: 8, submenu: [
                            { label: 'All Orders', path: '/admin/orders' },
                            { label: 'Assign Orders', path: '/admin/orders/assign' },
                            { label: 'Refund Initiation', path: '/admin/orders/refund' },
                        ]
                    },
                ]
            },
            {
                title: 'PRODUCTION', items: [
                    {
                        icon: Factory, label: 'Production', path: '/admin/production', submenu: [
                            { label: 'Manufacturing', path: '/admin/production/manufacturing' },
                            { label: 'Embroidery', path: '/admin/production/embroidery' },
                            { label: 'QC Review', path: '/admin/production/qc' },
                        ]
                    },
                ]
            },
            {
                title: 'WAREHOUSE', items: [
                    {
                        icon: Warehouse, label: 'Warehouse', path: '/admin/warehouse', submenu: [
                            { label: 'Pack & Pull', path: '/admin/warehouse/pack-pull' },
                            { label: 'Dispatch Approval', path: '/admin/warehouse/dispatch' },
                            { label: 'Tracking Update', path: '/admin/warehouse/tracking' },
                        ]
                    },
                ]
            },
            {
                title: 'ANALYTICS', items: [
                    { icon: BarChart3, label: 'Reports', path: '/admin/reports' },
                ]
            },
        ]
    },
    'manufacturing-manager': {
        logo: 'MM',
        logoBg: '#313237',
        role: 'Manufacturing Manager',
        userName: 'Ali Hassan',
        sections: [
            {
                title: 'MAIN', items: [
                    { icon: LayoutDashboard, label: 'Dashboard', path: '/manufacturing-manager' },
                ]
            },
            {
                title: 'MANAGEMENT', items: [
                    { icon: ListOrdered, label: 'Assigned Orders', path: '/manufacturing-manager/orders', badge: 5 },
                    { icon: ClipboardCheck, label: 'Measurement Confirmation', path: '/manufacturing-manager/measurement' },
                    { icon: Factory, label: 'Production Start', path: '/manufacturing-manager/production-start' },
                    { icon: Cog, label: 'Production Execution', path: '/manufacturing-manager/production-execution' },
                    { icon: CheckSquare, label: 'QC Approval', path: '/manufacturing-manager/qc' },
                    { icon: Users, label: 'Fitting Check', path: '/manufacturing-manager/fitting' },
                ]
            },
            {
                title: 'ANALYTICS', items: [
                    { icon: BarChart3, label: 'Manufacturing Report', path: '/manufacturing-manager/report' },
                ]
            },
        ]
    },
    'embroidery-manager': {
        logo: 'EM',
        logoBg: '#313237',
        role: 'Embroidery Manager',
        userName: 'Fatima Khan',
        sections: [
            {
                title: 'MAIN', items: [
                    { icon: LayoutDashboard, label: 'Dashboard', path: '/embroidery-manager' },
                ]
            },
            {
                title: 'MANAGEMENT', items: [
                    { icon: ListOrdered, label: 'Assigned Orders', path: '/embroidery-manager/orders', badge: 4 },
                    { icon: FileText, label: 'Digitization Check', path: '/embroidery-manager/digitization' },
                    { icon: Users, label: 'Assign Operator', path: '/embroidery-manager/assign-operator' },
                    { icon: Factory, label: 'Production Start', path: '/embroidery-manager/production-start' },
                    { icon: CheckSquare, label: 'QC Approval', path: '/embroidery-manager/qc' },
                    { icon: Package, label: 'Packaging Confirmation', path: '/embroidery-manager/packaging' },
                ]
            },
            {
                title: 'ANALYTICS', items: [
                    { icon: BarChart3, label: 'Embroidery Report', path: '/embroidery-manager/report' },
                ]
            },
        ]
    },
    'warehouse-manager': {
        logo: 'WM',
        logoBg: '#313237',
        role: 'Warehouse Manager',
        userName: 'Omar Saeed',
        sections: [
            {
                title: 'MAIN', items: [
                    { icon: LayoutDashboard, label: 'Dashboard', path: '/warehouse-manager' },
                ]
            },
            {
                title: 'MANAGEMENT', items: [
                    { icon: ListOrdered, label: 'Assigned Orders', path: '/warehouse-manager/orders', badge: 6 },
                    { icon: Package, label: 'Pack & Pull', path: '/warehouse-manager/pack-pull' },
                    { icon: CheckSquare, label: 'QC Approval', path: '/warehouse-manager/qc' },
                    { icon: ClipboardCheck, label: 'Packaging Confirmation', path: '/warehouse-manager/packaging' },
                    { icon: Truck, label: 'Dispatch Approval', path: '/warehouse-manager/dispatch' },
                    { icon: FileText, label: 'Tracking Update', path: '/warehouse-manager/tracking' },
                ]
            },
        ]
    },
    'production-staff': {
        logo: 'PS',
        logoBg: '#313237',
        role: 'Production Staff',
        userName: 'Khalid Mohammed',
        sections: [
            {
                title: 'MAIN', items: [
                    { icon: LayoutDashboard, label: 'My Dashboard', path: '/production-staff' },
                ]
            },
            {
                title: 'WORK', items: [
                    { icon: ListOrdered, label: 'My Orders', path: '/production-staff/orders', badge: 3 },
                    { icon: Factory, label: 'Production Detail', path: '/production-staff/detail' },
                    { icon: Upload, label: 'Upload Proof', path: '/production-staff/upload' },
                    { icon: ClipboardCheck, label: 'Update Status', path: '/production-staff/status' },
                ]
            },
        ]
    },
    'warehouse-staff': {
        logo: 'WS',
        logoBg: '#313237',
        role: 'Warehouse Staff',
        userName: 'Rashid Ahmed',
        sections: [
            {
                title: 'MAIN', items: [
                    { icon: LayoutDashboard, label: 'My Dashboard', path: '/warehouse-staff' },
                ]
            },
            {
                title: 'WORK', items: [
                    { icon: ListOrdered, label: 'Assigned Orders', path: '/warehouse-staff/orders', badge: 4 },
                    { icon: Package, label: 'Pack & Pull', path: '/warehouse-staff/pack-pull' },
                    { icon: ClipboardCheck, label: 'Update Status', path: '/warehouse-staff/status' },
                    { icon: CheckSquare, label: 'Packaging Confirmation', path: '/warehouse-staff/packaging' },
                ]
            },
        ]
    },
    'csr-agent': {
        logo: 'CS',
        logoBg: '#313237',
        role: 'CSR Agent',
        userName: 'Customer Service',
        sections: [
            {
                title: 'MAIN', items: [
                    { icon: LayoutDashboard, label: 'Dashboard', path: '/csr-agent' },
                ]
            },
            {
                title: 'MANAGEMENT', items: [
                    { icon: Calendar, label: 'Appointments', path: '/csr-agent/appointments' },
                    { icon: Users, label: 'Virtual Queue', path: '/csr-agent/queue' },
                    { icon: Truck, label: 'Delivery', path: '/csr-agent/delivery' },
                    { icon: ListOrdered, label: 'Assigned', path: '/csr-agent/assigned', badge: 12 },
                    { icon: AlertTriangle, label: 'Escalation', path: '/csr-agent/escalation', badge: 3 },
                    { icon: Truck, label: 'Shipment', path: '/csr-agent/shipment', badge: 8 },
                    { icon: Ship, label: 'Mailboat', path: '/csr-agent/mailboat' },
                ]
            },
        ]
    }
};

export default function Sidebar({ role }) {
    const config = sidebarConfigs[role];
    const location = useLocation();
    const [openMenus, setOpenMenus] = useState({});

    const toggleMenu = (label) => {
        setOpenMenus(prev => ({ ...prev, [label]: !prev[label] }));
    };

    if (!config) return null;

    return (
        <div className="sidebar">
            <div className="sidebar-header">
                <img src={brandLogo} alt="Janaees" style={{ width: 36, height: 36, borderRadius: 6, objectFit: 'cover', marginRight: 12 }} />
                <div>
                    <div className="sidebar-title">EOMS</div>
                    <div className="sidebar-subtitle">{config.role}</div>
                </div>
            </div>

            <nav className="sidebar-nav">
                {config.sections.map((section, si) => (
                    <div className="sidebar-section" key={si}>
                        {section.items.map((item, ii) => {
                            const Icon = item.icon;
                            const hasSubmenu = item.submenu && item.submenu.length > 0;
                            const isOpen = openMenus[item.label];
                            const isActive = location.pathname === item.path || (hasSubmenu && item.submenu.some(s => location.pathname === s.path));

                            return (
                                <div key={ii}>
                                    {hasSubmenu ? (
                                        <div className={`sidebar-link ${isActive ? 'active' : ''}`} onClick={() => toggleMenu(item.label)}>
                                            <Icon />
                                            <span>{item.label}</span>
                                            {item.badge && <span className="badge-count">{item.badge}</span>}
                                            {isOpen ? <ChevronDown size={14} style={{ marginLeft: 'auto' }} /> : <ChevronRight size={14} style={{ marginLeft: item.badge ? '8px' : 'auto' }} />}
                                        </div>
                                    ) : (
                                        <NavLink to={item.path} className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`} end>
                                            <Icon />
                                            <span>{item.label}</span>
                                            {item.badge && <span className="badge-count">{item.badge}</span>}
                                        </NavLink>
                                    )}
                                    {hasSubmenu && isOpen && (
                                        <div className="sidebar-submenu">
                                            {item.submenu.map((sub, si) => (
                                                <NavLink key={si} to={sub.path} className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`} end>
                                                    <span>{sub.label}</span>
                                                </NavLink>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                ))}
            </nav>

            <div className="sidebar-footer">
                <div className="sidebar-user">
                    <div className="sidebar-avatar">{config.userName.split(' ').map(n => n[0]).join('')}</div>
                    <div className="sidebar-user-info">
                        <div className="sidebar-user-name">{config.userName}</div>
                        <div className="sidebar-user-role">{config.role}</div>
                    </div>
                </div>
            </div>
        </div>
    );
}
