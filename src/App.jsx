import { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import { AmbientBackdrop } from './components/ui';
import Navbar from './components/Navbar';
import ScrollToTop from './components/ScrollToTop';
import SEOHead from './components/SEOHead';
import Home from './pages/Home';


// Warm only local route chunks when the player shows intent to navigate.
const routeChunks = {
  maps: () => import('./pages/Maps'),
  leaderboard: () => import('./pages/Leaderboard'),
  profile: () => import('./pages/Profile'),
  donators: () => import('./pages/Donators'),
  vote: () => import('./pages/Vote'),
  rules: () => import('./pages/Rules'),
  contact: () => import('./pages/Contact'),
  store: () => import('./pages/Store'),
  auction: () => import('./pages/Auction'),
  hosting: () => import('./hosting/HostingPage'),
};

const Maps = lazy(routeChunks.maps);
const NotFound = lazy(() => import('./pages/NotFound'));
const Leaderboard = lazy(routeChunks.leaderboard);
const Profile = lazy(routeChunks.profile);
const Donators = lazy(routeChunks.donators);
const Vote = lazy(routeChunks.vote);
const Rules = lazy(routeChunks.rules);
const Contact = lazy(routeChunks.contact);
const Store = lazy(routeChunks.store);
const Auction = lazy(routeChunks.auction);
const HostingPage = lazy(routeChunks.hosting);

const warmed = new Set();
function warmLink(event) {
  const link = event.target.closest('a[href]');
  if (!link || link.origin !== window.location.origin || navigator.connection?.saveData) return;
  const segment = link.pathname.split('/')[1];
  const key = segment === 'ranks' ? 'store' : segment;
  if (!Object.hasOwn(routeChunks, key) || warmed.has(key)) return;
  warmed.add(key);
  routeChunks[key]().catch(() => warmed.delete(key));
}

function PageContent() {
  const { pathname } = useLocation();
  return (
    <Suspense fallback={null}>
      <main key={pathname} id="main-content" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/maps" element={<Maps />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
          <Route path="/profile/:username" element={<Profile />} />
          <Route path="/vote" element={<Vote />} />
          <Route path="/donators" element={<Donators />} />
          <Route path="/rules" element={<Rules />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/store" element={<Store />} />
          <Route path="/ranks" element={<Store />} />
          <Route path="/auction" element={<Auction />} />
          <Route path="/hosting/*" element={<HostingPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </Suspense>
  );
}

function App() {
  return (
    <BrowserRouter>
      <SEOHead />
      <AmbientBackdrop />
      <ScrollToTop />
      <a className="skip-world" href="#main-content">Skip to content</a>
      <div className="site-shell" onPointerOver={warmLink} onFocus={warmLink} onPointerDown={warmLink}>
        <Navbar />
        <PageContent />
      </div>
      <Analytics />
    </BrowserRouter>
  );
}

export default App;
