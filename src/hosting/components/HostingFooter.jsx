import React from 'react';
import { HOSTING_ASSETS, PRIMENODES_LINKS } from '../data/hostingData';

const HostingFooter = ({ onScrollTo }) => {
  return (
    <>
      <footer className="ht-footer">
        <div className="ht-container">
          <div className="ht-need-more">
            <div>
              <h2>Need to know more?</h2>
              <p>
                Have questions about our Budget, Premium Minecraft plans, or VPS Hosting? Join our
                Discord server or open your Game Panel anytime — our team is here 24/7!
              </p>
            </div>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <a
                href={PRIMENODES_LINKS.panel}
                target="_blank"
                rel="noopener noreferrer"
                className="ht-panel-link-btn"
                style={{ padding: '11px 26px', borderRadius: '50px' }}
              >
                Game Panel
              </a>
              <a
                href={PRIMENODES_LINKS.discord}
                target="_blank"
                rel="noopener noreferrer"
                className="ht-primary-btn"
              >
                Join Discord
              </a>
            </div>
          </div>

          <div className="ht-footer-cols">
            <div className="ht-footer-link-groups">
              <div className="ht-footer-col">
                <h4>Hosting Plans</h4>
                <ul>
                  <li>
                    <button type="button" onClick={() => onScrollTo('ht-plans')}>
                      Minecraft Budget
                    </button>
                  </li>
                  <li>
                    <button type="button" onClick={() => onScrollTo('ht-plans')}>
                      Minecraft Premium
                    </button>
                  </li>
                  <li>
                    <button type="button" onClick={() => onScrollTo('ht-plans')}>
                      VPS Hosting
                    </button>
                  </li>
                </ul>
              </div>

              <div className="ht-footer-col">
                <h4>Client Access</h4>
                <ul>
                  <li>
                    <a
                      href={PRIMENODES_LINKS.panel}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Game Panel
                    </a>
                  </li>
                  <li>
                    <a
                      href={PRIMENODES_LINKS.discord}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Discord Support
                    </a>
                  </li>
                  <li>
                    <button type="button" onClick={() => onScrollTo('ht-faq')}>
                      Hosting FAQ
                    </button>
                  </li>
                </ul>
              </div>

              <div className="ht-footer-col">
                <h4>Locations</h4>
                <ul>
                  <li>
                    <button type="button" onClick={() => onScrollTo('ht-locations')}>
                      India Node
                    </button>
                  </li>
                  <li>
                    <button type="button" onClick={() => onScrollTo('ht-locations')}>
                      Singapore Node
                    </button>
                  </li>
                  <li>
                    <button type="button" onClick={() => onScrollTo('ht-reviews')}>
                      Verified Reviews
                    </button>
                  </li>
                </ul>
              </div>
            </div>

            <div>
              <div className="ht-brand" style={{ marginBottom: '10px', cursor: 'default' }}>
                <img src={HOSTING_ASSETS.logoSvg} alt="PrimeNodes" />
                <h2>
                  Prime<span>Nodes</span>
                </h2>
              </div>
              <p style={{ color: '#e6e8e9', fontSize: '14px', lineHeight: 1.65, margin: 0 }}>
                High-performance Minecraft and VPS Game Hosting across India &amp; Singapore. Use
                promo code <strong style={{ color: '#60a5fa' }}>{PRIMENODES_LINKS.promoCode}</strong>{' '}
                for 10% OFF your first month!
              </p>
            </div>
          </div>
        </div>
      </footer>

      <div className="ht-footer-bottom">
        <div className="ht-container ht-footer-bottom-inner">
          <img src={HOSTING_ASSETS.paymethodPng} alt="Payment Methods" />
          <p>&copy; 2020-2026 PrimeNodes Hosting. All Rights Reserved.</p>
        </div>
      </div>
    </>
  );
};

export default HostingFooter;
