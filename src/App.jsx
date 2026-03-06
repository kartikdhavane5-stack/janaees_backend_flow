import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';

// Super Admin Pages
import SuperAdminDashboard from './pages/superadmin/Dashboard';
import { AllOrders, AssignedOrders, OrderAssignment, CancellationApproval, RefundApproval, RefundInitiation } from './pages/superadmin/Orders';
import { ManufacturingOrders, EmbroideryOrders, CustomOrders, QCReview } from './pages/superadmin/Production';
import { PackPull, QCApproval, PackagingConfirmation, DispatchApproval, TrackingUpdates } from './pages/superadmin/Warehouse';
import { OrderReports, DepartmentReports, RefundReports } from './pages/superadmin/Reports';
import { RolePermissions, StatusConfiguration, SystemConfiguration } from './pages/superadmin/Settings';

// Master Pages
import ProductMaster from './pages/superadmin/master/ProductMaster';
import CategoryMaster from './pages/superadmin/master/CategoryMaster';
import SubCategoryMaster from './pages/superadmin/master/SubCategoryMaster';
import SizeMaster from './pages/superadmin/master/SizeMaster';
import ColorMaster from './pages/superadmin/master/ColorMaster';
import AssetsMaster from './pages/superadmin/master/AssetsMaster';
import AssetCategoryMaster from './pages/superadmin/master/AssetCategoryMaster';
import GradeSizeMapping from './pages/superadmin/master/GradeSizeMapping';
import SchoolMaster from './pages/superadmin/master/SchoolMaster';
import GradeMaster from './pages/superadmin/master/GradeMaster';
import MailboatMaster from './pages/superadmin/master/MailboatMaster';
import MailboatScheduleMaster from './pages/superadmin/master/MailboatScheduleMaster';
import SettlementMaster from './pages/superadmin/master/SettlementMaster';

// Admin Pages
import AdminDashboard from './pages/admin/Dashboard';

// Manager Pages
import ManufacturingManagerDashboard, { ManufacturingOrdersScreen, MeasurementConfirmation } from './pages/managers/ManufacturingManager';
import EmbroideryManagerDashboard, { EmbroideryOrdersScreen } from './pages/managers/EmbroideryManager';
import WarehouseManagerDashboard, { WarehouseOrdersScreen } from './pages/managers/WarehouseManager';

// Staff Pages
import ProductionStaffDashboard, { ProductionStaffOrders, UploadProof, UpdateProductionStatus } from './pages/staff/ProductionStaff';
import WarehouseStaffDashboard, { WarehouseStaffOrders, PackPullStaff, UpdateWarehouseStatus, PackagingConfirmationStaff } from './pages/staff/WarehouseStaff';

// CSR Pages
import CSRDashboard from './csr/pages/Dashboard';
import CSRAssignedOrders from './csr/pages/AssignedOrders';
import CSREscalations from './csr/pages/Escalations';
import CSRShipment from './csr/pages/Shipment';
import CSRAppointments from './csr/pages/Appointments';
import CSRQueue from './csr/pages/Queue';
import CSRDelivery from './csr/pages/Delivery';
import CSRMailboat from './csr/pages/Mailboat';
import CSRClientDetails from './csr/pages/ClientDetails';
import CSROrderManagement from './csr/pages/master/OrderManagement';
import CSREmbroideryManagement from './csr/pages/master/EmbroideryManagement';
import CSRManufacturingManagement from './csr/pages/master/ManufacturingManagement';
import CSRTBYBManagement from './csr/pages/master/TryBeforeBuyManagement';
import CSRFulfillmentManagement from './csr/pages/master/FulfillmentManagement';
import CSRRefundManagement from './csr/pages/master/RefundCancellationManagement';
import CSRAuditLogs from './csr/pages/master/AuditLogs';
import CSRMailboatSchedule from './csr/pages/MailboatSchedule';

