import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  Image as ImageIcon,
  Sparkles,
  Pause,
  Play,
} from 'lucide-react';
import { sounds } from './soundEffect';
import './LoveCarousel.css';

export default function LoveCarousel({ photos = [] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const touchStartX = useRef(0);
  const touchStartY = useRef(0);
  const sectionRef = useRef(null);

  const total = photos.length;

  const goTo = useCallback(
    (index) => {
      if (!total) return;
      const next = (index + total) % total;
      setActiveIndex(next);
      sounds?.playChime?.(620 + (next % 5) * 40);
    },
    [total]
  );

  const prevSlide = useCallback(() => goTo(activeIndex - 1), [activeIndex, goTo]);
  const nextSlide = useCallback(() => goTo(activeIndex + 1), [activeIndex, goTo]);

  // Smooth auto-play (pauses automatically when hovered)
  useEffect(() => {
    if (!isPlaying || isHovered || total <= 1) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 4200);
    return () => clearInterval(timer);
  }, [isPlaying, isHovered, total]);

  // Keyboard arrow support when gallery is visible in viewport
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      const rect = sectionRef.current?.getBoundingClientRect();
      if (!rect || rect.bottom < 0 || rect.top > window.innerHeight) return;

      if (e.key === 'ArrowLeft') prevSlide();
      if (e.key === 'ArrowRight') nextSlide();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [prevSlide, nextSlide]);

  // Mobile swipe support (ignores vertical scroll gestures)
  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e) => {
    const diffX = touchStartX.current - e.changedTouches[0].clientX;
    const diffY = touchStartY.current - e.changedTouches[0].clientY;

    if (Math.abs(diffX) > 40 && Math.abs(diffX) > Math.abs(diffY)) {
      if (diffX > 0) nextSlide();
      else prevSlide();
    }
  };

  if (!total) return null;

  return (
    <section ref={sectionRef} className="love-carousel-section section" id="gallery">
      <div className="section-kicker">✧ CHAPTERS CAUGHT IN TIME ✧</div>
      <h2>
        Frames that still <em>make my heart skip.</em>
      </h2>
      <p className="body-copy">
        From quiet glances to our loudest laughs—here are the little moments I replay whenever I
        miss you.
      </p>

      <div
        className="carousel-stage"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div className="carousel-ambient-glow" aria-hidden="true" />

        <div className="carousel-track">
          {photos.map((photo, index) => {
            let offset = index - activeIndex;
            if (offset > total / 2) offset -= total;
            if (offset < -total / 2) offset += total;

            const isCenter = offset === 0;
            const isVisible = Math.abs(offset) <= 2;

            if (!isVisible) return null;

            return (
              <article
                key={`${photo.src}-${index}`}
                className={`carousel-card ${isCenter ? 'is-center' : ''}`}
                style={{
                  '--offset': offset,
                  '--abs-offset': Math.abs(offset),
                  zIndex: 10 - Math.abs(offset),
                }}
                onClick={() => !isCenter && goTo(index)}
              >
                <div className="polaroid-inner">
                  <div className="polaroid-frame">
                    <div className="polaroid-placeholder">
                      <ImageIcon size={32} />
                      <strong>A memory waiting to shine</strong>
                      <span>Drop your photo at {photo.src}</span>
                    </div>

                    <img
                      src={photo.src}
                      alt={photo.caption || `Memory ${index + 1}`}
                      className="polaroid-img"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                      onLoad={(e) => {
                        e.currentTarget.style.display = 'block';
                      }}
                    />

                    <div className="polaroid-vignette" />
                    <span className="polaroid-badge">
                      <Heart size={12} fill="currentColor" />{' '}
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <div className="polaroid-footer">
                    <p className="polaroid-caption">
                      {photo.caption || 'Another reason to smile ♡'}
                    </p>
                    {photo.date && <span className="polaroid-date">{photo.date}</span>}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <div className="carousel-controls-bar">
        <button
          type="button"
          className="carousel-nav-btn"
          onClick={prevSlide}
          aria-label="Previous memory"
        >
          <ChevronLeft size={18} />
        </button>

        <div className="carousel-dots" role="tablist" aria-label="Choose a memory">
          {photos.map((photo, idx) => (
            <button
              key={`dot-${idx}`}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              aria-label={`Memory ${idx + 1}: ${photo.caption || ''}`}
              className={`carousel-dot ${idx === activeIndex ? 'active' : ''}`}
              onClick={() => goTo(idx)}
            />
          ))}
        </div>

        <button
          type="button"
          className="carousel-nav-btn"
          onClick={nextSlide}
          aria-label="Next memory"
        >
          <ChevronRight size={18} />
        </button>
      </div>

      <div className="carousel-meta">
        <span>
          <Sparkles size={13} /> MEMORY {String(activeIndex + 1).padStart(2, '0')} OF{' '}
          {String(total).padStart(2, '0')}
        </span>
        <button
          type="button"
          className="carousel-autoplay-pill"
          onClick={() => setIsPlaying(!isPlaying)}
        >
          {isPlaying ? <Pause size={12} /> : <Play size={12} />}
          {isPlaying ? 'Drifting softly' : 'Paused on this moment'}
        </button>
      </div>
    </section>
  );
}
