import React, { useEffect, useState } from 'react';
import { Heart, Sparkles, CalendarHeart, Lock, Eye } from 'lucide-react';
import { girlfriendName, yourName, birthdayDate, birthdayDateISO } from './data';
import './ComingSoonCover.css';

export default function ComingSoonCover({ onCountdownComplete, allowPreview = true }) {
  const calculateTimeLeft = () => {
    const target = new Date(birthdayDateISO).getTime();
    const diff = Math.max(0, target - Date.now());

    return {
      days: Math.floor(diff / 86400000),
      hours: Math.floor(diff / 3600000) % 24,
      minutes: Math.floor(diff / 60000) % 60,
      seconds: Math.floor(diff / 1000) % 60,
      arrived: diff === 0,
    };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft);

  useEffect(() => {
    const timer = setInterval(() => {
      const updated = calculateTimeLeft();
      setTimeLeft(updated);

      if (updated.arrived) {
        clearInterval(timer);
        onCountdownComplete?.();
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="cover-screen">
      {/* Ambient Floating Hearts & Orbs */}
      <div className="cover-ambient-layer" aria-hidden="true">
        {Array.from({ length: 22 }, (_, i) => (
          <span
            key={`cover-heart-${i}`}
            className="cover-float-heart"
            style={{
              left: `${(i * 37) % 100}%`,
              animationDelay: `${(i * 1.4) % 10}s`,
              animationDuration: `${12 + (i % 6) * 2}s`,
              fontSize: `${11 + (i % 4) * 5}px`,
            }}
          >
            {i % 3 === 0 ? '♡' : '♥'}
          </span>
        ))}
        <div className="cover-orb cover-orb-one" />
        <div className="cover-orb cover-orb-two" />
        <div className="cover-orbit cover-orbit-inner" />
        <div className="cover-orbit cover-orbit-outer" />
      </div>

      {/* Main Cover Content */}
      <main className="cover-card">
        <div className="cover-eyebrow">
          <span />
          <Sparkles size={13} /> SOMETHING MAGICAL IS ALMOST HERE <Sparkles size={13} />
          <span />
        </div>

        <div className="cover-heart-emblem">
          <Heart size={44} strokeWidth={1.3} fill="currentColor" />
          <span className="cover-spark">✦</span>
        </div>

        <p className="cover-date-pill">
          <CalendarHeart size={14} /> {birthdayDate}
        </p>

        <h1>
          Birthday <em>Coming Soon,</em>
          <br />
          <span className="cover-name">{girlfriendName}</span>
        </h1>

        <p className="cover-copy">
          A little universe of love letters, hidden surprises, and our favourite memories is being
          wrapped up just for you. Come back when the clock hits zero. ♡
        </p>

        {/* Live Countdown Boxes */}
        <div className="cover-countdown" role="timer" aria-live="polite">
          {[
            ['days', 'DAYS'],
            ['hours', 'HOURS'],
            ['minutes', 'MINUTES'],
            ['seconds', 'SECONDS'],
          ].map(([key, label]) => (
            <div className="cover-time-box" key={key}>
              <strong>{String(timeLeft[key]).padStart(2, '0')}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>

        <div className="cover-status-line">
          <Lock size={13} />
          <span>WRAPPED WITH LOVE BY {yourName.toUpperCase()} · UNLOCKS AUTOMATICALLY</span>
        </div>

        {/* Optional Sneak-Peek / Developer Preview Button */}
        {/* {allowPreview && onCountdownComplete && (
          <button
            type="button"
            className="cover-preview-btn"
            onClick={onCountdownComplete}
          >
            <Eye size={14} /> Preview birthday world early ♡
          </button>
        )} */}
      </main>
    </div>
  );
}
