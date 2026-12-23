import React, { useCallback, useEffect, useState } from 'react';
import { Trash2, UploadCloud } from 'lucide-react';
import Button from '../../components/common/Button';
import Loader from '../../components/common/Loader';
import EmptyState from '../../components/common/EmptyState';
import ConfirmDialog from '../../components/admin/ConfirmDialog';
import { adminService } from '../../services/adminService';
import { uploadMultipleMediaFiles } from '../../services/mediaService';

const Media = () => {
  const [items, setItems] = useState([]);
  const [unusedCount, setUnusedCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [notice, setNotice] = useState('');
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [confirmCleanup, setConfirmCleanup] = useState(false);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [listRes, unused] = await Promise.all([
        adminService.list('media', { limit: 60 }),
        adminService.listUnusedMedia().catch(() => []),
      ]);
      setItems(listRes.data || []);
      setUnusedCount(Array.isArray(unused) ? unused.length : 0);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleUpload = async (e) => {
    const files = e.target.files;
    if (!files?.length) return;
    setUploading(true);
    setNotice('');
    try {
      await uploadMultipleMediaFiles(files, { folder: 'library' });
      setNotice(`Uploaded ${files.length} file(s) to Cloudinary.`);
      await loadData();
    } catch (err) {
      setNotice(err.friendlyMessage || 'Upload failed.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    await adminService.remove('media', deleteTarget._id);
    setDeleteTarget(null);
    loadData();
  };

  const handleCleanupUnused = async () => {
    const res = await adminService.deleteUnusedMedia();
    setNotice(`Removed ${res.deletedCount || 0} unused media asset(s).`);
    setConfirmCleanup(false);
    loadData();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl md:text-3xl font-bold text-text-primary">
            Media Library
          </h1>
          <p className="text-sm text-text-secondary mt-1">
            Cloudinary-backed image and video assets with unused media detection.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          {unusedCount > 0 ? (
            <Button variant="outline" size="sm" onClick={() => setConfirmCleanup(true)}>
              <Trash2 className="w-4 h-4" /> Clean Unused ({unusedCount})
            </Button>
          ) : null}
          <label className="inline-flex items-center gap-2 rounded-full bg-[#09090B] hover:bg-[#27272A] text-white font-semibold text-xs px-5 py-2.5 cursor-pointer transition-colors">
            <UploadCloud className="w-4 h-4" />
            {uploading ? 'Uploading...' : 'Upload Media'}
            <input
              type="file"
              multiple
              accept="image/*,video/mp4,video/webm"
              onChange={handleUpload}
              className="hidden"
              disabled={uploading}
            />
          </label>
        </div>
      </div>

      {notice ? (
        <div className="rounded-xl border border-accent-primary/30 bg-accent-primary/10 px-4 py-2.5 text-xs text-accent-primary">
          {notice}
        </div>
      ) : null}

      {loading ? (
        <Loader />
      ) : items.length === 0 ? (
        <EmptyState title="No media uploaded yet" />
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {items.map((item) => (
            <div key={item._id} className="admin-card overflow-hidden flex flex-col">
              <div className="aspect-video bg-bg-secondary overflow-hidden">
                {item.resourceType === 'video' ? (
                  <video src={item.url} className="w-full h-full object-cover" />
                ) : (
                  <img
                    src={item.url}
                    alt={item.altText || item.originalFilename}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                )}
              </div>
              <div className="p-3 space-y-2 text-xs">
                <p className="text-text-primary truncate font-medium">
                  {item.originalFilename || item.publicId}
                </p>
                <div className="flex items-center justify-between text-text-secondary">
                  <span className="uppercase">{item.format || item.resourceType}</span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard?.writeText(item.url);
                        setNotice('Asset URL copied to clipboard.');
                      }}
                      className="text-accent-primary hover:underline"
                    >
                      Copy URL
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleteTarget(item)}
                      className="text-red-600 hover:text-red-700"
                      aria-label="Delete asset"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
      />
      <ConfirmDialog
        isOpen={confirmCleanup}
        onClose={() => setConfirmCleanup(false)}
        onConfirm={handleCleanupUnused}
        title="Delete Unused Media"
        message={`This will permanently delete ${unusedCount} unreferenced media asset(s) from MongoDB and Cloudinary.`}
        confirmLabel="Clean Unused"
      />
    </div>
  );
};

export default Media;
