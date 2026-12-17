import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

import { ROUTE_SEO } from '../data/routes';

export const SEOHead = () => {
  const location = useLocation();

  useEffect(() => {
    // Handle dynamic profile routes /profile/:username
    const path = location.pathname.replace(/\/+$/, '') || '/';
    let routeInfo = Object.hasOwn(ROUTE_SEO, path) ? ROUTE_SEO[path] : null;
    if (!routeInfo && location.pathname.startsWith('/profile/')) {
      const username = location.pathname.split('/')[2];
      routeInfo = {
        title: `${username}'s Player Profile | AlooSMP Stats & History`,
        description: `View real-time player stats, kills, deaths, balance, and playtime for ${username} on AlooSMP Minecraft Server.`,
      };
    }

    if (!routeInfo && location.pathname.startsWith('/hosting/')) routeInfo = ROUTE_SEO['/hosting'];
    const robots = document.querySelector('meta[name="robots"]');
    if (robots) robots.content = routeInfo ? 'index, follow, max-image-preview:large' : 'noindex, follow';
    routeInfo ??= { title: '404 | Block not found | AlooSMP', description: 'This page could not be found. Return to AlooSMP to continue playing.' };
    document.title = routeInfo.title;

    for (const [key, value] of Object.entries(routeInfo)) {
      const tags = document.querySelectorAll(
        'meta[name="' + key + '"], meta[property="og:' + key + '"], meta[name="twitter:' + key + '"]'
      );
      tags.forEach(tag => { tag.content = value; });
    }

    const canonicalUrl = `https://www.aloosmp.fun${location.pathname === '/' ? '/' : location.pathname}`;
    const twitterUrl = document.querySelector('meta[name="twitter:url"]');
    if (twitterUrl) twitterUrl.content = canonicalUrl;
    const canonicalEl = document.querySelector('link[rel="canonical"]');
    if (canonicalEl) {
      canonicalEl.setAttribute('href', canonicalUrl);
    }
    const ogUrlEl = document.querySelector('meta[property="og:url"]');
    if (ogUrlEl) {
      ogUrlEl.setAttribute('content', canonicalUrl);
    }
  }, [location.pathname]);

  return null;
};

export default SEOHead;
