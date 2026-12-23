import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  Activity,
  BarChart3,
  Bell,
  Briefcase,
  Building2,
  Cpu,
  DollarSign,
  FileCode2,
  FolderKanban,
  Globe,
  HelpCircle,
  History,
  Image,
  Info,
  Layers,
  LayoutDashboard,
  LayoutTemplate,
  Link2,
  ListChecks,
  LogOut,
  Mail,
  MessageSquareQuote,
  Navigation,
  Search,
  Settings,
  Share2,
  ShieldCheck,
  Sparkles,
  User,
  Users,
  X,
} from 'lucide-react';
import BrandMark from '../common/BrandMark';
import { useAuth } from '../../hooks/useAuth';
import { useWebsite } from '../../context/WebsiteContext';

const MENU_GROUPS = [
  {
    label: 'Overview',
    items: [
      { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
      { to: '/admin/analytics', label: 'Analytics', icon: BarChart3 },
      { to: '/admin/inquiries', label: 'Client Inquiries', icon: Mail },
      { to: '/admin/notifications', label: 'Email Notifications', icon: Bell },
    ],
  },
  {
    label: 'Brand & Structure',
    items: [
      { to: '/admin/company', label: 'Company Information', icon: Building2 },
      { to: '/admin/navigation', label: 'Navigation', icon: Navigation },
      { to: '/admin/sections', label: 'Homepage Sections', icon: LayoutTemplate },
      { to: '/admin/hero', label: 'Hero Section', icon: Sparkles },
      { to: '/admin/about', label: 'About Section', icon: Info },
      { to: '/admin/statistics', label: 'Statistics', icon: Activity },
      { to: '/admin/footer', label: 'Footer', icon: FileCode2 },
      { to: '/admin/social-links', label: 'Social Links', icon: Share2 },
    ],
  },
  {
    label: 'Agency Content',
    items: [
      { to: '/admin/projects', label: 'Projects', icon: FolderKanban },
      { to: '/admin/services', label: 'Services', icon: Briefcase },
      { to: '/admin/technologies', label: 'Technologies', icon: Cpu },
      { to: '/admin/process', label: 'Development Process', icon: ListChecks },
      { to: '/admin/benefits', label: 'Benefits', icon: Layers },
      { to: '/admin/platforms', label: 'Freelancing Platforms', icon: Link2 },
      { to: '/admin/testimonials', label: 'Testimonials', icon: MessageSquareQuote },
      { to: '/admin/team', label: 'Team Members', icon: Users },
      { to: '/admin/blogs', label: 'Blog', icon: Globe },
      { to: '/admin/pricing', label: 'Pricing', icon: DollarSign },
      { to: '/admin/faqs', label: 'FAQs', icon: HelpCircle },
      { to: '/admin/media', label: 'Media Library', icon: Image },
    ],
  },
  {
    label: 'System',
    items: [
      { to: '/admin/seo', label: 'SEO Settings', icon: Search },
      { to: '/admin/legal', label: 'Legal Pages', icon: ShieldCheck },
      { to: '/admin/activity', label: 'Activity History', icon: History },
      { to: '/admin/settings', label: 'Website Settings', icon: Settings },
      { to: '/admin/profile', label: 'Admin Profile', icon: User },
    ],
  },
];

const AdminSidebar = ({ mobileOpen, onClose }) => {
  const { logout } = useAuth();
  const { siteData } = useWebsite();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/admin/login');
  };

  return (
    <>
      {mobileOpen ? (
        <div
          className="fixed inset-0 z-40 bg-[#09090B]/35 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        />
      ) : null}

      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-64 shrink-0 border-r border-[#E4E4E7] bg-white text-[#09090B] flex flex-col transition-transform duration-300 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="flex items-center justify-between gap-2 px-5 py-4 border-b border-[#E4E4E7]">
          <div className="flex items-center gap-2.5 min-w-0">
            <BrandMark className="w-7 h-7" />
            <span className="font-heading text-xs font-bold tracking-wide text-[#09090B] truncate">
              {siteData?.company?.companyName || 'ADMIN PANEL'}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="lg:hidden p-1.5 text-[#52525B] hover:text-[#09090B]"
            aria-label="Close sidebar"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
          {MENU_GROUPS.map((group) => (
            <div key={group.label} className="space-y-1">
              <p className="px-3 text-[10px] font-accent uppercase tracking-[0.18em] text-[#71717A] mb-1.5">
                {group.label}
              </p>
              {group.items.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    onClick={onClose}
                    className={({ isActive }) =>
                      `flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                        isActive
                          ? 'bg-gradient-brand text-white shadow-[0_4px_14px_rgba(79,70,229,0.25)]'
                          : 'text-[#475569] hover:text-[#4F46E5] hover:bg-[#EEF2FF]'
                      }`
                    }
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </NavLink>
                );
              })}
            </div>
          ))}
        </nav>

        <div className="p-3 border-t border-[#E4E4E7]">
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs font-medium text-red-600 hover:bg-red-50 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
};

export default AdminSidebar;
