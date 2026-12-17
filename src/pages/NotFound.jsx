import { Link } from 'react-router-dom';
import { MdHome } from 'react-icons/md';
import { Button } from '../components/ui';
import Footer from '../components/Footer';
import '../styles/NotFound.css';

export default function NotFound() {
  return (
    <>
      <section className="lost-block">
        <div className="lost-code" aria-hidden="true">
          4
          <svg viewBox="0 0 24 24" shapeRendering="crispEdges">
            <path fill="#58341c" d="M2 4h20v18H2z" />
            <path fill="#98633b" d="M2 4h18v16H2z" />
            <path fill="#714127" d="M4 12h4v2H4zM14 16h4v2h-4zM6 18h3v2H6zM15 10h3v2h-3z" />
            <path fill="#51952e" d="M2 2h20v6h-3v2h-3V7h-5v3H8V7H5v2H2z" />
            <path fill="#bcf365" d="M2 2h18v2H2zM5 4h2v2H5zM15 4h3v2h-3z" />
            <path fill="#091511" d="M10 1h4v4h-2v3h3v5h-4v3h2v7h-3v-5H8v-5h4v-2H9V5h1z" />
            <path fill="#ffce54" d="M0 0h2v2H0zM22 13h2v2h-2zM17 22h2v2h-2z" />
          </svg>
          4
        </div>
        <h1><span>404 &middot; </span>Block not found</h1>
        <p>This page is missing. Head back to spawn and try another path.</p>
        <Button asChild size="lg"><Link to="/"><MdHome /> Back to home</Link></Button>
      </section>
      <Footer />
    </>
  );
}
