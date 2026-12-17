import { useState, useRef, useEffect } from 'react';
import '../styles/Gallery.css';
import {
  MdImage,
  MdLocationOn,
  MdChevronLeft,
  MdChevronRight,
} from 'react-icons/md';
import { Badge, Button, Card } from './ui';

const SLIDES = [
  { id: 1, location: 'Spawn', src: 'https://i.ibb.co/SX37s3vD/2026-08-11-20-07-12.png' },
  { id: 2, location: 'District', src: 'https://i.ibb.co/jP6qHRn6/2026-08-11-20-08-05.png' },
  { id: 3, location: 'Leaderboard', src: 'https://i.ibb.co/rK09sLrk/2026-08-11-20-08-56.png' },
  { id: 4, location: 'PvP Arena', src: 'https://i.ibb.co/Qv8Djkkm/2026-08-11-20-08-27.png' },
];

const Gallery = () => {
  const [current, setCurrent] = useState(0);
  const [dragging, setDragging] = useState(false);
  const dragStart = useRef(0);
  const total = SLIDES.length;

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % total);
    }, 4500);
    return () => clearInterval(timer);
  }, [total]);

  const prev = () => setCurrent((c) => (c - 1 + total) % total);
  const next = () => setCurrent((c) => (c + 1) % total);

  const onDragStart = (e) => {
    dragStart.current = e.type === 'touchstart' ? e.touches[0].clientX : e.clientX;
    setDragging(true);
  };

  const onDragEnd = (e) => {
    if (!dragging) return;
    const end = e.type === 'touchend' ? e.changedTouches[0].clientX : e.clientX;
    const diff = dragStart.current - end;
    if (Math.abs(diff) > 50) {
      if (diff > 0) next();
      else prev();
    }
    setDragging(false);
  };

  return (
    <section className="gallery-section" id="gallery">
      <div className="smp-container">
        <div className="smp-section-header">
          <Badge variant="blue">
            <MdImage /> World Showcase
          </Badge>
          <h2 className="smp-section-title">
            Server <span>Gallery</span>
          </h2>
          <p className="smp-section-subtitle">
            Explore custom-built spawns, player districts, arenas, and in-game landmarks across
            AlooSMP.
          </p>
        </div>

        <Card className="gallery-device">
          <div
            className="gallery-viewport"
            onMouseDown={onDragStart}
            onMouseUp={onDragEnd}
            onTouchStart={onDragStart}
            onTouchEnd={onDragEnd}
          >
            <div
              className="gallery-track"
              style={{ transform: `translateX(-${current * 100}%)` }}
            >
              {SLIDES.map((slide) => (
                <div className="gallery-slide" key={slide.id}>
                  <img loading="lazy" decoding="async" src={slide.src} alt={`AlooSMP ${slide.location}`} draggable={false} />
                </div>
              ))}
            </div>

            <Button
              type="button"
              variant="secondary"
              size="icon"
              className="gallery-arrow prev"
              onClick={prev}
              aria-label="Previous screenshot"
            >
              <MdChevronLeft />
            </Button>

            <Button
              type="button"
              variant="secondary"
              size="icon"
              className="gallery-arrow next"
              onClick={next}
              aria-label="Next screenshot"
            >
              <MdChevronRight />
            </Button>

            <div className="gallery-overlay-bar">
              <Badge variant="blue">
                <MdLocationOn /> {SLIDES[current].location}
              </Badge>

              <div className="gallery-dots" role="tablist" aria-label="Gallery slides">
                {SLIDES.map((slide, i) => (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={i === current}
                    className={`gallery-dot ${i === current ? 'active' : ''}`}
                    onClick={() => setCurrent(i)}
                    aria-label={`View ${slide.location}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default Gallery;
