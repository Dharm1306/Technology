import React, { useCallback, useEffect, useState } from 'react';
import AdminTable from '../../components/admin/AdminTable';
import { adminService } from '../../services/adminService';
import { formatDate } from '../../utils/formatDate';

const Activity = () => {
  const [rows, setRows] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await adminService.list('activity-logs', {
        page,
        limit: 20,
        ...(search.trim() ? { search: search.trim() } : {}),
      });
      setRows(res.data || []);
      setPagination(res.meta?.pagination || null);
    } finally {
      setLoading(false);
    }
  }, [page, search]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const columns = [
    {
      key: 'action',
      label: 'Action',
      render: (r) => (
        <span className="px-2 py-0.5 rounded bg-bg-secondary border border-border text-accent-primary font-mono text-xs">
          {r.action}
        </span>
      ),
    },
    { key: 'module', label: 'Module' },
    { key: 'targetSummary', label: 'Record' },
    {
      key: 'admin',
      label: 'Admin',
      render: (r) => r.admin?.name || 'System',
    },
    {
      key: 'createdAt',
      label: 'Timestamp',
      render: (r) => (
        <span className="text-xs text-text-secondary">
          {formatDate(r.createdAt, { hour: '2-digit', minute: '2-digit' })}
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl md:text-3xl font-bold text-text-primary">
          Activity History
        </h1>
        <p className="text-sm text-text-secondary mt-1">
          Immutable audit trail of admin actions across all modules.
        </p>
      </div>
      <AdminTable
        columns={columns}
        rows={rows}
        loading={loading}
        pagination={pagination}
        onPageChange={setPage}
        search={search}
        onSearchChange={(val) => {
          setSearch(val);
          setPage(1);
        }}
      />
    </div>
  );
};

export default Activity;
