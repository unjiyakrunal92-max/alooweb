import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import { AmbientBackdrop } from './components/ui';
import Navbar from './components/Navbar';
import ScrollToTop from './components/ScrollToTop';
import SEOHead from './components/SEOHead';
import Home from './pages/Home';
import Maps from './pages/Maps';
import Leaderboard from './pages/Leaderboard';
import Profile from './pages/Profile';
import Donators from './pages/Donators';
import Vote from './pages/Vote';
import Rules from './pages/Rules';
import Contact from './pages/Contact';
import TwoBTwoT from './pages/TwoBTwoT';
import Store from './pages/Store';
import HostingPage from './hosting/HostingPage';
import HostingPopup from './hosting/components/HostingPopup';
import AnarchyPopup from './components/AnarchyPopup';

function App() {
  return (
    <BrowserRouter>
      <SEOHead />
      <AmbientBackdrop />
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/maps" element={<Maps />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
        <Route path="/profile/:username" element={<Profile />} />
        <Route path="/vote" element={<Vote />} />
        <Route path="/donators" element={<Donators />} />
        <Route path="/rules" element={<Rules />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/2b2t-india" element={<TwoBTwoT />} />
        <Route path="/2b2t" element={<TwoBTwoT />} />
        <Route path="/store" element={<Store />} />
        <Route path="/ranks" element={<Store />} />
        <Route path="/hosting/*" element={<HostingPage />} />
      </Routes>
      <HostingPopup />
      <AnarchyPopup />
      <Analytics />
    </BrowserRouter>
  );
}

export default App;