import React, { useEffect, useState } from 'react';
import Loader from '../common/Loader';
import AdminForm from './AdminForm';
import { adminService } from '../../services/adminService';
import { useWebsite } from '../../context/WebsiteContext';

const SingletonManager = ({ resource, title, description = '', fields = [] }) => {
  const { refreshWebsite } = useWebsite();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState('');

  useEffect(() => {
    adminService
      .getSingleton(resource)
      .then((res) => setData(res || {}))
      .catch(() => setData({}))
      .finally(() => setLoading(false));
  }, [resource]);

  const handleSave = async (values) => {
    setSaving(true);
    setNotice('');
    try {
      const updated = await adminService.saveSingleton(resource, values);
      setData(updated);
      setNotice(`${title} saved successfully.`);
      refreshWebsite();
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl md:text-3xl font-bold text-text-primary">
          {title}
        </h1>
        {description ? (
          <p className="text-sm text-text-secondary mt-1">{description}</p>
        ) : null}
      </div>

      {notice ? (
        <div className="rounded-xl border border-[#E4E4E7] bg-[#FAFAFA] px-4 py-2.5 text-xs text-[#09090B] font-medium">
          {notice}
        </div>
      ) : null}

      <div className="admin-card p-6 md:p-8">
        {loading ? (
          <Loader />
        ) : (
          <AdminForm
            key={data?._id || resource}
            fields={fields}
            initialValues={data || {}}
            onSubmit={handleSave}
            loading={saving}
            submitLabel={`Save ${title}`}
          />
        )}
      </div>
    </div>
  );
};

export default SingletonManager;
