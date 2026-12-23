import React, { useState } from 'react';
import Button from '../common/Button';
import ImageUploader from './ImageUploader';

const getNestedValue = (obj, path) =>
  path.split('.').reduce((acc, part) => (acc ? acc[part] : undefined), obj);

const setNestedValue = (obj, path, val) => {
  const keys = path.split('.');
  const copy = { ...obj };
  let curr = copy;
  for (let i = 0; i < keys.length - 1; i += 1) {
    const k = keys[i];
    curr[k] = curr[k] && typeof curr[k] === 'object' ? { ...curr[k] } : {};
    curr = curr[k];
  }
  curr[keys[keys.length - 1]] = val;
  return copy;
};

const AdminForm = ({
  fields = [],
  initialValues = {},
  onSubmit,
  onCancel,
  submitLabel = 'Save Changes',
  loading = false,
}) => {
  const [values, setValues] = useState(() => {
    const base = { ...initialValues };
    fields.forEach((f) => {
      const existing = getNestedValue(base, f.name);
      if (existing === undefined) {
        if (f.type === 'boolean') base[f.name] = f.defaultValue ?? false;
        else if (f.type === 'array' || f.type === 'assetList') base[f.name] = f.defaultValue ?? [];
        else if (f.type === 'number') base[f.name] = f.defaultValue ?? 0;
        else if (f.type === 'json') base[f.name] = f.defaultValue ?? [];
        else if (f.type === 'asset')
          base[f.name] = f.defaultValue ?? { url: '', publicId: '', altText: '' };
        else base[f.name] = f.defaultValue ?? '';
      }
    });
    return base;
  });
  const [error, setError] = useState('');

  const updateField = (name, val) => {
    setValues((prev) => setNestedValue(prev, name, val));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await onSubmit(values);
    } catch (err) {
      setError(err.friendlyMessage || err.message || 'Failed to save record');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {error ? (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      ) : null}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {fields.map((field) => {
          const val = getNestedValue(values, field.name);
          const spanClass = field.fullWidth ? 'md:col-span-2' : '';

          if (field.type === 'boolean') {
            return (
              <label
                key={field.name}
                className={`flex items-center gap-3 p-3.5 rounded-xl border border-[#E4E4E7] bg-white cursor-pointer hover:border-[#A1A1AA] transition-colors ${spanClass}`}
              >
                <input
                  type="checkbox"
                  checked={Boolean(val)}
                  onChange={(e) => updateField(field.name, e.target.checked)}
                  className="w-4 h-4 accent-[#09090B]"
                />
                <span className="text-sm text-[#09090B] font-medium">{field.label}</span>
              </label>
            );
          }

          if (field.type === 'textarea') {
            return (
              <div key={field.name} className={spanClass}>
                <label className="admin-label">
                  {field.label} {field.required ? '*' : ''}
                </label>
                <textarea
                  rows={field.rows || 4}
                  required={field.required}
                  placeholder={field.placeholder || ''}
                  value={val ?? ''}
                  onChange={(e) => updateField(field.name, e.target.value)}
                  className="admin-input resize-y"
                />
              </div>
            );
          }

          if (field.type === 'select') {
            return (
              <div key={field.name} className={spanClass}>
                <label className="admin-label">
                  {field.label} {field.required ? '*' : ''}
                </label>
                <select
                  required={field.required}
                  value={val ?? ''}
                  onChange={(e) => updateField(field.name, e.target.value)}
                  className="admin-input"
                >
                  {(field.options || []).map((opt) => {
                    const optionValue = typeof opt === 'string' ? opt : opt.value;
                    const optionLabel = typeof opt === 'string' ? opt : opt.label;
                    return (
                      <option
                        key={optionValue}
                        value={optionValue}
                        className="bg-white text-[#09090B]"
                      >
                        {optionLabel}
                      </option>
                    );
                  })}
                </select>
              </div>
            );
          }

          if (field.type === 'array') {
            const textVal = Array.isArray(val) ? val.join('\n') : '';
            return (
              <div key={field.name} className={spanClass}>
                <label className="admin-label">{field.label} (one item per line)</label>
                <textarea
                  rows={field.rows || 3}
                  value={textVal}
                  placeholder={field.placeholder || 'Item 1\nItem 2'}
                  onChange={(e) =>
                    updateField(
                      field.name,
                      e.target.value
                        .split('\n')
                        .map((item) => item.trim())
                        .filter(Boolean)
                    )
                  }
                  className="admin-input resize-y font-mono text-xs"
                />
              </div>
            );
          }

          if (field.type === 'asset') {
            return (
              <div key={field.name} className={`md:col-span-2 ${spanClass}`}>
                <label className="admin-label">{field.label}</label>
                <ImageUploader
                  value={val}
                  onChange={(asset) => updateField(field.name, asset)}
                  folder={field.folder || 'general'}
                  label={`Upload ${field.label}`}
                />
              </div>
            );
          }

          if (field.type === 'assetList') {
            return (
              <div key={field.name} className={`md:col-span-2 ${spanClass}`}>
                <label className="admin-label">{field.label}</label>
                <ImageUploader
                  multiple
                  value={val}
                  onChange={(assets) => updateField(field.name, assets)}
                  folder={field.folder || 'general'}
                  label={`Upload ${field.label}`}
                />
              </div>
            );
          }

          if (field.type === 'json') {
            return (
              <div key={field.name} className={`md:col-span-2 ${spanClass}`}>
                <label className="admin-label">{field.label} (JSON)</label>
                <textarea
                  rows={field.rows || 5}
                  defaultValue={JSON.stringify(val ?? [], null, 2)}
                  onBlur={(e) => {
                    try {
                      const parsed = JSON.parse(e.target.value || '[]');
                      updateField(field.name, parsed);
                      setError('');
                    } catch {
                      setError(`Invalid JSON format in "${field.label}"`);
                    }
                  }}
                  className="admin-input font-mono text-xs resize-y"
                />
              </div>
            );
          }

          return (
            <div key={field.name} className={spanClass}>
              <label className="admin-label">
                {field.label} {field.required ? '*' : ''}
              </label>
              <input
                type={field.type || 'text'}
                required={field.required}
                min={field.min}
                max={field.max}
                placeholder={field.placeholder || ''}
                value={val ?? ''}
                onChange={(e) =>
                  updateField(
                    field.name,
                    field.type === 'number'
                      ? e.target.value === ''
                        ? 0
                        : Number(e.target.value)
                      : e.target.value
                  )
                }
                className="admin-input"
              />
            </div>
          );
        })}
      </div>

      <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#E4E4E7]">
        {onCancel ? (
          <Button variant="outline" size="sm" onClick={onCancel} disabled={loading}>
            Cancel
          </Button>
        ) : null}
        <Button type="submit" size="sm" disabled={loading}>
          {loading ? 'Saving...' : submitLabel}
        </Button>
      </div>
    </form>
  );
};

export default AdminForm;
