import React from 'react';
import { HOSTING_ASSETS, PRIMENODES_LINKS } from '../data/hostingData';

const HostingSubNav = ({ onScrollTo }) => {
  return (
    <nav className="ht-subnav" aria-label="PrimeNodes Hosting Navigation">
      <div className="ht-container ht-subnav-inner">
        <a
          href="#ht-top"
          className="ht-brand"
          onClick={(e) => {
            e.preventDefault();
            onScrollTo('ht-top');
          }}
        >
          <img src={HOSTING_ASSETS.logoSvg} alt="PrimeNodes" />
          <h2>
            Prime<span>Nodes</span>
          </h2>
        </a>

        <ul className="ht-nav-list">
          <li>
            <button
              type="button"
              className="ht-nav-link"
              onClick={() => onScrollTo('ht-plans')}
            >
              Plans
            </button>
          </li>
          <li>
            <button
              type="button"
              className="ht-nav-link"
              onClick={() => onScrollTo('ht-features')}
            >
              Features
            </button>
          </li>
          <li>
            <button
              type="button"
              className="ht-nav-link"
              onClick={() => onScrollTo('ht-locations')}
            >
              Locations
            </button>
          </li>
          <li>
            <button
              type="button"
              className="ht-nav-link"
              onClick={() => onScrollTo('ht-reviews')}
            >
              Reviews
            </button>
          </li>
          <li>
            <button
              type="button"
              className="ht-nav-link"
              onClick={() => onScrollTo('ht-faq')}
            >
              FAQ
            </button>
          </li>

          <li className="ht-nav-cta-group">
            <a
              href={PRIMENODES_LINKS.panel}
              target="_blank"
              rel="noopener noreferrer"
              className="ht-panel-link-btn"
            >
              Game Panel
            </a>
            <a
              href={PRIMENODES_LINKS.discord}
              target="_blank"
              rel="noopener noreferrer"
              className="ht-login-btn"
            >
              <img src={HOSTING_ASSETS.userSvg} alt="" /> Join Discord
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default HostingSubNav;
