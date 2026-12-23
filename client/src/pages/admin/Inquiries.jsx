import React, { useCallback, useEffect, useState } from 'react';
import { Eye, RefreshCw, Send } from 'lucide-react';
import AdminTable from '../../components/admin/AdminTable';
import AdminModal from '../../components/admin/AdminModal';
import StatusBadge from '../../components/admin/StatusBadge';
import ConfirmDialog from '../../components/admin/ConfirmDialog';
import Button from '../../components/common/Button';
import { adminService } from '../../services/adminService';
import { formatDate } from '../../utils/formatDate';
import { INQUIRY_STATUS_OPTIONS } from '../../utils/constants';

const Inquiries = () => {
  const [rows, setRows] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [page, setPage] = useState(1);

  const [selected, setSelected] = useState(null);
  const [notes, setNotes] = useState('');
  const [status, setStatus] = useState('new');
  const [replySubject, setReplySubject] = useState('');
  const [replyMessage, setReplyMessage] = useState('');
  const [actionBusy, setActionBusy] = useState(false);
  const [notice, setNotice] = useState('');
  const [deleteTarget, setDeleteTarget] = useState(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await adminService.list('inquiries', {
        page,
        limit: 15,
        ...(search.trim() ? { search: search.trim() } : {}),
        ...(statusFilter ? { status: statusFilter } : {}),
      });
      setRows(res.data || []);
      setPagination(res.meta?.pagination || null);
    } finally {
      setLoading(false);
    }
  }, [page, search, statusFilter]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const openInquiry = async (row) => {
    const full = await adminService.getById('inquiries', row._id);
    setSelected(full);
    setNotes(full.adminNotes || '');
    setStatus(full.status || 'new');
    setReplySubject(`Re: ${full.projectTitle}`);
    setReplyMessage('');
    loadData();
  };

  const handleSaveMeta = async () => {
    if (!selected) return;
    setActionBusy(true);
    try {
      const updated = await adminService.update('inquiries', selected._id, {
        status,
        adminNotes: notes,
        isRead: true,
      });
      setSelected(updated);
      setNotice('Inquiry updated.');
      loadData();
    } finally {
      setActionBusy(false);
    }
  };

  const handleRetryEmail = async () => {
    if (!selected) return;
    setActionBusy(true);
    try {
      await adminService.retryInquiryEmail(selected._id, 'all');
      const refreshed = await adminService.getById('inquiries', selected._id);
      setSelected(refreshed);
      setNotice('Email retry processed.');
    } finally {
      setActionBusy(false);
    }
  };

  const handleSendReply = async (e) => {
    e.preventDefault();
    if (!selected || !replyMessage.trim()) return;
    setActionBusy(true);
    try {
      const res = await adminService.replyInquiry(selected._id, {
        subject: replySubject,
        message: replyMessage,
      });
      setNotice(res.message);
      const refreshed = await adminService.getById('inquiries', selected._id);
      setSelected(refreshed);
      setReplyMessage('');
    } catch (err) {
      setNotice(err.friendlyMessage || 'Failed to send reply.');
    } finally {
      setActionBusy(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    await adminService.remove('inquiries', deleteTarget._id);
    setDeleteTarget(null);
    loadData();
  };

  const columns = [
    {
      key: 'inquiryNumber',
      label: 'Ref',
      render: (row) => (
        <span className="font-mono text-xs text-accent-primary">
          {row.inquiryNumber || row._id.slice(-6)}
        </span>
      ),
    },
    {
      key: 'clientName',
      label: 'Client',
      render: (row) => (
        <div>
          <p className={`text-sm ${!row.isRead ? 'font-bold text-text-primary' : 'text-text-primary'}`}>
            {row.clientName}
          </p>
          <p className="text-xs text-text-secondary">{row.email}</p>
        </div>
      ),
    },
    { key: 'requiredService', label: 'Service' },
    { key: 'projectTitle', label: 'Project' },
    {
      key: 'status',
      label: 'Status',
      render: (row) => <StatusBadge status={row.status} />,
    },
    {
      key: 'emailDelivery',
      label: 'Email',
      render: (row) => (
        <StatusBadge status={row.emailDelivery?.adminNotification?.status} />
      ),
    },
    {
      key: 'createdAt',
      label: 'Date',
      render: (row) => (
        <span className="text-xs text-text-secondary">{formatDate(row.createdAt)}</span>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl md:text-3xl font-bold text-text-primary">
            Client Inquiries
          </h1>
          <p className="text-sm text-text-secondary mt-1">
            Private client project requests, status management, email tracking, and direct replies.
          </p>
        </div>
        <select
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value);
            setPage(1);
          }}
          className="admin-input sm:w-48"
        >
          <option value="">All Statuses</option>
          {INQUIRY_STATUS_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      {notice ? (
        <div className="rounded-xl border border-accent-primary/30 bg-accent-primary/10 px-4 py-2.5 text-xs text-accent-primary flex justify-between">
          <span>{notice}</span>
          <button type="button" onClick={() => setNotice('')} className="underline">
            Dismiss
          </button>
        </div>
      ) : null}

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
        onDelete={(row) => setDeleteTarget(row)}
        renderActions={(row) => (
          <button
            type="button"
            onClick={() => openInquiry(row)}
            className="p-2 rounded-lg border border-border text-text-secondary hover:text-accent-primary hover:border-accent-primary transition-colors"
            aria-label="View inquiry"
          >
            <Eye className="w-3.5 h-3.5" />
          </button>
        )}
      />

      <AdminModal
        isOpen={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected ? `Inquiry ${selected.inquiryNumber || ''}` : 'Inquiry'}
        maxWidth="max-w-4xl"
      >
        {selected ? (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm bg-bg-secondary/60 border border-border rounded-2xl p-5">
              <div><span className="text-text-secondary">Client:</span> {selected.clientName}</div>
              <div><span className="text-text-secondary">Email:</span> {selected.email}</div>
              <div><span className="text-text-secondary">Phone:</span> {selected.phone || '—'}</div>
              <div><span className="text-text-secondary">Company:</span> {selected.companyName || '—'}</div>
              <div><span className="text-text-secondary">Service:</span> {selected.requiredService}</div>
              <div><span className="text-text-secondary">Budget:</span> {selected.budget || '—'}</div>
              <div><span className="text-text-secondary">Deadline:</span> {selected.deadline || '—'}</div>
              <div><span className="text-text-secondary">Method:</span> {selected.contactMethod}</div>
              <div className="md:col-span-2 pt-2 border-t border-border">
                <p className="text-xs font-accent uppercase text-text-secondary mb-1">
                  {selected.projectTitle}
                </p>
                <p className="text-text-primary whitespace-pre-line leading-relaxed">
                  {selected.projectDescription}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border border-border rounded-2xl p-4">
              <div className="flex flex-wrap items-center gap-3 text-xs">
                <span>Admin Email: <StatusBadge status={selected.emailDelivery?.adminNotification?.status} /></span>
                <span>Client Email: <StatusBadge status={selected.emailDelivery?.clientConfirmation?.status} /></span>
              </div>
              <Button variant="outline" size="sm" onClick={handleRetryEmail} disabled={actionBusy}>
                <RefreshCw className="w-3.5 h-3.5" /> Retry Failed Emails
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="admin-label">Inquiry Status</label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="admin-input"
                >
                  {INQUIRY_STATUS_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex items-end">
                <Button size="sm" onClick={handleSaveMeta} disabled={actionBusy}>
                  Update Status & Notes
                </Button>
              </div>
              <div className="md:col-span-2">
                <label className="admin-label">Private Admin Notes</label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="admin-input"
                  placeholder="Internal notes visible only to admins..."
                />
              </div>
            </div>

            <form
              onSubmit={handleSendReply}
              className="border-t border-border pt-5 space-y-3"
            >
              <h4 className="font-heading text-base font-semibold text-text-primary">
                Reply via Email
              </h4>
              <input
                required
                value={replySubject}
                onChange={(e) => setReplySubject(e.target.value)}
                className="admin-input"
                placeholder="Email subject"
              />
              <textarea
                rows={4}
                required
                value={replyMessage}
                onChange={(e) => setReplyMessage(e.target.value)}
                className="admin-input"
                placeholder="Write your reply to the client..."
              />
              <Button type="submit" size="sm" disabled={actionBusy}>
                <Send className="w-3.5 h-3.5" /> Send Reply Email
              </Button>
            </form>

            {selected.replies?.length > 0 ? (
              <div className="border-t border-border pt-4 space-y-2">
                <h4 className="text-xs font-accent uppercase tracking-wider text-text-secondary">
                  Reply History
                </h4>
                {selected.replies.map((r, i) => (
                  <div key={i} className="rounded-xl border border-border bg-bg-secondary/50 p-3 text-xs space-y-1">
                    <div className="flex justify-between">
                      <span className="font-semibold text-text-primary">{r.subject}</span>
                      <StatusBadge status={r.status} />
                    </div>
                    <p className="text-text-secondary whitespace-pre-line">{r.message}</p>
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        ) : null}
      </AdminModal>

      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
      />
    </div>
  );
};

export default Inquiries;
