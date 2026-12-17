import React, { useState } from 'react';
import {
  MdBolt,
  MdMemory,
  MdSpeed,
  MdStorage,
  MdSettingsEthernet,
  MdBackup,
  MdCheckCircle,
  MdShield,
  MdLocationOn,
  MdLan,
  MdAdd,
  MdRemove,
  MdClose,
  MdArrowForward,
} from 'react-icons/md';
import {
  PRIMENODES_LINKS,
  HOSTING_ASSETS,
  HOSTING_FEATURES,
  MINECRAFT_BUDGET_PLANS,
  BUDGET_INFO_HIGHLIGHTS,
  MINECRAFT_PREMIUM_PLANS,
  PREMIUM_INFO_HIGHLIGHTS,
  VPS_TIERS,
  VPS_DISTROS,
  MAP_LOCATIONS,
  CUSTOMER_REVIEWS,
  INCLUDED_GAME_FEATURES,
  SPECS_COMPARISON,
  GAME_PANEL_TABS,
  HOSTING_FAQS,
} from '../data/hostingData';

const HostingHome = ({ onScrollTo }) => {
  // Plan selector right above plans on Home: 'budget' | 'premium' | 'vps'
  const [selectedPlanTab, setSelectedPlanTab] = useState('budget');
  const [vpsStep, setVpsStep] = useState(1);
  const [activePanelTab, setActivePanelTab] = useState(GAME_PANEL_TABS[0].id);
  const [openFaqIdx, setOpenFaqIdx] = useState(0);
  const [trailerOpen, setTrailerOpen] = useState(false);

  const mcPlans =
    selectedPlanTab === 'budget' ? MINECRAFT_BUDGET_PLANS : MINECRAFT_PREMIUM_PLANS;
  const infoHighlights =
    selectedPlanTab === 'budget' ? BUDGET_INFO_HIGHLIGHTS : PREMIUM_INFO_HIGHLIGHTS;

  const selectedVps = VPS_TIERS.find((t) => t.step === vpsStep) || VPS_TIERS[0];
  const currentPanelTab =
    GAME_PANEL_TABS.find((t) => t.id === activePanelTab) || GAME_PANEL_TABS[0];

  return (
    <>
      {/* ── HERO ── */}
      <div className="ht-header" id="ht-top">
        <div className="ht-container ht-hero-grid">
          <div>
            <div className="ht-hero-badge">
              <span className="ht-hero-badge-label">
                <MdBolt /> Official Partner
              </span>
              <strong>Code: {PRIMENODES_LINKS.promoCode} • 10% OFF First Month</strong>
            </div>
            <h2 className="ht-header-h2">
              Powerful <span className="ht-blue">Minecraft</span> &amp; VPS Hosting
            </h2>
            <p className="ht-header-p">
              Deploy lag-free Minecraft Java &amp; Bedrock servers starting at just ₹40/month or
              Intel Platinum VPS nodes in <strong>India (Mumbai, Delhi, Noida) &amp; Singapore</strong>
              .
            </p>
            <div className="ht-hero-actions">
              <button
                type="button"
                className="ht-primary-btn"
                onClick={() => onScrollTo('ht-plans')}
              >
                View Minecraft &amp; VPS Plans{' '}
                <img loading="lazy" decoding="async" src={HOSTING_ASSETS.arrowRightSvg} alt="" />
              </button>
              <a
                href={PRIMENODES_LINKS.panel}
                target="_blank"
                rel="noopener noreferrer"
                className="ht-outline-btn"
              >
                Open Game Panel
              </a>
            </div>
          </div>

          <div className="ht-header-img">
            <img src={HOSTING_ASSETS.vectorGamer} alt="PrimeNodes Gamer Illustration" />
          </div>
        </div>
      </div>

      {/* ── MINECRAFT & VPS PLANS DIRECTLY ON HOME ── */}
      <div className="ht-products-band" id="ht-plans">
        <div className="ht-container">
          <div className="ht-plans-header">
            <div className="ht-site-title center" style={{ marginBottom: '12px' }}>
              <h2>
                {selectedPlanTab === 'budget' && 'PrimeNodes Budget Plans'}
                {selectedPlanTab === 'premium' && 'PrimeNodes Performance Plans'}
                {selectedPlanTab === 'vps' && 'Intel Platinum 8269CY / 8169 VPS Plans'}
              </h2>
              <p>
                Choose between Budget Minecraft, Performance (Premium) Minecraft, or India Noida
                VPS Hosting — use code <strong>{PRIMENODES_LINKS.promoCode}</strong> for 10% OFF!
              </p>
            </div>

            {/* Option Switcher Above Plans: Budget | Premium | VPS Hosting */}
            <div className="ht-btn-switcher" role="tablist" aria-label="Hosting Plan Category">
              <button
                type="button"
                role="tab"
                aria-selected={selectedPlanTab === 'budget'}
                className={`ht-switcher-tab ${selectedPlanTab === 'budget' ? 'active' : ''}`}
                onClick={() => setSelectedPlanTab('budget')}
              >
                Budget
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={selectedPlanTab === 'premium'}
                className={`ht-switcher-tab ${selectedPlanTab === 'premium' ? 'active' : ''}`}
                onClick={() => setSelectedPlanTab('premium')}
              >
                Premium
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={selectedPlanTab === 'vps'}
                className={`ht-switcher-tab ${selectedPlanTab === 'vps' ? 'active' : ''}`}
                onClick={() => setSelectedPlanTab('vps')}
              >
                VPS Hosting
              </button>
            </div>
          </div>

          {selectedPlanTab === 'vps' ? (
            /* ── VPS HOSTING INTERACTIVE SLIDER + FULL PLAT-6..64 GRID ── */
            <div style={{ marginTop: '28px' }}>
              <div className="ht-vps-card">
                <div className="ht-vps-slider-head">
                  <span className="ht-vps-tier-badge">{selectedVps.name}</span>
                  <span className="ht-vps-loc-pill">
                    <MdLocationOn /> {selectedVps.location}
                  </span>
                </div>

                <input
                  type="range"
                  min="1"
                  max="8"
                  step="1"
                  value={vpsStep}
                  onChange={(e) => setVpsStep(Number(e.target.value))}
                  className="ht-vps-slider"
                  aria-label="Select VPS Plan Tier"
                />

                <div className="ht-vps-row">
                  <div className="ht-vps-metrics">
                    <div>
                      <span className="ht-vps-val">{selectedVps.core}</span>
                      <span className="ht-vps-label">Intel Platinum 8269CY/8169</span>
                    </div>
                    <div>
                      <span className="ht-vps-val">{selectedVps.ram}</span>
                      <span className="ht-vps-label">Memory</span>
                    </div>
                    <div>
                      <span className="ht-vps-val">{selectedVps.ssd}</span>
                      <span className="ht-vps-label">NVMe Storage</span>
                    </div>
                    <div>
                      <span className="ht-vps-val">{selectedVps.bw}</span>
                      <span className="ht-vps-label">DDoS Mitigated</span>
                    </div>
                  </div>

                  <div className="ht-vps-total-card">
                    <div>
                      <span className="ht-vps-val">{selectedVps.price}</span>
                      <span className="ht-vps-label">India - Noida</span>
                    </div>
                    <a
                      href={PRIMENODES_LINKS.discord}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ht-plan-btn"
                    >
                      Order Now
                    </a>
                  </div>
                </div>
              </div>

              {/* All 8 Intel Platinum VPS Plan Cards */}
              <div className="ht-plans-4grid" style={{ marginTop: '24px' }}>
                {VPS_TIERS.map((tier) => (
                  <div
                    key={tier.name}
                    className={`ht-plan-card ${vpsStep === tier.step ? 'is-selected' : ''}`}
                    onClick={() => setVpsStep(tier.step)}
                  >
                    <h2>
                      <span>{tier.name}</span>
                      <MdArrowForward className="ht-card-title-arrow" />
                    </h2>
                    <div className="ht-plan-price-box">{tier.price}</div>
                    <ul className="ht-spec-icon-list">
                      <li>
                        <MdMemory className="ht-spec-ic" />
                        <span>{tier.ram}</span>
                      </li>
                      <li>
                        <MdSpeed className="ht-spec-ic" />
                        <span>{tier.core}</span>
                      </li>
                      <li>
                        <MdStorage className="ht-spec-ic" />
                        <span>{tier.ssd}</span>
                      </li>
                      <li>
                        <MdLan className="ht-spec-ic" />
                        <span>{tier.bw}</span>
                      </li>
                      <li>
                        <MdShield className="ht-spec-ic" />
                        <span>{tier.ddos}</span>
                      </li>
                      <li>
                        <MdLocationOn className="ht-spec-ic" />
                        <span>{tier.location}</span>
                      </li>
                    </ul>
                    <div style={{ textAlign: 'center', marginTop: '14px' }}>
                      <a
                        href={PRIMENODES_LINKS.discord}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ht-plan-btn"
                        onClick={(e) => e.stopPropagation()}
                      >
                        Order Now
                      </a>
                    </div>
                  </div>
                ))}
              </div>

              {/* 1-Click Linux OS Distros */}
              <div className="ht-vps-distros-box">
                <h3>1-Click OS Distributions Included</h3>
                <div className="ht-distro-grid">
                  {VPS_DISTROS.map((distro) => (
                    <div key={distro.name}>
                      <img loading="lazy" decoding="async" src={distro.img} alt={distro.name} />
                      <h4>{distro.name}</h4>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            /* ── MINECRAFT BUDGET / PERFORMANCE PLANS (8 PLANS IN 4-COL GRID) ── */
            <>
              <div className="ht-plans-4grid" style={{ marginTop: '28px' }}>
                {mcPlans.map((plan) => (
                  <div className="ht-plan-card" key={plan.name}>
                    <h2>
                      <span>{plan.name}</span>
                      <MdArrowForward className="ht-card-title-arrow" />
                    </h2>
                    <div className="ht-plan-price-box">{plan.price}</div>
                    <h3 className="ht-plan-ram">{plan.ram} RAM</h3>

                    <ul className="ht-spec-icon-list">
                      <li>
                        <MdSpeed className="ht-spec-ic" />
                        <span>CPU: <strong>{plan.cpu}</strong></span>
                      </li>
                      <li>
                        <MdMemory className="ht-spec-ic" />
                        <span>RAM: <strong>{plan.ram}</strong></span>
                      </li>
                      <li>
                        <MdStorage className="ht-spec-ic" />
                        <span>Storage: <strong>{plan.storage}</strong></span>
                      </li>
                      {plan.ports && (
                        <li>
                          <MdSettingsEthernet className="ht-spec-ic" />
                          <span>Ports: <strong>{plan.ports}</strong></span>
                        </li>
                      )}
                      {plan.backups && (
                        <li>
                          <MdBackup className="ht-spec-ic" />
                          <span>Backup slot: <strong>{plan.backups}</strong></span>
                        </li>
                      )}
                    </ul>

                    <div style={{ textAlign: 'center', marginTop: '16px' }}>
                      <a
                        href={PRIMENODES_LINKS.discord}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ht-plan-btn"
                      >
                        Order now
                      </a>
                    </div>
                  </div>
                ))}
              </div>

              {/* Additional Info / Node Specifications Strip */}
              <div className="ht-node-specs-strip">
                {infoHighlights.map((info) => (
                  <span key={info} className="ht-node-spec-pill">
                    <MdCheckCircle /> {info}
                  </span>
                ))}
              </div>

              {/* Custom Plan CTA */}
              <div className="ht-unlimited-card">
                <span className="ht-unlimited-title">
                  {selectedPlanTab === 'budget'
                    ? 'Need a Custom Budget Plan?'
                    : 'Powered by AMD EPYC 7xxx / 9xxx Nodes'}
                </span>
                <span className="ht-unlimited-sub">
                  {selectedPlanTab === 'budget'
                    ? 'Custom RAM, CPU & NVMe allocations available on request'
                    : '256GB 3600MHz DDR4 • 6x 1TB NVMe SSD • 99.99% Uptime'}
                </span>
                <a
                  href={PRIMENODES_LINKS.discord}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ht-plan-btn"
                >
                  Join Discord to Order
                </a>
              </div>

              {/* Budget vs Performance Comparison Table */}
              <div style={{ marginTop: '48px' }}>
                <div className="ht-site-title center">
                  <h2>Budget vs Performance (Premium)</h2>
                </div>
                <div className="ht-specs-wrap">
                  <table className="ht-specs-table">
                    <thead>
                      <tr>
                        <th />
                        <th className="ht-premium-col">Performance</th>
                        <th className="ht-budget-col">Budget</th>
                      </tr>
                    </thead>
                    <tbody>
                      {SPECS_COMPARISON.map((row) => (
                        <tr key={row.label}>
                          <td className="ht-spec-label">{row.label}</td>
                          <td className="ht-premium-col">
                            {row.isCheck ? (
                              <MdCheckCircle className="ht-yellow ht-table-check" />
                            ) : (
                              row.premium
                            )}
                          </td>
                          <td className="ht-budget-col">
                            {row.isCheck ? (
                              <MdCheckCircle className="ht-yellow ht-table-check" />
                            ) : (
                              row.budget
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* ── CORE HOSTING FEATURES ── */}
      <div className="ht-section" id="ht-features">
        <div className="ht-container">
          <div className="ht-site-title center" style={{ marginBottom: '36px' }}>
            <h2>Why Choose PrimeNodes?</h2>
            <p>Everything included for reliable Minecraft and VPS performance</p>
          </div>
          <div className="ht-features-grid">
            {HOSTING_FEATURES.map((feat) => (
              <div className="ht-feature-box" key={feat.title}>
                <img loading="lazy" decoding="async" src={feat.icon} alt={feat.title} />
                <h5>{feat.title}</h5>
                <p>{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── PROCESSOR & INCLUDED CHECKLIST ── */}
      <div
        className="ht-tech-processor"
        style={{
          backgroundImage: `linear-gradient(rgba(26, 28, 30, 0.9), rgba(26, 28, 30, 0.9)), url(${HOSTING_ASSETS.techBgPng})`,
        }}
      >
        <div className="ht-container ht-two-col">
          <div style={{ textAlign: 'center' }}>
            <img loading="lazy" decoding="async"
              src={HOSTING_ASSETS.cpusWebp}
              alt="PrimeNodes High Performance Processors"
              style={{ maxWidth: '100%', height: 'auto' }}
            />
          </div>
          <div>
            <h2>Intel Platinum &amp; AMD EPYC Nodes</h2>
            <p>
              Every PrimeNodes Minecraft &amp; VPS server runs on dedicated compute hardware with
              NVMe storage and zero resource overselling — keeping chunk loading, farms, and combat
              buttery smooth.
            </p>
            <div className="ht-check-cols" style={{ margin: '18px 0 0', maxWidth: '100%' }}>
              {INCLUDED_GAME_FEATURES.map((col, idx) => (
                <ul className="ht-check-list" key={idx}>
                  {col.map((item) => (
                    <li key={item}>
                      <MdCheckCircle className="ht-check-ic" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── WORLD MAP LOCATIONS (INDIA & SINGAPORE) ── */}
      <div className="ht-locations" id="ht-locations">
        <div className="ht-container ht-locations-grid">
          <div className="ht-map-content">
            <img loading="lazy" decoding="async" src={HOSTING_ASSETS.worldMapPng} alt="India and Singapore Server Locations" />
            {MAP_LOCATIONS.map((loc) => (
              <span key={loc.id} className={`ht-loc-mark ${loc.className}`}>
                <span>{loc.label}</span>
              </span>
            ))}
          </div>
          <div>
            <h2>Choose 2 Locations: India &amp; Singapore</h2>
            <p>
              PrimeNodes operates low-latency nodes across <strong>India (Mumbai, Delhi, Noida)</strong>{' '}
              and <strong>Singapore</strong>. Enjoy up to 99.99% uptime, direct routing for Indian
              &amp; Asian players, and automated game-aware DDoS protection around the clock.
            </p>
          </div>
        </div>
      </div>

      {/* ── GAME PANEL SHOWCASE ── */}
      <div className="ht-section ht-panel" id="ht-panel">
        <div className="ht-container ht-two-col">
          <div>
            <h2>Enterprise Grade Game Panel</h2>
            <p>
              Manage your Minecraft server effortlessly from <strong>panel.primenodes.in</strong>{' '}
              with live console controls, full file manager access, plugin installers, and sub-user
              roles.
            </p>
            <ul className="ht-panel-ul" style={{ marginBottom: '22px' }}>
              <li>
                <img loading="lazy" decoding="async" src={HOSTING_ASSETS.webConsoleSvg} alt="" /> Web Console
              </li>
              <li>
                <img loading="lazy" decoding="async" src={HOSTING_ASSETS.ftpSvg} alt="" /> File Management
              </li>
              <li>
                <img loading="lazy" decoding="async" src={HOSTING_ASSETS.modSvg} alt="" /> Auto Mod Installations
              </li>
              <li>
                <img loading="lazy" decoding="async" src={HOSTING_ASSETS.subUsersSvg} alt="" /> Sub User Creation
              </li>
            </ul>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <a
                href={PRIMENODES_LINKS.panel}
                target="_blank"
                rel="noopener noreferrer"
                className="ht-primary-btn"
              >
                Open Game Panel <img loading="lazy" decoding="async" src={HOSTING_ASSETS.arrowRightSvg} alt="" />
              </a>
              <button
                type="button"
                className="ht-outline-btn"
                onClick={() => setTrailerOpen(true)}
              >
                Watch Minecraft Preview
              </button>
            </div>
          </div>

          <div className="ht-panel-frame">
            <div className="ht-panel-tabs">
              {GAME_PANEL_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  className={`ht-panel-tab-btn ${activePanelTab === tab.id ? 'active' : ''}`}
                  onClick={() => setActivePanelTab(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <div>
              <h3 style={{ margin: '0 0 8px', color: '#fff', fontSize: '20px' }}>
                {currentPanelTab.label}
              </h3>
              <p style={{ margin: 0, color: '#e6e8e9', fontSize: '14px' }}>
                {currentPanelTab.desc}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ── CUSTOMER REVIEWS (KRUNAL, RAHUL BISWAS, GTRONN) ── */}
      <div className="ht-section" id="ht-reviews" style={{ paddingTop: '2rem' }}>
        <div className="ht-container">
          <div className="ht-site-title center" style={{ marginBottom: '32px' }}>
            <h2>Our Customers Know Us Best</h2>
            <p>Trusted by server owners and creators across India</p>
          </div>

          <div className="ht-reviews-grid ht-reviews-3col">
            {CUSTOMER_REVIEWS.map((rev) => (
              <div className="ht-review-card" key={rev.author}>
                <div>
                  <div className="ht-review-stars">
                    {Array.from({ length: rev.stars }).map((_, idx) => (
                      <img loading="lazy" decoding="async" key={idx} src={HOSTING_ASSETS.starSvg} alt="Star" />
                    ))}
                  </div>
                  <h3>{rev.title}</h3>
                  <p>{rev.text}</p>
                </div>
                <div className="ht-review-author-wrap">
                  <span className="ht-review-author">{rev.author}</span>
                  <span className="ht-review-role">{rev.role}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="ht-reviews-footer">
            <h3>All reviews verified by</h3>
            <a
              href="https://www.trustpilot.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img loading="lazy" decoding="async" src={HOSTING_ASSETS.trustpilotSvg} alt="Trustpilot" />
            </a>
          </div>
        </div>
      </div>

      {/* ── FAQ ACCORDION ── */}
      <div className="ht-faq-band" id="ht-faq">
        <div className="ht-container">
          <div className="ht-site-title center" style={{ marginBottom: '30px' }}>
            <h2>Frequently Asked Questions</h2>
          </div>

          <div className="ht-faq-grid">
            {HOSTING_FAQS.map((item, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div className="ht-faq-item" key={item.q}>
                  <button
                    type="button"
                    className={`ht-faq-btn ${isOpen ? 'open' : ''}`}
                    onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                  >
                    <span>{item.q}</span>
                    {isOpen ? <MdRemove /> : <MdAdd />}
                  </button>
                  {isOpen && <div className="ht-faq-body">{item.a}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── MINECRAFT PREVIEW MODAL ── */}
      {trailerOpen && (
        <div
          className="ht-modal-backdrop"
          onClick={() => setTrailerOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <div className="ht-modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="ht-modal-header">
              <strong style={{ color: '#fff' }}>Minecraft Hosting — PrimeNodes</strong>
              <button
                type="button"
                onClick={() => setTrailerOpen(false)}
                aria-label="Close modal"
              >
                <MdClose />
              </button>
            </div>
            <div className="ht-video-ratio">
              <iframe
                src="https://www.youtube.com/embed/MmB9b5njVbA"
                title="Minecraft Hosting Trailer"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default HostingHome;
