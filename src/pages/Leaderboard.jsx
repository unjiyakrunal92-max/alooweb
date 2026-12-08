import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import '../styles/LandingTheme.css';
import '../styles/Leaderboard.css';
import Footer from '../components/Footer';
import {
  MdLeaderboard,
  MdSearch,
  MdStar,
  MdAccessTime,
  MdAttachMoney,
  MdFlashOn,
  MdNavigateBefore,
  MdNavigateNext,
  MdEmojiEvents,
  MdPeople,
  MdClose,
  MdOpenInNew,
} from 'react-icons/md';
import {
  fetchPlayers,
  getAvatarUrl,
  formatMoney,
  formatPlaytime,
  sortPlayers,
  isUsingMockData,
} from '../utils/api';
import DemoBanner from '../components/DemoBanner';
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Tabs,
  TabsList,
  TabsTrigger,
  Input,
} from '../components/ui';
import {
  PixelStarCrown,
  PixelCrown,
  PixelCoin,
  PixelSword,
} from '../components/ui/PixelIcons';

const PAGE_SIZE = 10;

const TABS = [
  { id: 'money', label: 'Net Worth', icon: <PixelCoin />, sortKey: 'money' },
  { id: 'kills', label: 'Kills', icon: <PixelSword />, sortKey: 'kills' },
  { id: 'time', label: 'Playtime', icon: <MdAccessTime />, sortKey: 'time' },
];

const RANK_MEDALS = ['🥇', '🥈', '🥉'];

const safeSkinKey = (name) => (name || 'Steve').replace(/^\.+/, '') || 'Steve';

const SkeletonRow = ({ index }) => (
  <div className="lb-row lb-row-skeleton" style={{ animationDelay: `${index * 0.05}s` }}>
    <div className="lb-row-main">
      <div className="sk-rank" />
      <div className="lb-player">
        <div className="sk-avatar" />
        <div className="sk-info">
          <div className="sk-name" />
          <div className="sk-level" />
        </div>
      </div>
    </div>
    <div className="lb-stats-grid">
      <div className="sk-cell" />
      <div className="sk-cell" />
      <div className="sk-cell" />
      <div className="sk-cell" />
    </div>
  </div>
);

