import Footer from '../components/Footer';
import { useCallback } from 'react';
import './styles/Hosting.css';
import { HOSTING_ASSETS } from './data/hostingData';
import HostingSubNav from './components/HostingSubNav';
import HostingHome from './components/HostingHome';
import HostingFooter from './components/HostingFooter';

const HostingPage = () => {
  const handleScrollTo = useCallback((sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'auto', block: 'start' });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  return (
    <>
      <div className="ht-root">
        <div className="ht-object-1">
          <img src={HOSTING_ASSETS.vectorObject1} alt="" />
        </div>

        <HostingSubNav onScrollTo={handleScrollTo} />

        <div>
          <HostingHome onScrollTo={handleScrollTo} />
        </div>

        <HostingFooter onScrollTo={handleScrollTo} />
      </div>
      <Footer />
    </>
  );
};

export default HostingPage;
