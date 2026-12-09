import { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import { AmbientBackdrop } from './components/ui';
import Navbar from './components/Navbar';
import ScrollToTop from './components/ScrollToTop';
import SEOHead from './components/SEOHead';
import Home from './pages/Home';

const Maps = lazy(() => import('./pages/Maps'));
const Leaderboard = lazy(() => import('./pages/Leaderboard'));
const Profile = lazy(() => import('./pages/Profile'));
const Donators = lazy(() => import('./pages/Donators'));
const Vote = lazy(() => import('./pages/Vote'));
const Rules = lazy(() => import('./pages/Rules'));
const Contact = lazy(() => import('./pages/Contact'));
const Store = lazy(() => import('./pages/Store'));
const HostingPage = lazy(() => import('./hosting/HostingPage'));
const HostingPopup = lazy(() => import('./hosting/components/HostingPopup'));

function App() {
  return (
    <BrowserRouter>
      <SEOHead />
      <AmbientBackdrop />
      <ScrollToTop />
      <Navbar />
      <main id="main-content">
        <Suspense fallback={null}>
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
            <Route path="/hosting/*" element={<HostingPage />} />
          </Routes>
        </Suspense>
      </main>
      <Suspense fallback={null}>
        <HostingPopup />
      </Suspense>
      <Analytics />
    </BrowserRouter>
  );
}

export default App;
