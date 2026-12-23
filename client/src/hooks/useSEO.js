import { useEffect } from 'react';
import { fetchPublicSeo } from '../services/homepageService';

const setMetaTag = (name, content, isProperty = false) => {
  if (!content) return;
  const selector = isProperty ? `meta[property="${name}"]` : `meta[name="${name}"]`;
  let tag = document.querySelector(selector);
  if (!tag) {
    tag = document.createElement('meta');
    if (isProperty) tag.setAttribute('property', name);
    else tag.setAttribute('name', name);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
};

export const useSEO = ({ pageKey, override = null, fallbackTitle = '' } = {}) => {
  useEffect(() => {
    let active = true;

    const applyMeta = (meta) => {
      if (!active) return;
      const title = meta?.metaTitle || fallbackTitle;
      if (title) document.title = title;
      if (meta?.metaDescription) {
        setMetaTag('description', meta.metaDescription);
        setMetaTag('og:description', meta.metaDescription, true);
      }
      if (meta?.metaTitle) {
        setMetaTag('og:title', meta.metaTitle, true);
      }
      if (Array.isArray(meta?.keywords) && meta.keywords.length > 0) {
        setMetaTag('keywords', meta.keywords.join(', '));
      }
      const ogUrl = typeof meta?.ogImage === 'string' ? meta.ogImage : meta?.ogImage?.url;
      if (ogUrl) {
        setMetaTag('og:image', ogUrl, true);
      }
      if (meta?.canonicalUrl) {
        let link = document.querySelector("link[rel='canonical']");
        if (!link) {
          link = document.createElement('link');
          link.rel = 'canonical';
          document.head.appendChild(link);
        }
        link.href = meta.canonicalUrl;
      }
    };

    if (override) {
      applyMeta(override);
      return () => {
        active = false;
      };
    }

    if (pageKey) {
      fetchPublicSeo(pageKey)
        .then(applyMeta)
        .catch(() => {
          if (fallbackTitle) document.title = fallbackTitle;
        });
    } else if (fallbackTitle) {
      document.title = fallbackTitle;
    }

    return () => {
      active = false;
    };
  }, [pageKey, override, fallbackTitle]);
};