const Leaderboard = () => {
  const [players, setPlayers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [tab, setTab] = useState('money');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [demoMode, setDemoMode] = useState(false);

  const pageRef = useRef(null);
  const tableRef = useRef(null);
  const rowsRef = useRef(null);

  useEffect(() => {
    let cancelled = false;
    fetchPlayers(200)
      .then((data) => {
        if (!cancelled) {
          setPlayers(data);
          setError(null);
          setDemoMode(isUsingMockData());
        }
      })
      .catch((err) => {
        if (!cancelled) setError(err.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (loading || error || !pageRef.current) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.lb-header', {
        y: 16,
        opacity: 0,
        duration: 0.42,
        ease: 'power3.out',
        force3D: true,
        clearProps: 'transform,opacity',
      });

      if (document.querySelector('.lb-podium')) {
        gsap.from('.podium-card', {
          y: 26,
          scale: 0.97,
          opacity: 0,
          duration: 0.46,
          stagger: 0.08,
          ease: 'power3.out',
          force3D: true,
          clearProps: 'transform,opacity',
        });
      }
    }, pageRef);

    return () => ctx.revert();
  }, [loading, error]);

  useEffect(() => {
    if (loading || !rowsRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const rows = rowsRef.current.querySelectorAll('.lb-row');
    if (!rows.length) return;

    gsap.fromTo(
      rows,
      { y: 10, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.24,
        stagger: 0.025,
        ease: 'power2.out',
        force3D: true,
        clearProps: 'transform,opacity',
      },
    );
  }, [loading, tab, page, search]);

  const onlineCount = players.filter((p) => p.is_online).length;
  const activeTabMeta = TABS.find((t) => t.id === tab) || TABS[0];

  const sorted = sortPlayers(players, activeTabMeta.sortKey);
  const ranked = sorted.map((p, i) => ({ ...p, rank: i + 1 }));

  const filtered = search.trim()
    ? ranked.filter((p) => p.username?.toLowerCase().includes(search.toLowerCase().trim()))
    : ranked;

  const top3 = ranked.slice(0, 3);
  const listAll = search.trim() ? filtered : ranked.filter((p) => p.rank > 3);

  const totalPages = Math.max(1, Math.ceil(listAll.length / PAGE_SIZE));
  const pageRows = listAll.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const handleTabChange = (id) => {
    setTab(id);
    setPage(1);
  };

  const handlePageChange = (newPage) => {
    setPage(newPage);
    setTimeout(() => tableRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 40);
  };

  const handleSearch = (e) => {
    setSearch(e.target.value);
    setPage(1);
  };

  if (error) {
    return (
      <div className="landing-root lb-page">
        <div className="lb-inner">
          <Card className="lb-error-card">
            <CardContent className="lb-error-body">
              <h2>Failed to Load Leaderboard</h2>
              <p>{error}</p>
            </CardContent>
          </Card>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div ref={pageRef} className="landing-root lb-page">
      <div className="lb-inner">
        {demoMode && <DemoBanner />}

        {/* ════════ HEADER ════════ */}
        <header className="lb-header">
          <div className="lb-header-left">
            <div className="lb-badges">
              <Badge variant="gold">
                <MdLeaderboard /> Live Rankings
              </Badge>
              <Badge variant="live">
                <span className="lb-live-dot" />
                <MdPeople /> {loading ? '...' : `${onlineCount} Online`}
              </Badge>
              <Badge variant="blue">
                <MdEmojiEvents /> {loading ? '...' : `${players.length} Players`}
              </Badge>
            </div>

            <h1 className="lb-title">
              AlooSMP <span>Leaderboard</span>
            </h1>

            <p className="lb-subtitle">
              Live Season 5 rankings across Net Worth, PvP Kills, and Total Playtime. Click any
              player to inspect their full 3D profile.
            </p>
          </div>
        </header>

        {/* ════════ TOP 3 PODIUM ════════ */}
        {!loading && top3.length > 0 && (
          <section className="lb-podium-section">
            <div className="lb-podium">
              {[top3[1], top3[0], top3[2]].map((p, i) => {
                const r = i === 0 ? 2 : i === 1 ? 1 : 3;
                if (!p) return null;
                const skin = safeSkinKey(p.username);

                return (
                  <Card
                    key={p.uuid || p.username}
                    interactive
                    className={`podium-card rank-${r}`}
                  >
                    <div className="podium-top-beam" aria-hidden="true" />
                    <CardContent className="podium-body">
                      <div className="podium-top-row">
                        <Badge variant={r === 1 ? 'gold' : r === 2 ? 'blue' : 'outline'}>
                          {r === 1 ? <PixelStarCrown /> : <PixelCrown />} #{r} {activeTabMeta.label}
                        </Badge>
                        <span className="podium-medal">{RANK_MEDALS[r - 1]}</span>
                      </div>

                      <Link to={`/profile/${p.username}`} className="podium-identity-link">
                        <div className={`podium-avatar-ring rank-${r}`}>
                          <img
                            src={getAvatarUrl(skin)}
                            alt={p.username}
                            className="podium-avatar-img"
                          />
                          {p.is_online && <span className="podium-online-dot" />}
                        </div>
                        <div className="podium-player-meta">
                          <h3 className="podium-name">{p.username}</h3>
                          <span className="podium-level smp-mono">
                            <MdStar /> Level {p.player_level ?? '?'}
                          </span>
                        </div>
                      </Link>

                      <div className="podium-stats-grid">
                        <div className="podium-stat-chip emerald">
                          <span className="psc-val smp-mono">{p.kills ?? 0}</span>
                          <span className="psc-lbl">Kills</span>
                        </div>
                        <div className="podium-stat-chip gold">
                          <span className="psc-val smp-mono">{formatMoney(p.money)}</span>
                          <span className="psc-lbl">Worth</span>
                        </div>
                        <div className="podium-stat-chip sky">
                          <span className="psc-val smp-mono">{formatPlaytime(p.playtime_minutes)}</span>
                          <span className="psc-lbl">Time</span>
                        </div>
                      </div>

                      <Button
                        asChild
                        variant={r === 1 ? 'gold' : 'secondary'}
                        size="sm"
                        className="podium-profile-btn"
                      >
                        <Link to={`/profile/${p.username}`}>
                          Inspect Profile <MdOpenInNew />
                        </Link>
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </section>
        )}

        {/* ════════ RANKINGS TABLE CARD ════════ */}
        <Card className="lb-table-card" ref={tableRef}>
          <CardHeader className="ltc-header">
            <div>
              <CardTitle>Full Player Standings</CardTitle>
              <CardDescription>
                Sorted by <strong>{activeTabMeta.label}</strong> ({filtered.length} matching players)
              </CardDescription>
            </div>

            <div className="lb-controls">
              <Tabs value={tab} onValueChange={handleTabChange}>
                <TabsList>
                  {TABS.map((t) => (
                    <TabsTrigger key={t.id} value={t.id}>
                      {t.icon} {t.label}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </Tabs>

              <div className="lb-search-wrap">
                <MdSearch className="lb-search-icon" />
                <Input
                  className="lb-search"
                  placeholder="Search player IGN..."
                  value={search}
                  onChange={handleSearch}
                  aria-label="Search leaderboard player"
                />
                {search && (
                  <button
                    type="button"
                    className="lb-search-clear"
                    onClick={() => setSearch('')}
                    aria-label="Clear search"
                  >
                    <MdClose />
                  </button>
                )}
              </div>
            </div>
          </CardHeader>

          <CardContent className="ltc-body">
            <div className="lb-table-head">
              <span>#</span>
              <span>Player</span>
              <span><MdAttachMoney /> Net Worth</span>
              <span><MdFlashOn /> Kills</span>
              <span><MdClose /> Deaths</span>
              <span><MdAccessTime /> Playtime</span>
            </div>

            <div className="lb-rows" ref={rowsRef}>
              {loading ? (
                Array.from({ length: PAGE_SIZE }).map((_, i) => (
                  <SkeletonRow key={i} index={i} />
                ))
              ) : pageRows.length > 0 ? (
                pageRows.map((p) => (
                  <Link
                    to={`/profile/${p.username}`}
                    className={`lb-row ${p.rank <= 3 ? `rank-top-${p.rank}` : ''}`}
                    key={p.uuid || p.username}
                  >
                    <div className="lb-row-main">
                      <div className="lb-rank smp-mono">
                        <span className={`lb-rank-badge ${p.rank <= 3 ? `top-${p.rank}` : ''}`}>
                          {p.rank <= 3 ? RANK_MEDALS[p.rank - 1] : `#${p.rank}`}
                        </span>
                      </div>

                      <div className="lb-player">
                        <div className="lb-avatar-wrap">
                          <img
                            src={getAvatarUrl(safeSkinKey(p.username))}
                            alt={p.username}
                            className="lb-avatar-img"
                          />
                          {p.is_online && <span className="lb-online-dot" />}
                        </div>
                        <div className="lb-player-info">
                          <div className="lb-player-name">{p.username}</div>
                          <div className="lb-player-meta">
                            <span className="lb-level-badge smp-mono">
                              <MdStar /> Lvl {p.player_level ?? '?'}
                            </span>
                            {p.is_online && <span className="lb-online-badge">● Online</span>}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="lb-stats-grid">
                      <div className="lb-cell lb-cell-worth">
                        <span className="lbc-val smp-mono">{formatMoney(p.money)}</span>
                        <span className="lbc-lbl">Net Worth</span>
                      </div>
                      <div className="lb-cell lb-cell-kills">
                        <span className="lbc-val smp-mono">{p.kills ?? 0}</span>
                        <span className="lbc-lbl">Kills</span>
                      </div>
                      <div className="lb-cell lb-cell-deaths">
                        <span className="lbc-val smp-mono">{p.deaths ?? 0}</span>
                        <span className="lbc-lbl">Deaths</span>
                      </div>
                      <div className="lb-cell lb-cell-time">
                        <span className="lbc-val smp-mono">{formatPlaytime(p.playtime_minutes)}</span>
                        <span className="lbc-lbl">Playtime</span>
                      </div>
                    </div>
                  </Link>
                ))
              ) : (
                <div className="lb-empty">
                  <MdSearch className="lb-empty-icon" />
                  <div className="lb-empty-text">No players found matching &ldquo;{search}&rdquo;</div>
                </div>
              )}
            </div>

            {!loading && totalPages > 1 && (
              <div className="lb-pagination">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => handlePageChange(page - 1)}
                  disabled={page === 1}
                  aria-label="Previous page"
                >
                  <MdNavigateBefore />
                </Button>

                <div className="lb-page-numbers">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => {
                    const show = p === 1 || p === totalPages || Math.abs(p - page) <= 1;
                    const ellipsis = !show && (p === 2 || p === totalPages - 1);
                    if (ellipsis) return <span key={p} className="lb-page-ellipsis">…</span>;
                    if (!show) return null;
                    return (
                      <Button
                        key={p}
                        type="button"
                        variant={p === page ? 'primary' : 'outline'}
                        size="sm"
                        className="smp-mono"
                        onClick={() => handlePageChange(p)}
                      >
                        {p}
                      </Button>
                    );
                  })}
                </div>

                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => handlePageChange(page + 1)}
                  disabled={page === totalPages}
                  aria-label="Next page"
                >
                  <MdNavigateNext />
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <Footer />
    </div>
  );
};

export default Leaderboard;
