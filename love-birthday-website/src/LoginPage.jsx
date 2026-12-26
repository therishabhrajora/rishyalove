import React, { useState } from 'react';
import {
  Heart,
  LockKeyhole,
  UnlockKeyhole,
  Mail,
  User,
  Eye,
  EyeOff,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import './Auth.css';

function AuthBackdrop() {
  return (
    <div className="auth-floating-layer" aria-hidden="true">
      {Array.from({ length: 18 }, (_, i) => (
        <span
          key={`auth-heart-${i}`}
          className="auth-float-heart"
          style={{
            left: `${(i * 37) % 100}%`,
            animationDelay: `${(i * 1.5) % 10}s`,
            animationDuration: `${12 + (i % 6) * 2}s`,
            fontSize: `${12 + (i % 4) * 5}px`,
          }}
        >
          {i % 3 === 0 ? '♡' : '♥'}
        </span>
      ))}
      <div className="auth-orb auth-orb-one" />
      <div className="auth-orb auth-orb-two" />
    </div>
  );
}

import { useState } from 'react';
import {
  Mail,
  LockKeyhole,
  UnlockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  Loader2,
} from 'lucide-react';
import { AuthBackdrop } from './AuthBackdrop'; // Adjust import path if needed

export function LoginPage({ loginShow, onLoginSuccess }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    if (!email.trim() || !password.trim()) {
      setError('Please fill in both your email and secret password. ♡');
      return;
    }

    setError('');
    setLoading(true);

    try {
      if (onLoginSuccess) {
        await onLoginSuccess({ email: email.trim(), password });
      }
    } catch (err) {
      setError(err.message || 'Invalid email or password. ♡');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-screen">
      <AuthBackdrop />

      <div className="auth-card">
        <div className="auth-icon">
          <LockKeyhole size={28} />
          <span className="auth-icon-spark">✦</span>
        </div>

        <p className="auth-kicker">✧ WELCOME BACK, MY LOVE ✧</p>
        <h1>
          Step into <em>our world.</em>
        </h1>
        <p className="auth-copy">
          Sign in to open your private letters, memories, and little surprises waiting inside.
        </p>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="auth-input-group">
            <Mail size={16} className="auth-input-icon" />
            <input
              type="email"
              aria-label="Email address"
              placeholder="Your email address"
              autoComplete="email"
              value={email}
              disabled={loading}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError('');
              }}
              required
            />
          </div>

          <div className="auth-input-group">
            <LockKeyhole size={16} className="auth-input-icon" />
            <input
              type={showPassword ? 'text' : 'password'}
              aria-label="Password"
              placeholder="Your secret password"
              autoComplete="current-password"
              value={password}
              disabled={loading}
              onChange={(e) => {
                setPassword(e.target.value);
                if (error) setError('');
              }}
              required
            />
            <button
              type="button"
              className="auth-eye-btn"
              disabled={loading}
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>

          {error && (
            <p className="auth-error" role="alert">
              {error}
            </p>
          )}

          <button className="auth-primary-btn" type="submit" disabled={loading}>
            {loading ? (
              <>
                Opening our world... <Loader2 size={16} className="spin" />
              </>
            ) : (
              <>
                Enter our little universe <UnlockKeyhole size={16} />
              </>
            )}
          </button>
        </form>

        <div className="auth-switch">
          <span>New to our little corner?</span>
          <button
            type="button"
            disabled={loading}
            onClick={() => loginShow(false)}
          >
            Create your account <ArrowRight size={14} />
          </button>
        </div>

        <span className="auth-foot">MADE WITH LOVE · FOREVER YOURS ♡</span>
      </div>
    </div>
  );
}


import { useState } from 'react';
import {
  Heart,
  User,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  Sparkles,
  ArrowRight,
} from 'lucide-react';

export function RegisterPage({ loginShow, onRegisterSuccess }) {
  const [username, setUserName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!username.trim()) {
      setError('Please enter your name or nickname. ♡');
      return;
    }

    if (password.length < 6) {
      setError('Please choose a password with at least 6 characters. ♡');
      return;
    }

    if (password !== confirmPassword) {
      setError('Those two passwords don’t quite match. Try once more. ♡');
      return;
    }

    try {
      setLoading(true);
      if (onRegisterSuccess) {
        await onRegisterSuccess({
          username: username.trim(),
          email: email.trim(),
          password,
        });
      }
    } catch (err) {
      setError(err?.message || 'Registration failed. Please try again. ♡');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-screen">
      <AuthBackdrop />

      <div className="auth-card">
        <div className="auth-icon">
          <Heart size={28} fill="currentColor" />
          <span className="auth-icon-spark">✦</span>
        </div>

        <p className="auth-kicker">✧ A NEW CHAPTER BEGINS ✧</p>
        <h1>
          Create <em>your space.</em>
        </h1>
        <p className="auth-copy">
          Set up your private key to save diary pages, unlock wishes, and keep every memory safe.
        </p>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="auth-input-group">
            <User size={16} className="auth-input-icon" />
            <input
              type="text"
              aria-label="Your name"
              placeholder="Your name or nickname"
              value={username}
              onChange={(e) => {
                setUserName(e.target.value);
                setError('');
              }}
              required
            />
          </div>

          <div className="auth-input-group">
            <Mail size={16} className="auth-input-icon" />
            <input
              type="email"
              aria-label="Email address"
              placeholder="Your email address"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError('');
              }}
              required
            />
          </div>

          <div className="auth-input-group">
            <LockKeyhole size={16} className="auth-input-icon" />
            <input
              type={showPassword ? 'text' : 'password'}
              aria-label="Create password"
              placeholder="Create a secret password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError('');
              }}
              required
            />
            <button
              type="button"
              className="auth-eye-btn"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>

          <div className="auth-input-group">
            <Sparkles size={16} className="auth-input-icon" />
            <input
              type={showPassword ? 'text' : 'password'}
              aria-label="Confirm password"
              placeholder="Confirm your password"
              value={confirmPassword}
              onChange={(e) => {
                setConfirmPassword(e.target.value);
                setError('');
              }}
              required
            />
          </div>

          {error && (
            <p className="auth-error" role="alert">
              {error}
            </p>
          )}

          <button className="auth-primary-btn" type="submit" disabled={loading}>
            {loading ? 'Creating your space...' : 'Begin our story'}{' '}
            <Heart size={16} fill="currentColor" />
          </button>
        </form>

        <div className="auth-switch">
          <span>Already have your key?</span>
          <button type="button" onClick={() => loginShow(true)}>
            Sign in here <ArrowRight size={14} />
          </button>
        </div>

        <span className="auth-foot">CRAFTED WITH LOVE · JUST FOR YOU ♡</span>
      </div>
    </div>
  );
}


/* Optional combined wrapper so you can switch between Login & Register immediately */
export default function AuthSwitcher({ onAuthenticated }) {
  const [isRegister, setIsRegister] = useState(false);

  return isRegister ? (
    <RegisterPage
      onSwitchToLogin={() => setIsRegister(false)}
      onRegisterSuccess={onAuthenticated}
    />
  ) : (
    <LoginPage
      onSwitchToRegister={() => setIsRegister(true)}
      onLoginSuccess={onAuthenticated}
    />
  );
}
