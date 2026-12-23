import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Wrench } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Preloader from '../components/layout/Preloader';
import ScrollProgress from '../components/layout/ScrollProgress';
import BackToTop from '../components/layout/BackToTop';
import SmoothScroll from '../components/animations/SmoothScroll';
import ErrorState from '../components/common/ErrorState';
import { useWebsite } from '../context/WebsiteContext';
import { trackAnalyticsEvent } from '../services/homepageService';

const MainLayout = () => {
  const { siteData, loading, error, refreshWebsite } = useWebsite();
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    trackAnalyticsEvent({
      eventType: 'page_view',
      path: location.pathname,
    });
  }, [location.pathname]);

  const maintenance = siteData?.settings?.maintenanceMode;

  if (maintenance?.enabled) {
    return (
      <div className="min-h-screen bg-white text-[#0F172A] flex items-center justify-center p-6 relative overflow-hidden">
        <div className="absolute inset-0 aww-grid aww-grid-mask opacity-60 pointer-events-none" />
        <div className="relative z-10 max-w-lg text-center space-y-5 aww-card rounded-3xl p-10">
          <div className="w-12 h-12 rounded-2xl bg-gradient-brand flex items-center justify-center mx-auto shadow-[0_8px_24px_rgba(79,70,229,0.28)]">
            <Wrench className="w-5 h-5 text-white" />
          </div>
          <h1 className="font-heading text-3xl font-bold text-[#0F172A]">
            {siteData?.company?.companyName || 'Maintenance Mode'}
          </h1>
          <p className="text-[#475569] leading-relaxed">{maintenance.message || ''}</p>
        </div>
      </div>
    );
  }

  return (
    <SmoothScroll>
      <div className="min-h-screen bg-white text-[#0F172A] flex flex-col relative">
        <ScrollProgress />
        <Preloader
          ready={!loading}
          company={siteData?.company}
          enabled={siteData?.settings?.preloaderEnabled !== false}
        />

        <Navbar
          company={siteData?.company}
          navigation={siteData?.navigation || []}
          socialLinks={siteData?.socialLinks || []}
        />

        <main className="flex-1 w-full bg-white">
          {error && !siteData ? (
            <div className="pt-36 pb-20 px-6 min-h-[75vh] flex items-center justify-center bg-white">
              <ErrorState message={error} onRetry={refreshWebsite} />
            </div>
          ) : (
            <Outlet />
          )}
        </main>

        <Footer
          footer={siteData?.footer}
          company={siteData?.company}
          socialLinks={siteData?.socialLinks || []}
          platforms={siteData?.platforms || []}
          services={siteData?.services || []}
        />

        <BackToTop />
      </div>
    </SmoothScroll>
  );
};

export default MainLayout;
