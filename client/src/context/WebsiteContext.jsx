import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { fetchHomepage } from '../services/homepageService';
import { useTheme } from './ThemeContext';

const WebsiteContext = createContext(null);

export const WebsiteProvider = ({ children }) => {
  const [siteData, setSiteData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { applyTheme } = useTheme();

  const refreshWebsite = useCallback(async () => {
    setError(null);
    try {
      const data = await fetchHomepage();
      setSiteData(data);
      if (data?.settings?.theme) {
        applyTheme(data.settings.theme);
      }
      if (data?.company?.favicon?.url) {
        let link = document.querySelector("link[rel~='icon']");
        if (!link) {
          link = document.createElement('link');
          link.rel = 'icon';
          document.head.appendChild(link);
        }
        link.href = data.company.favicon.url;
      }
    } catch (err) {
      setError(err.friendlyMessage || 'Failed to load website content');
    } finally {
      setLoading(false);
    }
  }, [applyTheme]);

  useEffect(() => {
    refreshWebsite();
  }, [refreshWebsite]);

  return (
    <WebsiteContext.Provider
      value={{
        siteData,
        loading,
        error,
        refreshWebsite,
      }}
    >
      {children}
    </WebsiteContext.Provider>
  );
};

export const useWebsite = () => useContext(WebsiteContext);
