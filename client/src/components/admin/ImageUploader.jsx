import React, { useState } from 'react';
import { Trash2, UploadCloud } from 'lucide-react';
import { uploadMediaFile, uploadMultipleMediaFiles } from '../../services/mediaService';

const ImageUploader = ({
  value,
  onChange,
  multiple = false,
  folder = 'general',
  label = 'Upload Image',
  accept = 'image/*,video/mp4,video/webm',
}) => {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  const handleFileChange = async (e) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    setUploading(true);
    setError('');
    try {
      if (multiple) {
        const uploaded = await uploadMultipleMediaFiles(files, { folder });
        const mapped = uploaded.map((m) => ({
          url: m.url,
          publicId: m.publicId,
          altText: m.altText || '',
        }));
        onChange([...(Array.isArray(value) ? value : []), ...mapped]);
      } else {
        const uploaded = await uploadMediaFile(files[0], { folder });
        onChange({
          url: uploaded.url,
          publicId: uploaded.publicId,
          altText: uploaded.altText || '',
        });
      }
    } catch (err) {
      setError(
        err.friendlyMessage ||
          'Upload failed. Ensure Cloudinary credentials are configured in backend .env.'
      );
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  if (multiple) {
    const list = Array.isArray(value) ? value : [];
    return (
      <div className="space-y-3">
        <label className="flex items-center justify-center gap-2 rounded-xl border border-dashed border-border bg-bg-secondary/60 px-4 py-4 text-xs text-text-secondary hover:border-accent-primary cursor-pointer transition-colors">
          <UploadCloud className="w-4 h-4 text-accent-primary" />
          <span>{uploading ? 'Uploading...' : label}</span>
          <input
            type="file"
            multiple
            accept={accept}
            onChange={handleFileChange}
            className="hidden"
            disabled={uploading}
          />
        </label>
        {error ? <p className="text-xs text-red-400">{error}</p> : null}
        {list.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {list.map((item, idx) => (
              <div
                key={`${item.url}-${idx}`}
                className="relative group rounded-xl overflow-hidden border border-border bg-bg-secondary aspect-video"
              >
                <img
                  src={item.url}
                  alt={item.altText || ''}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => onChange(list.filter((_, i) => i !== idx))}
                  className="absolute top-1.5 right-1.5 p-1.5 rounded-full bg-black/75 text-red-400 hover:bg-red-500 hover:text-white transition-colors"
                  aria-label="Remove image"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    );
  }

  const current = value || { url: '', publicId: '', altText: '' };

  return (
    <div className="space-y-2.5">
      <div className="flex flex-col sm:flex-row gap-2.5">
        <input
          type="text"
          value={current.url || ''}
          onChange={(e) => onChange({ ...current, url: e.target.value })}
          placeholder="Paste image/video URL or upload to Cloudinary"
          className="admin-input flex-1"
        />
        <label className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-bg-secondary px-4 py-2 text-xs text-text-primary hover:border-accent-primary cursor-pointer shrink-0 transition-colors">
          <UploadCloud className="w-4 h-4 text-accent-primary" />
          <span>{uploading ? 'Uploading...' : label}</span>
          <input
            type="file"
            accept={accept}
            onChange={handleFileChange}
            className="hidden"
            disabled={uploading}
          />
        </label>
      </div>
      {current.url ? (
        <div className="flex items-center gap-3 p-2 rounded-xl border border-border bg-bg-secondary/60">
          <img
            src={current.url}
            alt={current.altText || 'Preview'}
            className="w-16 h-12 rounded-lg object-cover border border-border"
          />
          <input
            type="text"
            value={current.altText || ''}
            onChange={(e) => onChange({ ...current, altText: e.target.value })}
            placeholder="Alt text (SEO)"
            className="admin-input flex-1 py-1.5 text-xs"
          />
          <button
            type="button"
            onClick={() => onChange({ url: '', publicId: '', altText: '' })}
            className="p-2 text-red-400 hover:bg-red-500/10 rounded-lg"
            aria-label="Clear image"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      ) : null}
      {error ? <p className="text-xs text-red-400">{error}</p> : null}
    </div>
  );
};

export default ImageUploader;
