import React, { useState, useRef, useEffect } from 'react';
import {
    Play,
    Pause,
    Volume2,
    VolumeX,
    Film,
    Heart,
    Sparkles,
    ChevronLeft,
    ChevronRight,
} from 'lucide-react';
import { sounds } from './soundEffect';
import './LoveVideoSection.css';

function VideoSlideCard({ item, isActiveSlide, isPlaying, setIsPlaying }) {
    const videoSrc = item?.src || '';
    const videoPoster = item?.poster || item?.coverPhoto || '';
    const videoDateLabel = item?.dateLabel || 'OUR SPECIAL REEL';
    const videoNote =
        item?.note || item?.caption || 'Every second with you feels like my favorite scene.';
    const initialPortrait = Boolean(item?.isPortrait);

    const videoRef = useRef(null);
    const [isMuted, setIsMuted] = useState(false);
    const [hasError, setHasError] = useState(false);
    const [detectedPortrait, setDetectedPortrait] = useState(initialPortrait);

    useEffect(() => {
        setHasError(false);
        setDetectedPortrait(initialPortrait);
    }, [videoSrc, initialPortrait]);

    // Pause video automatically when swiping/navigating away from this slide
    useEffect(() => {
        if (!isActiveSlide && videoRef.current && !videoRef.current.paused) {
            videoRef.current.pause();
            setIsPlaying(false);
        }
    }, [isActiveSlide, setIsPlaying]);

    const handleLoadedMetadata = () => {
        const vid = videoRef.current;
        if (vid && vid.videoWidth && vid.videoHeight && vid.videoHeight > vid.videoWidth) {
            setDetectedPortrait(true);
        }
    };

    const togglePlay = async () => {
        const vid = videoRef.current;
        if (!vid || hasError || !isActiveSlide) return;

        if (vid.paused) {
            try {
                await vid.play();
                setIsPlaying(true);
                sounds?.playChime?.(680);
            } catch {
                setIsPlaying(false);
            }
        } else {
            vid.pause();
            setIsPlaying(false);
        }
    };

    const toggleMute = (e) => {
        e.stopPropagation();
        const vid = videoRef.current;
        if (!vid) return;
        vid.muted = !vid.muted;
        setIsMuted(vid.muted);
    };

    return (
        <div className={`video-stage ${detectedPortrait ? 'is-portrait-stage' : ''}`}>
            <div className="video-ambient-glow" aria-hidden="true" />

            <div className={`video-card ${isActiveSlide && isPlaying ? 'is-playing' : ''}`}>
                <div className={`video-frame ${detectedPortrait ? 'is-portrait' : ''}`}>
                    {hasError || !videoSrc ? (
                        <div className="video-placeholder">
                            <Film size={32} />
                            <strong>Your video memory goes here</strong>
                            <span>{videoSrc ? `Unable to load: ${videoSrc}` : 'No video uploaded yet'}</span>
                        </div>
                    ) : (
                        <>
                            <video
                                ref={videoRef}
                                src={videoSrc}
                                poster={videoPoster || undefined}
                                playsInline
                                preload="metadata"
                                controls={isActiveSlide && isPlaying}
                                className="love-video-player"
                                onLoadedMetadata={handleLoadedMetadata}
                                onPlay={() => isActiveSlide && setIsPlaying(true)}
                                onPause={() => isActiveSlide && setIsPlaying(false)}
                                onEnded={() => isActiveSlide && setIsPlaying(false)}
                                onError={() => setHasError(true)}
                            />

                            {(!isPlaying || !isActiveSlide) && (
                                <button
                                    type="button"
                                    className="video-cover-overlay"
                                    onClick={togglePlay}
                                    aria-label="Play video memory"
                                    tabIndex={isActiveSlide ? 0 : -1}
                                >
                                    <span className="video-play-ring">
                                        <Play size={24} fill="currentColor" />
                                    </span>
                                    <span className="video-cover-label">
                                        <Sparkles size={13} /> TAP TO PLAY OUR MOMENT
                                    </span>
                                </button>
                            )}

                            <div className="video-top-badges">
                                <span className="video-pill-tag">
                                    <Heart size={11} fill="currentColor" /> {videoDateLabel}
                                </span>

                                {isActiveSlide && isPlaying && (
                                    <button
                                        type="button"
                                        className="video-mute-btn"
                                        onClick={toggleMute}
                                        aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                                    >
                                        {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
                                    </button>
                                )}
                            </div>
                        </>
                    )}
                </div>

                <div className="video-card-footer">
                    {videoNote && <p className="video-note">“{videoNote}”</p>}
                    {!hasError && videoSrc && (
                        <button
                            type="button"
                            className="outline-btn video-action-btn"
                            onClick={togglePlay}
                            tabIndex={isActiveSlide ? 0 : -1}
                        >
                            {isActiveSlide && isPlaying ? <Pause size={15} /> : <Play size={15} />}
                            {isActiveSlide && isPlaying ? 'Pause Memory' : 'Watch Full Memory'}
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}

export default function LoveVideoSection({ video = [] }) {
    const videoList = Array.isArray(video)
        ? video
        : video && typeof video === 'object'
            ? [video]
            : [];

    const [currentIndex, setCurrentIndex] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [dragOffset, setDragOffset] = useState(0);
    const [isDragging, setIsDragging] = useState(false);
    const touchStartX = useRef(null);

    const total = videoList.length;

    // Keep index valid if video list updates dynamically
    useEffect(() => {
        if (currentIndex >= total && total > 0) {
            setCurrentIndex(0);
        }
    }, [total, currentIndex]);

    const goToSlide = (index) => {
        if (total <= 1) return;
        const nextIndex = (index + total) % total;
        setIsPlaying(false);
        setCurrentIndex(nextIndex);
        sounds?.playChime?.(580 + nextIndex * 40);
    };

    const handlePrev = () => goToSlide(currentIndex - 1);
    const handleNext = () => goToSlide(currentIndex + 1);

    // Swipe / Drag Handlers
    const handleTouchStart = (e) => {
        if (total <= 1) return;
        touchStartX.current = e.touches[0].clientX;
        setIsDragging(true);
    };

    const handleTouchMove = (e) => {
        if (touchStartX.current === null || total <= 1) return;
        const diff = e.touches[0].clientX - touchStartX.current;
        setDragOffset(diff);
    };

    const handleTouchEnd = () => {
        if (touchStartX.current === null || total <= 1) return;
        const threshold = 55;
        if (dragOffset < -threshold) {
            handleNext();
        } else if (dragOffset > threshold) {
            handlePrev();
        }
        touchStartX.current = null;
        setDragOffset(0);
        setIsDragging(false);
    };

    const activeItem = videoList[currentIndex];
    const sectionTitle = activeItem?.title || 'A little reel of my favorite us.';
    const sectionSubtitle =
        activeItem?.subtitle ||
        'Press play, turn your sound up, and relive the moments words can never quite capture.';

    return (
        <section
            className="love-video-section section"
            id="video-memory"
            tabIndex={0}
            onKeyDown={(e) => {
                if (e.key === 'ArrowLeft') handlePrev();
                if (e.key === 'ArrowRight') handleNext();
            }}
        >
            <div className="section-kicker">✧ MOVING MEMORIES ✧</div>
            <h2>
                {sectionTitle.includes('favorite') ? (
                    <>
                        A little reel of <em>my favorite us.</em>
                    </>
                ) : (
                    sectionTitle
                )}
            </h2>
            <p className="body-copy">{sectionSubtitle}</p>

            {total === 0 ? (
                <div className="video-stage">
                    <div className="video-card">
                        <div className="video-frame">
                            <div className="video-placeholder">
                                <Film size={32} />
                                <strong>No video memories yet</strong>
                                <span>Add a video to see it appear here.</span>
                            </div>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="video-carousel-container">
                    {/* Counter Pill when multiple videos exist */}
                    {total > 1 && (
                        <div className="video-carousel-counter">
                            REEL {currentIndex + 1} OF {total}
                        </div>
                    )}

                    <div
                        className="video-carousel-viewport"
                        onTouchStart={handleTouchStart}
                        onTouchMove={handleTouchMove}
                        onTouchEnd={handleTouchEnd}
                    >
                        <div
                            className={`video-carousel-track ${isDragging ? 'is-dragging' : ''}`}
                            style={{
                                transform: `translateX(calc(-${currentIndex * 100}% + ${dragOffset}px))`,
                            }}
                        >
                            {videoList.map((item, index) => (
                                <div
                                    key={item?.id ?? index}
                                    className={`video-carousel-slide ${index === currentIndex ? 'is-active' : 'is-inactive'
                                        }`}
                                >
                                    <VideoSlideCard
                                        item={item}
                                        isActiveSlide={index === currentIndex}
                                        isPlaying={index === currentIndex ? isPlaying : false}
                                        setIsPlaying={setIsPlaying}
                                    />
                                </div>
                            ))}
                        </div>

                        {/* Left / Right Navigation Arrows */}
                        {total > 1 && (
                            <>
                                <button
                                    type="button"
                                    className="video-carousel-arrow prev"
                                    onClick={handlePrev}
                                    aria-label="Previous video reel"
                                >
                                    <ChevronLeft size={22} />
                                </button>
                                <button
                                    type="button"
                                    className="video-carousel-arrow next"
                                    onClick={handleNext}
                                    aria-label="Next video reel"
                                >
                                    <ChevronRight size={22} />
                                </button>
                            </>
                        )}
                    </div>

                    {/* Pagination Dots */}
                    {total > 1 && (
                        <div className="video-carousel-dots" role="tablist" aria-label="Video reels">
                            {videoList.map((item, index) => (
                                <button
                                    key={item?.id ?? index}
                                    type="button"
                                    role="tab"
                                    aria-selected={index === currentIndex}
                                    aria-label={`Go to video ${index + 1}`}
                                    className={`video-carousel-dot ${index === currentIndex ? 'active' : ''}`}
                                    onClick={() => goToSlide(index)}
                                />
                            ))}
                        </div>
                    )}
                </div>
            )}
        </section>
    );
}
