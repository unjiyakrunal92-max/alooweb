import { Link } from 'react-router-dom';
import { MdHowToVote, MdEmojiEvents, MdFavorite, MdDiamond, MdChevronRight } from 'react-icons/md';
import Hero from '../components/Hero';
import OnlineTicker from '../components/OnlineTicker';
import Features from '../components/Features';
import ServerOverview from '../components/ServerOverview';
import Gallery from '../components/Gallery';
import HowToJoin from '../components/HowToJoin';
import { FAQ } from '../components/FAQ';
import Community from '../components/Community';
import Footer from '../components/Footer';
import '../styles/LandingTheme.css';

const shortcuts = [
  ['/vote', MdHowToVote, 'Vote for keys', 'Claim daily rewards', '#b0ed66'],
  ['/leaderboard', MdEmojiEvents, 'Leaderboard', 'See top players', '#ffcf55'],
  ['/donators', MdFavorite, 'Donators', 'Meet our supporters', 'var(--mc-grass)'],
  ['/store', MdDiamond, 'Server ranks', 'Compare perks', 'var(--mc-gold)'],
];

export default function Home() {
  return (
    <div className="landing-root home-world">
      <Hero />
      <nav className="smp-container trails" aria-label="Server shortcuts">
        {shortcuts.map(([path, Icon, title, description, color]) => (
          <Link to={path} key={path} style={{ '--tint': color }}>
            <Icon/><span>{title}<small>{description}</small></span><MdChevronRight/>
          </Link>
        ))}
      </nav>
      <OnlineTicker />
      <HowToJoin />
      <Features />
      <Gallery />
      <ServerOverview />
      <FAQ />
      <Community />
      <Footer />
    </div>
  );
}
