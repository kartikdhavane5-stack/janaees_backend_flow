import React from 'react';
import { PageHeader } from '../../../components/SharedComponents';
import { Clock, User } from 'lucide-react';

const dummyLogs = [
  { id: 1, user: 'CSR-01', action: 'Updated Tracking', timestamp: '19 Feb 2026 10:30 AM', details: 'Added tracking #TRK-12345 to Order ORD-1002', status: 'Dispatched -> In Transit' },
  { id: 2, user: 'CSR-01', action: 'Captured Signature', timestamp: '19 Feb 2026 10:45 AM', details: 'Confirmed pickup for Order ORD-1001', status: 'Waiting -> Completed' },
  { id: 3, user: 'Manager-02', action: 'Approved Refund', timestamp: '18 Feb 2026 04:15 PM', details: 'Approved refund request RF-2001', status: 'Pending -> Approved' },
];

export default function AuditLogs() {
  const lineColor = '#E5E7EB';
  const dotBorder = '#6366F1';
  const maxWidth = 1040; // within 900-1100
  const leftCol = 72; // 60-80px for timeline rail
  const gap = 24; // 20-24px between rail and card

  return (
    <div className="page-container">
      <PageHeader
        title="Audit Logs"
        subtitle="Track system activities and user actions"
      />

      <div className="card">
        <div
          style={{
            maxWidth,
            margin: '0 auto',
            padding: '0 24px',
            position: 'relative',
          }}
        >
          <div
            style={{
              position: 'absolute',
              left: leftCol / 2,
              top: 0,
              bottom: 0,
              width: 2,
              background: lineColor,
            }}
          />

          <div style={{ display: 'grid', gap: 12, padding: '20px 0' }}>
            {dummyLogs.map((log) => (
              <div
                key={log.id}
                style={{
                  display: 'grid',
                  gridTemplateColumns: `${leftCol}px minmax(0,1fr)`,
                  columnGap: gap,
                  alignItems: 'stretch',
                }}
              >
                <div style={{ position: 'relative' }}>
                  <span
                    aria-hidden
                    style={{
                      position: 'absolute',
                      left: '50%',
                      transform: 'translateX(-50%)',
                      top: 18,
                      width: 12,
                      height: 12,
                      borderRadius: 12,
                      background: '#FFFFFF',
                      border: `2px solid ${dotBorder}`,
                    }}
                  />
                </div>

                <div
                  style={{
                    background: '#F9FAFB',
                    border: '1px solid #F1F5F9',
                    borderRadius: 12,
                    padding: 16, // 16-20 inside card padding
                    display: 'grid',
                    rowGap: 12, // 12 between sections
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: 12,
                    }}
                  >
                    <h3
                      style={{
                        margin: 0,
                        fontSize: '1rem', // slightly larger than body
                        fontWeight: 700,
                        color: '#0F172A',
                      }}
                    >
                      {log.action}
                    </h3>
                    <time
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 6,
                        fontSize: '0.85rem',
                        color: '#64748B',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      <Clock size={14} />
                      {log.timestamp}
                    </time>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8, // 8px between small text
                      color: '#4F46E5',
                      fontWeight: 600,
                      fontSize: '0.85rem',
                    }}
                  >
                    <User size={16} />
                    {log.user}
                  </div>

                  <div style={{ display: 'grid', rowGap: 8 }}>
                    <div style={{ color: '#475569', lineHeight: 1.5 }}>
                      {log.details}
                    </div>
                    {log.status && (
                      <div
                        style={{
                          fontSize: '0.75rem',
                          fontFamily: 'ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,"Liberation Mono","Courier New",monospace',
                          background: '#FFFFFF',
                          border: '1px solid #E2E8F0',
                          padding: '4px 8px',
                          borderRadius: 6,
                          color: '#475569',
                          justifySelf: 'start',
                        }}
                      >
                        {log.status}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