function RoleSelector({ onSelect }) {
  const roles = [
    { id: 'superadmin', name: 'Super Admin', desc: 'Full System Access', color: '#EF4444' },
    { id: 'admin', name: 'Admin', desc: 'Operational Control', color: '#3B82F6' },
    { id: 'manufacturing-manager', name: 'Mfg Manager', desc: 'Dept Control', color: '#F59E0B' },
    { id: 'embroidery-manager', name: 'Emb Manager', desc: 'Dept Control', color: '#F59E0B' },
    { id: 'warehouse-manager', name: 'WH Manager', desc: 'Dept Control', color: '#F59E0B' },
    { id: 'production-staff', name: 'Prod Staff', desc: 'Execution Only', color: '#22C55E' },
    { id: 'warehouse-staff', name: 'WH Staff', desc: 'Execution Only', color: '#8B5CF6' },
  ];

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', padding: '40px 20px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <h1 style={{ marginBottom: 40, fontWeight: 800, color: 'var(--text-primary)' }}>Enterprise EOMS UI <span style={{ color: 'var(--primary)' }}>Design</span></h1>
      <div className="role-selector">
        {roles.map(role => (
          <div key={role.id} className="role-card" onClick={() => onSelect(role.id)} style={{ background: 'var(--bg-white)', borderColor: 'var(--border)' }}>
            <div className="role-icon" style={{ background: role.color, color: 'white', fontWeight: 700 }}>{role.name[0]}</div>
            <h3 style={{ color: 'var(--text-primary)' }}>{role.name}</h3>
            <p style={{ color: 'var(--text-secondary)' }}>{role.desc}</p>
            <button className="btn btn-primary btn-sm" style={{ marginTop: 12, background: role.color, borderColor: role.color }}>Enter Dashboard</button>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 40, maxWidth: 600, textAlign: 'center' }}>
        <p style={{ color: 'var(--text-tertiary)', lineHeight: 1.6 }}>Note: This is a <strong>Role-Based UI Design Only</strong>. No backend logic is required. All data is dummy. Use the cards above to switch between different role perspectives.</p>
      </div>
    </div>
  );
}

