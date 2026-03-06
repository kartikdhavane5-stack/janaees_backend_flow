import React from 'react';
import { PageHeader } from '../../components/SharedComponents';
import { Shield, Cog, List, Save } from 'lucide-react';
import { rolePermissions, statusConfigs } from '../../data/dummyData';

export function RolePermissions() {
    return (
        <>
            <PageHeader title="Role Permissions Matrix" subtitle="Configure system-wide access controls for each role" actions={
                <button className="btn btn-primary"><Save size={16} /> Save Changes</button>
            } />
            <div className="card">
                <div style={{ overflowX: 'auto' }}>
                    <table className="permission-matrix">
                        <thead>
                            <tr>
                                <th>Feature / Module</th>
                                <th>Super Admin</th>
                                <th>Admin</th>
                                <th>Manager</th>
                                <th>Production</th>
                                <th>Warehouse</th>
                            </tr>
                        </thead>
                        <tbody>
                            {rolePermissions.map((perm, i) => (
                                <tr key={i}>
                                    <td>{perm.feature}</td>
                                    <td><div className={`toggle ${perm.superAdmin ? 'active' : ''}`}></div></td>
                                    <td><div className={`toggle ${perm.admin ? 'active' : ''}`}></div></td>
                                    <td><div className={`toggle ${perm.manager ? 'active' : ''}`}></div></td>
                                    <td><div className={`toggle ${perm.production ? 'active' : ''}`}></div></td>
                                    <td><div className={`toggle ${perm.warehouse ? 'active' : ''}`}></div></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    );
}

export function StatusConfiguration() {
    return (
        <>
            <PageHeader title="Status Configuration" subtitle="Define and order order lifecycle statuses" />
            <div className="card">
                <div className="card-body">
                    <div style={{ display: 'grid', gap: '16px' }}>
                        {statusConfigs.map(status => (
                            <div key={status.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px', border: '1px solid var(--border)', borderRadius: '8px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                    <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: status.color }}></div>
                                    <span style={{ fontWeight: 500 }}>{status.name}</span>
                                </div>
                                <div style={{ display: 'flex', gap: '8px' }}>
                                    <button className="btn btn-ghost btn-sm">Edit</button>
                                    <div className={`toggle ${status.active ? 'active' : ''}`}></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
}

export function SystemConfiguration() {
    return (
        <>
            <PageHeader title="System Configuration" subtitle="General system settings and global variables" />
            <div className="card">
                <div className="card-body">
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                        <div className="form-group">
                            <label className="form-label">System Name</label>
                            <input className="form-input" defaultValue="Janaee EOMS" />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Support Email</label>
                            <input className="form-input" defaultValue="support@janaee.com" />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Auto-assign Orders</label>
                            <div className="toggle active"></div>
                        </div>
                        <div className="form-group">
                            <label className="form-label">Enable SMS Notifications</label>
                            <div className="toggle"></div>
                        </div>
                    </div>
                </div>
                <div className="card-footer">
                    <button className="btn btn-primary">Save Config</button>
                </div>
            </div>
        </>
    );
}
