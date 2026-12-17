import { Link } from 'react-router-dom';
import { FaDiscord } from 'react-icons/fa';
import { MdBuild, MdHome, MdShoppingBag, MdPeople } from 'react-icons/md';
import { PixelCoin, PixelKey } from './ui/PixelIcons';
import { Button } from './ui';
import CopyButton from './CopyButton';
import Footer from './Footer';
import '../styles/VoteMaintenance.css';

export default function VoteMaintenance({ config, onlineCount }) {
  return (
    <div className="landing-root vote-page vote-maintenance-page">
      <section className="workshop" aria-labelledby="vote-paused">
        <div className="workshop-copy">
          <div className="workshop-tag"><MdBuild /> {config.badgeText}</div>
          <h1 id="vote-paused">{config.title}</h1>
          <p>{config.subtitle}</p>
          <Button asChild size="lg">
            <a href={config.discordUrl} target="_blank" rel="noopener noreferrer">
              <FaDiscord /> Get Discord updates
            </a>
          </Button>
          <div className="workshop-rewards">
            <strong>Per vote when voting returns</strong>
            <span><PixelCoin /> 5k cash</span>
            <span><PixelKey /> 1 vote key</span>
          </div>
        </div>
      </section>
      <section className="workshop-play" aria-label="Server information">
        <div>
          <strong>Play while you wait</strong>
          <small>Bedrock 19132 &middot; Java 19140</small>
        </div>
        <CopyButton label="play.aloosmp.fun" />
        {onlineCount !== null && <span><MdPeople /> {onlineCount} online</span>}
        <Link to="/"><MdHome /> Home</Link>
        <Link to="/store"><MdShoppingBag /> Store</Link>
      </section>
      <Footer />
    </div>
  );
}
