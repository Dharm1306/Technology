import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Briefcase,
  FolderKanban,
  Mail,
  MousePointerClick,
  Sparkles,
} from 'lucide-react';
import Loader from '../../components/common/Loader';
import DashboardChart from '../../components/admin/DashboardChart';
import { adminService } from '../../services/adminService';
import { formatDate } from '../../utils/formatDate';

const StatCard = ({ label, value, icon: Icon, accent = false }) => (
  <div className="admin-card p-5 space-y-3">
    <div className="flex items-center justify-between">
      <span className="text-[11px] font-accent uppercase tracking-[0.14em] text-text-secondary">
        {label}
      </span>
      <Icon
        className={`w-4 h-4 ${accent ? 'text-accent-primary' : 'text-text-secondary'}`}
      />
    </div>
    <p className="font-heading text-3xl font-bold text-text-primary tabular-nums">
      {value ?? 0}
    </p>
  </div>
);

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      adminService.getDashboard(),
      adminService.getAnalyticsOverview().catch(() => null),
    ])
      .then(([dash, overview]) => {
        setData(dash);
        setAnalytics(overview);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader />;

  const counts = data?.counts || {};
  const platformData = (data?.freelancingPlatforms || []).map((p) => ({
    name: p.name,
    clicks: p.clickCount || 0,
  }));

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-heading text-2xl md:text-3xl font-bold text-text-primary">
          Dashboard Overview
        </h1>
        <p className="text-sm text-text-secondary mt-1">
          Live statistics aggregated directly from MongoDB.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard label="Total Projects" value={counts.totalProjects} icon={FolderKanban} />
        <StatCard label="Published Projects" value={counts.publishedProjects} icon={FolderKanban} accent />
        <StatCard label="Featured Projects" value={counts.featuredProjects} icon={Sparkles} accent />
        <StatCard label="Total Services" value={counts.totalServices} icon={Briefcase} />
        <StatCard label="Total Inquiries" value={counts.totalClientInquiries} icon={Mail} />
        <StatCard label="Unread Inquiries" value={counts.unreadInquiries} icon={Mail} accent />
        <StatCard
          label="Platform Clicks"
          value={counts.totalFreelancingPlatformClicks}
          icon={MousePointerClick}
        />
        <StatCard
          label="Page Views"
          value={analytics?.totals?.pageViews ?? 0}
          icon={MousePointerClick}
          accent
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <DashboardChart
          title="Monthly Client Inquiries"
          data={data?.monthlyInquiryStats || []}
          xKey="month"
          dataKey="count"
          color="#2563EB"
        />
        <DashboardChart
          title="Freelancing Platform Clicks"
          data={platformData}
          xKey="name"
          dataKey="clicks"
          color="#7C3AED"
        />
      </div>

      <div className="admin-card p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-heading text-lg font-semibold text-text-primary">
            Recent Admin Activity
          </h3>
          <Link to="/admin/activity" className="text-xs text-accent-primary hover:underline">
            View All
          </Link>
        </div>

        {(data?.recentActivities || []).length === 0 ? (
          <p className="text-xs text-text-secondary py-6">No recent activities yet.</p>
        ) : (
          <div className="divide-y divide-border/70">
            {data.recentActivities.slice(0, 10).map((log) => (
              <div
                key={log._id}
                className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-bg-secondary border border-border text-accent-primary font-mono">
                    {log.action}
                  </span>
                  <span className="text-text-secondary uppercase tracking-wider">
                    {log.module}
                  </span>
                  <span className="text-text-primary">{log.targetSummary}</span>
                </div>
                <span className="text-text-secondary">
                  {log.admin?.name ? `${log.admin.name} · ` : ''}
                  {formatDate(log.createdAt, { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
