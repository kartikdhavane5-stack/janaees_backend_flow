import React, { useMemo, useState } from 'react';
import { AlertTriangle } from 'lucide-react';
import { PageHeader, DataTable } from '../../components/SharedComponents';
import { orders } from '../data/mockData';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function CSREscalations() {
  const [priorityFilter, setPriorityFilter] = useState<string>('all');
  const data = useMemo(() => orders.filter(o => o.status === 'Escalated'), []);

  const priorities = [
    { label: 'High', value: 2 },
    { label: 'Medium', value: 3 },
    { label: 'Low', value: 1 },
  ];

  const filtered = priorityFilter === 'all' ? data : data.slice(0, parseInt(priorityFilter, 10));

  const columns = [
    { key: 'id', label: 'Escalation ID',
      render: (row: any) => `ESC-${row.id.split('-')[1]}`
    },
    { key: 'orderId', label: 'Order ID',
      render: (row: any) => row.id
    },
    { key: 'reason', label: 'Reason',
      render: () => 'Customer Complaint'
    },
    { key: 'priority', label: 'Priority',
      render: () => <span className="badge badge-failed">High</span>
    },
    { key: 'assignedManager', label: 'Assigned Manager',
      render: () => 'Ops Manager'
    },
    { key: 'status', label: 'Status',
      render: () => <span className="badge badge-pending">Under Review</span>
    },
    { key: 'resolution', label: 'Resolution Time',
      render: () => '12h'
    },
  ];

  return (
    <div className="page-container">
      <PageHeader
        title="Escalations"
        subtitle="Escalation queue and analytics"
        actions={
          <div style={{ display: 'flex', gap: 8 }}>
            <select className="btn btn-sm" value={priorityFilter} onChange={e => setPriorityFilter(e.target.value)}>
              <option value="all">All Priority</option>
              <option value="1">Low</option>
              <option value="2">Medium</option>
              <option value="3">High</option>
            </select>
            <button className="btn btn-primary">
              <AlertTriangle size={18} />
              View Stats
            </button>
          </div>
        }
      />

      <div className="card mb-8">
        <div className="card-body" style={{ height: 240 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={priorities}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#EDF2F7" />
              <XAxis dataKey="label" fontSize={12} />
              <YAxis fontSize={12} />
              <Tooltip contentStyle={{ backgroundColor: '#FFFFFF', border: '1px solid #E6E8EC', borderRadius: 8 }} />
              <Bar dataKey="value" fill="#7C3AED" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card">
        <div className="card-body" style={{ padding: 0 }}>
          <DataTable
            columns={columns}
            data={filtered}
            searchPlaceholder="Search by Escalation or Order ID..."
            showFilters={false}
          />
        </div>
      </div>
    </div>
  );
}
