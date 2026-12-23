import React, { useCallback, useEffect, useState } from 'react';
import { Plus } from 'lucide-react';
import Button from '../common/Button';
import AdminTable from './AdminTable';
import AdminModal from './AdminModal';
import AdminForm from './AdminForm';
import ConfirmDialog from './ConfirmDialog';
import { adminService } from '../../services/adminService';
import { useWebsite } from '../../context/WebsiteContext';

const ResourceManager = ({
  resource,
  title,
  description = '',
  columns = [],
  fields = [],
  createLabel = 'Add New',
  transformBeforeSubmit,
  renderActions,
}) => {
  const { refreshWebsite } = useWebsite();
  const [rows, setRows] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);
  const [deletingTarget, setDeletingTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [notice, setNotice] = useState('');

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await adminService.list(resource, {
        page,
        limit: 15,
        ...(search.trim() ? { search: search.trim() } : {}),
      });
      setRows(res.data || []);
      setPagination(res.meta?.pagination || null);
    } catch (err) {
      setNotice(err.friendlyMessage || 'Failed to load records');
    } finally {
      setLoading(false);
    }
  }, [resource, page, search]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleSave = async (values) => {
    setSaving(true);
    try {
      const payload = transformBeforeSubmit
        ? transformBeforeSubmit(values)
        : values;
      if (editing) {
        await adminService.update(resource, editing._id, payload);
        setNotice(`${title} updated successfully.`);
      } else {
        await adminService.create(resource, payload);
        setNotice(`${title} created successfully.`);
      }
      setModalOpen(false);
      setEditing(null);
      await loadData();
      refreshWebsite();
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deletingTarget) return;
    setDeleting(true);
    try {
      await adminService.remove(resource, deletingTarget._id);
      setNotice(`${title} deleted.`);
      setDeletingTarget(null);
      await loadData();
      refreshWebsite();
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl md:text-3xl font-bold text-text-primary">
            {title}
          </h1>
          {description ? (
            <p className="text-sm text-text-secondary mt-1">{description}</p>
          ) : null}
        </div>
        <Button
          size="sm"
          onClick={() => {
            setEditing(null);
            setModalOpen(true);
          }}
        >
          <Plus className="w-4 h-4" /> {createLabel}
        </Button>
      </div>

      {notice ? (
        <div className="rounded-xl border border-[#E4E4E7] bg-[#FAFAFA] px-4 py-2.5 text-xs text-[#09090B] font-medium flex items-center justify-between">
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
        onEdit={(row) => {
          setEditing(row);
          setModalOpen(true);
        }}
        onDelete={(row) => setDeletingTarget(row)}
        renderActions={renderActions ? (row) => renderActions(row, loadData) : undefined}
      />

      <AdminModal
        isOpen={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setEditing(null);
        }}
        title={editing ? `Edit ${title}` : `Create ${title}`}
      >
        <AdminForm
          key={editing?._id || 'new'}
          fields={fields}
          initialValues={editing || {}}
          onSubmit={handleSave}
          onCancel={() => {
            setModalOpen(false);
            setEditing(null);
          }}
          loading={saving}
        />
      </AdminModal>

      <ConfirmDialog
        isOpen={Boolean(deletingTarget)}
        onClose={() => setDeletingTarget(null)}
        onConfirm={handleDelete}
        loading={deleting}
      />
    </div>
  );
};

export default ResourceManager;
