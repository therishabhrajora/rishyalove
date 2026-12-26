import React, { useState, useRef } from 'react';
import { Play, Pause, Volume2, VolumeX, Film, Heart, Sparkles } from 'lucide-react';
import { sounds } from './soundEffect';
import './LoveVideoSection.css';

export default function LoveVideoSection({
  src = '/videos/our-story.mp4',
  poster = '',
  title = 'A little reel of my favorite us.',
  subtitle = 'Press play, turn your sound up, and relive the moments words can never quite capture.',
  dateLabel = 'OUR SPECIAL REEL',
  note = 'Every second with you feels like my favorite scene.',
}) {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [hasError, setHasError] = useState(false);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video || hasError) return;

    if (video.paused) {
      video.play();
      setIsPlaying(true);
      sounds?.playChime?.(680);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = (e) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  return (
    <section className="love-video-section section" id="video-memory">
      <div className="section-kicker">✧ MOVING MEMORIES ✧</div>
      <h2>
        {title.includes('favorite') ? (
          <>
            A little reel of <em>my favorite us.</em>
          </>
        ) : (
          title
        )}
      </h2>
      <p className="body-copy">{subtitle}</p>

      <div className="video-stage">
        <div className="video-ambient-glow" aria-hidden="true" />

        <div className={`video-card ${isPlaying ? 'is-playing' : ''}`}>
          <div className="video-frame">
            {hasError ? (
              <div className="video-placeholder">
                <Film size={36} />
                <strong>Your video memory goes here</strong>
                <span>Place your video file at {src}</span>
              </div>
            ) : (
              <>
                <video
                  ref={videoRef}
                  src={src}
                  poster={poster || undefined}
                  playsInline
                  preload="metadata"
                  controls={isPlaying}
                  className="love-video-player"
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  onEnded={() => setIsPlaying(false)}
                  onError={() => setHasError(true)}
                />

                {!isPlaying && (
                  <button
                    type="button"
                    className="video-cover-overlay"
                    onClick={togglePlay}
                    aria-label="Play video memory"
                  >
                    <span className="video-play-ring">
                      <Play size={28} fill="currentColor" />
                    </span>
                    <span className="video-cover-label">
                      <Sparkles size={13} /> TAP TO PLAY OUR MOMENT
                    </span>
                  </button>
                )}

                <div className="video-top-badges">
                  <span className="video-pill-tag">
                    <Heart size={11} fill="currentColor" /> {dateLabel}
                  </span>

                  {isPlaying && (
                    <button
                      type="button"
                      className="video-mute-btn"
                      onClick={toggleMute}
                      aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                    >
                      {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
                    </button>
                  )}
                </div>
              </>
            )}
          </div>

          <div className="video-card-footer">
            <p className="video-note">“{note}”</p>
            {!hasError && (
              <button
                type="button"
                className="outline-btn video-action-btn"
                onClick={togglePlay}
              >
                {isPlaying ? <Pause size={15} /> : <Play size={15} />}
                {isPlaying ? 'Pause Memory' : 'Watch Full Memory'}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
