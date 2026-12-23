import React, { useCallback, useEffect, useState } from 'react';
import { CheckCheck, RefreshCw } from 'lucide-react';
import Button from '../../components/common/Button';
import StatusBadge from '../../components/admin/StatusBadge';
import Loader from '../../components/common/Loader';
import { adminService } from '../../services/adminService';
import { formatDate } from '../../utils/formatDate';

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [emailLogs, setEmailLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState('');

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [notifRes, emailRes] = await Promise.all([
        adminService.list('notifications', { limit: 30 }),
        adminService.list('email-logs', { limit: 30 }).catch(() => ({ data: [] })),
      ]);
      setNotifications(notifRes.data || []);
      setEmailLogs(emailRes.data || []);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleMarkAll = async () => {
    await adminService.markAllNotificationsRead();
    loadData();
  };

  const handleRetryLog = async (id) => {
    const res = await adminService.retryEmailLog(id);
    setNotice(res.message);
    loadData();
  };

  if (loading) return <Loader />;

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl md:text-3xl font-bold text-text-primary">
            Notifications & Email Logs
          </h1>
          <p className="text-sm text-text-secondary mt-1">
            Admin alerts, inquiry notification delivery tracking, and failed email retries.
          </p>
        </div>
        <Button variant="outline" size="sm" onClick={handleMarkAll}>
          <CheckCheck className="w-4 h-4" /> Mark All Read
        </Button>
      </div>

      {notice ? (
        <div className="rounded-xl border border-accent-primary/30 bg-accent-primary/10 px-4 py-2.5 text-xs text-accent-primary">
          {notice}
        </div>
      ) : null}

      <div className="admin-card p-6 space-y-4">
        <h2 className="font-heading text-lg font-semibold text-text-primary">
          Notification History
        </h2>
        {notifications.length === 0 ? (
          <p className="text-xs text-text-secondary">No notifications yet.</p>
        ) : (
          <div className="divide-y divide-border/70">
            {notifications.map((n) => (
              <div key={n._id} className="py-3 flex flex-col sm:flex-row justify-between gap-2 text-sm">
                <div>
                  <p className={`${!n.isRead ? 'font-bold text-accent-primary' : 'text-text-primary'}`}>
                    {n.title}
                  </p>
                  <p className="text-xs text-text-secondary">{n.message}</p>
                </div>
                <div className="flex items-center gap-3 text-xs text-text-secondary shrink-0">
                  <span>{formatDate(n.createdAt)}</span>
                  {!n.isRead ? (
                    <button
                      type="button"
                      onClick={() => adminService.markNotificationRead(n._id).then(loadData)}
                      className="text-accent-primary hover:underline"
                    >
                      Mark read
                    </button>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="admin-card p-6 space-y-4 overflow-x-auto">
        <h2 className="font-heading text-lg font-semibold text-text-primary">
          Email Delivery Logs
        </h2>
        {emailLogs.length === 0 ? (
          <p className="text-xs text-text-secondary">No email delivery logs yet.</p>
        ) : (
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-border text-text-secondary uppercase tracking-wider">
                <th className="py-2.5 pr-4">Recipient</th>
                <th className="py-2.5 pr-4">Type</th>
                <th className="py-2.5 pr-4">Status</th>
                <th className="py-2.5 pr-4">Attempts</th>
                <th className="py-2.5 pr-4">Error</th>
                <th className="py-2.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/70">
              {emailLogs.map((log) => (
                <tr key={log._id}>
                  <td className="py-3 pr-4 text-text-primary">{log.recipient}</td>
                  <td className="py-3 pr-4 text-text-secondary">{log.type}</td>
                  <td className="py-3 pr-4"><StatusBadge status={log.status} /></td>
                  <td className="py-3 pr-4">{log.attempts}</td>
                  <td className="py-3 pr-4 text-red-600 max-w-xs truncate">{log.errorMessage || '—'}</td>
                  <td className="py-3 text-right">
                    {log.status === 'failed' ? (
                      <button
                        type="button"
                        onClick={() => handleRetryLog(log._id)}
                        className="inline-flex items-center gap-1 text-accent-primary hover:underline"
                      >
                        <RefreshCw className="w-3 h-3" /> Retry
                      </button>
                    ) : null}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Notifications;