export default function App() {
  const initRoleFromPath = () => {
    const p = window.location.pathname;
    if (p.startsWith('/superadmin')) return 'superadmin';
    if (p.startsWith('/admin')) return 'admin';
    if (p.startsWith('/manufacturing-manager')) return 'manufacturing-manager';
    if (p.startsWith('/embroidery-manager')) return 'embroidery-manager';
    if (p.startsWith('/warehouse-manager')) return 'warehouse-manager';
    if (p.startsWith('/production-staff')) return 'production-staff';
    if (p.startsWith('/warehouse-staff')) return 'warehouse-staff';
    if (p.startsWith('/csr-agent')) return 'csr-agent';
    return 'superadmin';
  };
  const [currentRole, setCurrentRole] = useState(initRoleFromPath());
  const [theme, setTheme] = useState('light');

  React.useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');

  if (!currentRole) {
    return <RoleSelector onSelect={setCurrentRole} />;
  }

  const roleRoutes = {
    superadmin: (
      <Route path="/" element={<Layout role="superadmin" theme={theme} onThemeToggle={toggleTheme} />}>
        <Route index element={<SuperAdminDashboard />} />
        <Route path="superadmin" element={<SuperAdminDashboard />} />
        <Route path="superadmin/master/product" element={<ProductMaster />} />
        <Route path="superadmin/master/category" element={<CategoryMaster />} />
        <Route path="superadmin/master/sub-category" element={<SubCategoryMaster />} />
        <Route path="superadmin/master/size" element={<SizeMaster />} />
        <Route path="superadmin/master/color" element={<ColorMaster />} />
        <Route path="superadmin/master/assets" element={<AssetsMaster />} />
        <Route path="superadmin/master/asset-category" element={<AssetCategoryMaster />} />
        <Route path="superadmin/master/grade-size-mapping" element={<GradeSizeMapping />} />
        <Route path="superadmin/master/mailboat" element={<MailboatMaster />} />
        <Route path="superadmin/master/mailboat-schedule" element={<MailboatScheduleMaster />} />
        <Route path="superadmin/master/settlement" element={<SettlementMaster />} />
        <Route path="superadmin/master/school" element={<SchoolMaster />} />
        <Route path="superadmin/master/grade" element={<GradeMaster />} />
        <Route path="superadmin/orders" element={<AllOrders />} />
        <Route path="superadmin/orders/assigned" element={<AssignedOrders />} />
        <Route path="superadmin/orders/assignment" element={<OrderAssignment />} />
        <Route path="superadmin/orders/cancellation" element={<CancellationApproval />} />
        <Route path="superadmin/orders/refund-approval" element={<RefundApproval />} />
        <Route path="superadmin/orders/refund-initiation" element={<RefundInitiation />} />
        <Route path="superadmin/production/manufacturing" element={<ManufacturingOrders />} />
        <Route path="superadmin/production/embroidery" element={<EmbroideryOrders />} />
        <Route path="superadmin/production/custom" element={<CustomOrders />} />
        <Route path="superadmin/production/qc" element={<QCReview />} />
        <Route path="superadmin/warehouse/pack-pull" element={<PackPull />} />
        <Route path="superadmin/warehouse/qc" element={<QCApproval />} />
        <Route path="superadmin/warehouse/packaging" element={<PackagingConfirmation />} />
        <Route path="superadmin/warehouse/dispatch" element={<DispatchApproval />} />
        <Route path="superadmin/warehouse/tracking" element={<TrackingUpdates />} />
        <Route path="superadmin/reports/orders" element={<OrderReports />} />
        <Route path="superadmin/reports/departments" element={<DepartmentReports />} />
        <Route path="superadmin/reports/refunds" element={<RefundReports />} />
        <Route path="superadmin/settings/permissions" element={<RolePermissions />} />
        <Route path="superadmin/settings/status" element={<StatusConfiguration />} />
        <Route path="superadmin/settings/system" element={<SystemConfiguration />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Route>
    ),
    admin: (
      <Route path="/" element={<Layout role="admin" theme={theme} onThemeToggle={toggleTheme} />}>
        <Route index element={<AdminDashboard />} />
        <Route path="admin" element={<AdminDashboard />} />
        <Route path="admin/orders" element={<AllOrders />} />
        <Route path="admin/orders/assign" element={<OrderAssignment />} />
        <Route path="admin/orders/refund" element={<RefundInitiation />} />
        <Route path="admin/production/manufacturing" element={<ManufacturingOrders />} />
        <Route path="admin/production/embroidery" element={<EmbroideryOrders />} />
        <Route path="admin/production/qc" element={<QCReview />} />
        <Route path="admin/warehouse/pack-pull" element={<PackPull />} />
        <Route path="admin/warehouse/dispatch" element={<DispatchApproval />} />
        <Route path="admin/warehouse/tracking" element={<TrackingUpdates />} />
        <Route path="admin/reports" element={<OrderReports />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Route>
    ),
    'manufacturing-manager': (
      <Route path="/" element={<Layout role="manufacturing-manager" theme={theme} onThemeToggle={toggleTheme} />}>
        <Route index element={<ManufacturingManagerDashboard />} />
        <Route path="manufacturing-manager/orders" element={<ManufacturingOrdersScreen />} />
        <Route path="manufacturing-manager/measurement" element={<MeasurementConfirmation />} />
        <Route path="manufacturing-manager/production-start" element={<UpdateProductionStatus />} />
        <Route path="manufacturing-manager/qc" element={<QCReview />} />
        <Route path="manufacturing-manager/report" element={<DepartmentReports />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Route>
    ),
    'embroidery-manager': (
      <Route path="/" element={<Layout role="embroidery-manager" theme={theme} onThemeToggle={toggleTheme} />}>
        <Route index element={<EmbroideryManagerDashboard />} />
        <Route path="embroidery-manager/orders" element={<EmbroideryOrdersScreen />} />
        <Route path="embroidery-manager/digitization" element={<UpdateProductionStatus />} />
        <Route path="embroidery-manager/qc" element={<QCReview />} />
        <Route path="embroidery-manager/report" element={<DepartmentReports />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Route>
    ),
    'warehouse-manager': (
      <Route path="/" element={<Layout role="warehouse-manager" theme={theme} onThemeToggle={toggleTheme} />}>
        <Route index element={<WarehouseManagerDashboard />} />
        <Route path="warehouse-manager/orders" element={<WarehouseOrdersScreen />} />
        <Route path="warehouse-manager/pack-pull" element={<PackPull />} />
        <Route path="warehouse-manager/qc" element={<QCApproval />} />
        <Route path="warehouse-manager/packaging" element={<PackagingConfirmation />} />
        <Route path="warehouse-manager/dispatch" element={<DispatchApproval />} />
        <Route path="warehouse-manager/tracking" element={<TrackingUpdates />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Route>
    ),
    'production-staff': (
      <Route path="/" element={<Layout role="production-staff" theme={theme} onThemeToggle={toggleTheme} />}>
        <Route index element={<ProductionStaffDashboard />} />
        <Route path="production-staff/orders" element={<ProductionStaffOrders />} />
        <Route path="production-staff/detail" element={<ProductionStaffOrders />} />
        <Route path="production-staff/upload" element={<UploadProof />} />
        <Route path="production-staff/status" element={<UpdateProductionStatus />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Route>
    ),
    'warehouse-staff': (
      <Route path="/" element={<Layout role="warehouse-staff" theme={theme} onThemeToggle={toggleTheme} />}>
        <Route index element={<WarehouseStaffDashboard />} />
        <Route path="warehouse-staff/orders" element={<WarehouseStaffOrders />} />
        <Route path="warehouse-staff/pack-pull" element={<PackPullStaff />} />
        <Route path="warehouse-staff/status" element={<UpdateWarehouseStatus />} />
        <Route path="warehouse-staff/packaging" element={<PackagingConfirmationStaff />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Route>
    ),
    'csr-agent': (
      <Route path="/" element={<Layout role="csr-agent" theme={theme} onThemeToggle={toggleTheme} />}>
        <Route index element={<CSRDashboard />} />
        <Route path="csr-agent" element={<CSRDashboard />} />
        <Route path="csr-agent/appointments" element={<CSRAppointments />} />
        <Route path="csr-agent/queue" element={<CSRQueue />} />
        <Route path="csr-agent/delivery" element={<CSRDelivery />} />
        <Route path="csr-agent/mailboat" element={<CSRMailboat />} />
        <Route path="csr-agent/mailboat/schedule" element={<CSRMailboatSchedule />} />
        <Route path="csr-agent/assigned" element={<CSRAssignedOrders />} />
        <Route path="csr-agent/client/:name" element={<CSRClientDetails />} />
        <Route path="csr-agent/escalation" element={<CSREscalations />} />
        <Route path="csr-agent/shipment" element={<CSRShipment />} />
        <Route path="csr-agent/master/orders" element={<CSROrderManagement />} />
        <Route path="csr-agent/master/embroidery" element={<CSREmbroideryManagement />} />
        <Route path="csr-agent/master/manufacturing" element={<CSRManufacturingManagement />} />
        <Route path="csr-agent/master/tbyb" element={<CSRTBYBManagement />} />
        <Route path="csr-agent/master/fulfillment" element={<CSRFulfillmentManagement />} />
        <Route path="csr-agent/master/refunds" element={<CSRRefundManagement />} />
        <Route path="csr-agent/master/audit" element={<CSRAuditLogs />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Route>
    ),
  };


  return (
    <BrowserRouter>
      <Routes>
        {React.cloneElement(roleRoutes[currentRole], {
          element: React.cloneElement(roleRoutes[currentRole].props.element, {
            onRoleChange: setCurrentRole,
            currentRole
          })
        })}
        <Route path="*" element={<div style={{ padding: 40, textAlign: 'center' }}>Session expired or invalid. Please refresh the page and select a role.</div>} />
      </Routes>
    </BrowserRouter>
  );
}
