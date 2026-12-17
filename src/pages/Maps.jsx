import { useState } from 'react';
import '../styles/Maps.css';
import {
  MdMap,
  MdPublic,
  MdLocalFireDepartment,
  MdAutoAwesome,
  MdFullscreen,
  MdStraighten,
  MdShield,
} from 'react-icons/md';
import Footer from '../components/Footer';

// ── World Tabs ──
// These IDs match exactly what Squaremap uses to load your worlds
const WORLDS = [
  { id: 'playworld',         label: 'Overworld', icon: <MdPublic />,             cls: '' },
  { id: 'playworld_nether',  label: 'Nether',    icon: <MdLocalFireDepartment />, cls: 'nether' },
  { id: 'playworld_the_end', label: 'The End',   icon: <MdAutoAwesome />,       cls: 'end' },
];

// ── World Info ──
const WORLD_INFO = {
  playworld: [
    { icon: <MdStraighten />, val: '6000 x 6000', label: 'World Border', color: '' },
    { icon: <MdShield />,     val: 'Protected',   label: 'Spawn Zone',   color: 'green' },
  ],
  playworld_nether: [
    { icon: <MdStraighten />, val: '1500 x 1500', label: 'World Border', color: 'red' },
    { icon: <MdShield />,     val: 'PvP Zone',    label: 'Combat Status', color: 'red' },
  ],
  playworld_the_end: [
    { icon: <MdStraighten />, val: '1000 x 1000', label: 'World Border', color: 'purple' },
    { icon: <MdShield />,     val: 'PvP Zone',    label: 'Combat Status', color: 'red' },
  ],
};

const Maps = () => {
  const [world, setWorld] = useState('playworld');

  // 1. Check if you are running on localhost
  const isLocalhost = window.location.hostname === 'localhost';

  // 2. Select the base URL depending on development vs production env
  const MAP_BASE_URL = isLocalhost 
    ? 'http://163.61.39.244:25880' 
    : '/live-map-proxy';

  // The URL changes dynamically when a user clicks a tab
  const currentMapUrl = `${MAP_BASE_URL}/?world=${world}`;

  const selected = WORLDS.find(w => w.id === world);

  return (
    <>
      <div className="maps-page">
        <div className="maps-inner">
          <header>
            <div className="map-label"><MdMap /> Season 5</div>
            <h1>World <span>maps</span></h1>
            <p>Choose a dimension for an illustrated preview.</p>
          </header>
          <div className="map-options" role="group" aria-label="Choose dimension">
            {WORLDS.map(w => (
              <button key={w.id} type="button" aria-pressed={world === w.id}
                className={w.cls} onClick={() => setWorld(w.id)}>
                <span className="map-scene" aria-hidden="true" />
                <span className="map-name">{w.icon} {w.label}</span>
              </button>
            ))}
          </div>
          <section className={'map-frame ' + selected.cls} aria-live="polite">
            <div className="map-panorama" key={world}>
              <div className="map-scene" aria-hidden="true" />
              <div className="map-caption">
                <span>Interactive map coming soon</span>
                <h2>{selected.label}</h2>
              </div>
            </div>
            <div className="map-info">
              {WORLD_INFO[world].map(info => (
                <div key={info.label}>
                  {info.icon}<span><small>{info.label}</small>{info.val}</span>
                </div>
              ))}
              <a href={currentMapUrl} target="_blank" rel="noopener noreferrer">
                <MdFullscreen /> Open Squaremap
              </a>
            </div>
          </section>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Maps;
