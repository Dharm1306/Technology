import React from 'react';
import AdminModal from './AdminModal';
import Button from '../common/Button';

const ConfirmDialog = ({
  isOpen,
  onClose,
  onConfirm,
  title = 'Confirm Deletion',
  message = 'This action cannot be undone. Are you sure you want to proceed?',
  confirmLabel = 'Delete',
  loading = false,
}) => (
  <AdminModal isOpen={isOpen} onClose={onClose} title={title} maxWidth="max-w-md">
    <p className="text-sm text-text-secondary mb-6">{message}</p>
    <div className="flex items-center justify-end gap-3">
      <Button variant="outline" size="sm" onClick={onClose} disabled={loading}>
        Cancel
      </Button>
      <button
        type="button"
        onClick={onConfirm}
        disabled={loading}
        className="px-5 py-2 rounded-full bg-red-500 hover:bg-red-600 text-white text-xs font-semibold transition-colors disabled:opacity-50"
      >
        {loading ? 'Processing...' : confirmLabel}
      </button>
    </div>
  </AdminModal>
);

export default ConfirmDialog;
