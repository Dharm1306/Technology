import React, { useEffect, useState } from 'react';
import Loader from '../../components/common/Loader';
import DashboardChart from '../../components/admin/DashboardChart';
import { adminService } from '../../services/adminService';

const Analytics = () => {
  const [overview, setOverview] = useState(null);
  const [monthly, setMonthly] = useState([]);
  const [projects, setProjects] = useState([]);
  const [platforms, setPlatforms] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      adminService.getAnalyticsOverview(),
      adminService.getAnalyticsMonthly(12),
      adminService.getAnalyticsProjects(),
      adminService.getAnalyticsPlatforms(),
    ])
      .then(([ov, mo, pr, pl]) => {
        setOverview(ov);
        setMonthly(mo || []);
        setProjects(pr || []);
        setPlatforms(pl || []);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader />;

  const totals = overview?.totals || {};

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-heading text-2xl md:text-3xl font-bold text-text-primary">
          Analytics
        </h1>
        <p className="text-sm text-text-secondary mt-1">
          Privacy-conscious aggregated traffic, project views, and platform click metrics.
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="admin-card p-5">
          <p className="text-[11px] font-accent uppercase text-text-secondary">Page Views</p>
          <p className="font-heading text-3xl font-bold mt-2">{totals.pageViews ?? 0}</p>
        </div>
        <div className="admin-card p-5">
          <p className="text-[11px] font-accent uppercase text-text-secondary">Project Views</p>
          <p className="font-heading text-3xl font-bold mt-2">{totals.projectViews ?? 0}</p>
        </div>
        <div className="admin-card p-5">
          <p className="text-[11px] font-accent uppercase text-text-secondary">Platform Clicks</p>
          <p className="font-heading text-3xl font-bold mt-2">{totals.platformClicks ?? 0}</p>
        </div>
        <div className="admin-card p-5">
          <p className="text-[11px] font-accent uppercase text-text-secondary">Unique Visitors</p>
          <p className="font-heading text-3xl font-bold mt-2 text-accent-primary">{totals.uniqueVisitors ?? 0}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <DashboardChart title="Monthly Page Views" data={monthly} xKey="month" dataKey="page_view" color="#2563EB" />
        <DashboardChart title="Monthly Project Views" data={monthly} xKey="month" dataKey="project_view" color="#7C3AED" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="admin-card p-6 space-y-3">
          <h3 className="font-heading text-lg font-semibold">Top Projects by Views</h3>
          {projects.length === 0 ? (
            <p className="text-xs text-text-secondary">No project views recorded.</p>
          ) : (
            <div className="divide-y divide-border/70 text-sm">
              {projects.slice(0, 10).map((p) => (
                <div key={p._id} className="py-2.5 flex justify-between">
                  <span className="text-text-primary truncate pr-4">{p.title}</span>
                  <span className="text-accent-primary font-mono">{p.views}</span>
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="admin-card p-6 space-y-3">
          <h3 className="font-heading text-lg font-semibold">Platform Click Breakdown</h3>
          {platforms.length === 0 ? (
            <p className="text-xs text-text-secondary">No platform clicks recorded.</p>
          ) : (
            <div className="divide-y divide-border/70 text-sm">
              {platforms.map((p) => (
                <div key={p._id} className="py-2.5 flex justify-between">
                  <span className="text-text-primary">{p.name}</span>
                  <span className="text-accent-primary font-mono">{p.clickCount}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Analytics;
