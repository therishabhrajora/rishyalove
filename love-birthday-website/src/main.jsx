import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  Heart,
  Sparkles,
  Gift,
  ArrowDown,
  Star,
  MailOpen,
  Music2,
  LockKeyhole,
  Image as ImageIcon,
  Volume2,
  VolumeX,
  PartyPopper,
  UnlockKeyhole,
  LogIn,
  LogOut,
} from 'lucide-react';
import {
  girlfriendName,
  yourName,
  birthdayDate,
  birthdayDateISO,
  heroTagline,
  loveLetter,
  quotes,
  memories,
  reasons,
  photos,
  musicPath,
  enablePasswordGate,
  surprisePassword,
  openWhenLetters,
  hundredReasons,
  universeStars,
  futureDreams,
  diaryEntries,
  loveDates,
  promises,
  voiceMessagePath,
  puzzlePhotoPath,
  photosArr,
  videosArr
} from './data';
import './style.css';
import LittleDiary from './LittleDiary';
import { LoginPage, RegisterPage } from './LoginPage';
import { loginUser, registerUser } from './services/diaryApi';
import { sounds } from './soundEffect';
import LoveCarousel from './LoveCarousel';
import ComingSoonCover from './ComingSoonCover';
import LoveVideoSection from './LoveVideoSection';

function FloatingHearts() {
  return (
    <div className="floating-layer" aria-hidden="true">
      {Array.from({ length: 26 }, (_, i) => (
        <span
          key={`heart-${i}`}
          className="float-heart"
          style={{
            left: `${(i * 37) % 100}%`,
            animationDelay: `${(i * 1.7) % 12}s`,
            animationDuration: `${13 + (i % 7) * 2}s`,
            fontSize: `${10 + (i % 5) * 6}px`,
          }}
        >
          {i % 3 === 0 ? '♡' : '♥'}
        </span>
      ))}
      {Array.from({ length: 18 }, (_, i) => (
        <span
          key={`petal-${i}`}
          className="falling-petal"
          style={{
            left: `${(i * 23) % 100}%`,
            animationDelay: `${(i * 0.83) % 14}s`,
            animationDuration: `${12 + (i % 6) * 2}s`,
          }}
        >
          ✿
        </span>
      ))}
    </div>
  );
}

function Countdown() {
  const getTime = () => {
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


  const [time, setTime] = useState(getTime);

  useEffect(() => {
    const timer = setInterval(() => setTime(getTime()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      <PetalCelebration
        active={time.arrived}
        onCelebrate={() => {
          sounds.playBirthDay(); // Plays for 1 minute (60,000 ms)

          setTimeout(() => {
            sounds.playCelebrationsong();
          }, 3000); // Starts right after the 1-minute fireworks finish

          setTimeout(() => {
            sounds.playBirthdayTune();
          }, 5000); // Starts after playCelebrationsong finishes

        }}
      />
      <div className="countdown-wrap">
        <p className="countdown-label">
          {time.arrived ? 'THE SPECIAL DAY IS HERE' : 'COUNTING DOWN TO YOUR SPECIAL DAY'}
        </p>
        <div className="countdown">
          {[
            ['days', 'DAYS'],
            ['hours', 'HOURS'],
            ['minutes', 'MINUTES'],
            ['seconds', 'SECONDS'],
          ].map(([key, label]) => (
            <div className="time-unit" key={key}>
              <strong>{String(time[key]).padStart(2, '0')}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}






function PasswordGate({ onUnlock }) {
  const [value, setValue] = useState('');
  const [error, setError] = useState(false);



  const submit = (e) => {
    e.preventDefault();
    if (value.trim().toLowerCase() === surprisePassword.toLowerCase()) {
      onUnlock();
    }
    else setError(true);
  };

  return (
    <div className="gate-screen">
      <div className="gate-card">
        <div className="gate-icon">
          <LockKeyhole size={30} />
        </div>
        <p className="section-kicker">A LITTLE SECRET BETWEEN US</p>
        <h1>
          This world is <em>just for you.</em>
        </h1>
        <p className="gate-copy">
          A tiny password stands between you and a whole lot of love. Hint: check the word only we
          know. ♡
        </p>
        <form onSubmit={submit} className="gate-form">
          <input
            aria-label="Secret password"
            type="password"
            value={value}
            onChange={(e) => {
              setValue(e.target.value);
              setError(false);
            }}
            placeholder="Enter our secret word"
            autoFocus
          />
          <button className="primary-btn" type="submit">
            Unlock my surprise <UnlockKeyhole size={16} />
          </button>
        </form>
        {error && <p className="gate-error">Not quite, my love. Try once more. ♡</p>}
        <span className="gate-foot">MADE WITH LOVE, ONLY FOR {girlfriendName.toUpperCase()}</span>
      </div>
    </div>
  );
}

function PetalCelebration({ active, onCelebrate }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (active) {
      setVisible(true);
      onCelebrate?.();
      // Plays the birthday sound right when the petal boom appears
      const timer = setTimeout(() => setVisible(false), 9000);
      return () => clearTimeout(timer);
    }
  }, [active]);

  if (!visible) return null;

  const symbols = ['✿', '❀', '❁', '🌸', '♡', '✦'];

  return (
    <div className="petal-boom-layer" aria-live="polite">
      <div className="petal-boom-banner">
        <span className="petal-boom-kicker">✧ IT’S FINALLY TIME ✧</span>
        <h3>
          Happy Birthday, <em>{girlfriendName}!</em> 🌸
        </h3>
        <button
          type="button"
          className="petal-boom-close"
          onClick={() => setVisible(false)}
          aria-label="Close celebration"
        >
          ♡
        </button>
      </div>

      <div className="petal-burst-field" aria-hidden="true">
        {Array.from({ length: 55 }, (_, i) => {
          const angle = (i * 360) / 55;
          const distance = 140 + (i % 5) * 85;
          const tx = Math.cos((angle * Math.PI) / 180) * distance;
          const ty = Math.sin((angle * Math.PI) / 180) * distance - 40;

          return (
            <span
              key={`boom-petal-${i}`}
              className="boom-petal"
              style={{
                '--tx': `${tx}px`,
                '--ty': `${ty}px`,
                '--rot': `${(i * 47) % 360}deg`,
                animationDelay: `${(i % 10) * 0.06}s`,
                fontSize: `${15 + (i % 4) * 5}px`,
              }}
            >
              {symbols[i % symbols.length]}
            </span>
          );
        })}
      </div>
    </div>
  );
}



function App() {
  const [unlocked, setUnlocked] = useState(!enablePasswordGate);
  const [opened, setOpened] = useState(false);
  const [loginshow, setLoginShow] = useState(true);
  const [showSecret, setShowSecret] = useState(false);
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [showReasons, setShowReasons] = useState(false);
  const [copied, setCopied] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const [musicOnLoad, setMusicOnLoad] = useState(1);
  const [photoIndex, setPhotoIndex] = useState(0);
  const [giftOpen, setGiftOpen] = useState(false);
  const [finale, setFinale] = useState(false);
  const [fireworkSeed, setFireworkSeed] = useState(0);
  const [reasonCard, setReasonCard] = useState(-1);
  const [openLetter, setOpenLetter] = useState(-1);
  const [activeStar, setActiveStar] = useState(-1);
  const [hugged, setHugged] = useState(false);
  const [roseBloom, setRoseBloom] = useState(false);
  const [cakeBlown, setCakeBlown] = useState(false);
  const [puzzleTiles, setPuzzleTiles] = useState([]);
  // const [puzzleSolved, setPuzzleSolved] = useState(false);
  const [loveAnswer, setLoveAnswer] = useState('');
  const [diaryIndex, setDiaryIndex] = useState(-1);
  const voiceRef = useRef(null);
  const audioRef = useRef(null);
  const [showLittleDiary, setShowLittleDiary] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [birthdayArrived, setBirthdayArrived] = useState(
    () => Date.now() >= new Date(birthdayDateISO).getTime()
  );


  const cardSymbols = ['♥', '✦', '✿', '🧸', '🌹', '✨'];

  const createShuffledDeck = () =>
    [...cardSymbols, ...cardSymbols]
      .sort(() => Math.random() - 0.5)
      .map((symbol, index) => ({ id: index, symbol }));

  const [deck, setDeck] = useState(createShuffledDeck);
  const [flippedIds, setFlippedIds] = useState([]);
  const [matchedSymbols, setMatchedSymbols] = useState([]);
  const [moves, setMoves] = useState(0);

  const puzzleSolved = matchedSymbols.length === cardSymbols.length;

  const handleCardFlip = (card) => {
    if (
      flippedIds.length === 2 ||
      flippedIds.includes(card.id) ||
      matchedSymbols.includes(card.symbol)
    ) {
      return;
    }

    sounds?.playChime?.(620 + card.id * 18);
    const nextFlipped = [...flippedIds, card.id];
    setFlippedIds(nextFlipped);

    if (nextFlipped.length === 2) {
      setMoves((m) => m + 1);
      const [firstId, secondId] = nextFlipped;
      const firstCard = deck.find((c) => c.id === firstId);
      const secondCard = deck.find((c) => c.id === secondId);

      if (firstCard.symbol === secondCard.symbol) {
        const updatedMatches = [...matchedSymbols, firstCard.symbol];
        setMatchedSymbols(updatedMatches);
        setFlippedIds([]);

        if (updatedMatches.length === cardSymbols.length) {
          sounds?.playCelebration?.();
        } else {
          sounds?.playChime?.(880);
        }
      } else {
        setTimeout(() => setFlippedIds([]), 750);
      }
    }
  };

  const resetMemoryGame = () => {
    setDeck(createShuffledDeck());
    setFlippedIds([]);
    setMatchedSymbols([]);
    setMoves(0);
  };




  useEffect(() => {
    const token = localStorage.getItem('accessToken');
    if (token) setAuthenticated(true);
    document.title = `For ${girlfriendName} ♡`;

    photosArr();
    if (!unlocked || !authenticated) return;

    const timer = setTimeout(async () => {
      const audio = audioRef.current;
      if (!audio) return;

      try {
        audio.volume = 0.25; // Optional: keeps background music gentle
        await audio.play();
        setMusicOn(true);
      } catch {
        setMusicOn(false);
      }
    }, 20000); // 60,000 ms = 1 minute

    return () => clearTimeout(timer);


  }, [unlocked, authenticated]);




  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const toggleMusic = async () => {
    const audio = audioRef.current;

    if (!audio) return;
    try {
      if (musicOnLoad == 1) {
        setMusicOn(true);
      }

      if (musicOn) {
        audio.pause();
        setMusicOn(false);
        setMusicOnLoad(0);
      } else {
        await audio.play();
        setMusicOn(true);
      }
    } catch {
      setMusicOn(false);
      alert('Add your song file at public/music/our-song.mp3, then try again.');
    }
  };

  const launchFinale = () => {
    setFinale(true);
    setFireworkSeed((v) => v + 1);
    window.setTimeout(() => setFinale(false), 6500);
  };

  if (!unlocked) return <PasswordGate onUnlock={() => setUnlocked(true)} />;

  const handleLoginSuccess = (authResponse) => {
    localStorage.setItem("accessToken", authResponse.accessToken);
    setUnlocked(true);
    setAuthenticated(true);

  };

  const handleRegisterSuccess = (authResponse) => {

  };

  const onRegisterSuccess = async (formdata) => {
    const response = await registerUser(formdata);
    handleLoginSuccess(setLoginShow(true));
  }
  const onLoginSuccess = async (formdata) => {
    const response = await loginUser(formdata);
    handleLoginSuccess(response);

  }

  const handleLogout = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      setMusicOn(false);
    }
    setUnlocked(false);
    localStorage.removeItem('accessToken');
    setAuthenticated(false); // remove any saved auth/session key you use
  };
  const handleLock = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      setMusicOn(false);
    }
    setUnlocked(false);
    // remove any saved auth/session key you use
  };












  return <>
    {

      !authenticated ? (
        loginshow ? (
          <LoginPage
            handleLoginSuccess={handleLoginSuccess}
            onLoginSuccess={onLoginSuccess}
            loginShow={setLoginShow}
          />
        ) : (
          <RegisterPage
            handleRegisterSuccess={handleRegisterSuccess}
            onRegisterSuccess={onRegisterSuccess}
            loginShow={setLoginShow}
          />
        )
      ) : !birthdayArrived ? (
        <ComingSoonCover
          allowPreview={true} // Set to false when you send her the final link
          onCountdownComplete={() => setBirthdayArrived(true)}
        />
      )
        : (
          <main>
            <audio ref={audioRef} src={musicPath} loop preload='none' />

            <FloatingHearts />
            <nav className="nav">
              <a className="brand" href="#home">
                <Heart size={17} fill="currentColor" /> for you, always
              </a>
              <div className="nav-actions">
                <span className="nav-note">
                  <Sparkles size={14} /> made with love
                </span>


                <button
                  className="music-toggle"
                  onClick={toggleMusic}

                  aria-label={musicOn ? 'Pause music' : 'Play music'}
                >
                  {musicOn ? <Volume2 size={10} /> : <VolumeX size={10} />}{' '}
                  {musicOn ? 'Music on' : 'Play our song'}
                </button>
                <button
                  className="logout-btn"
                  onClick={handleLock}
                  aria-label="Lock or log out"
                >
                  <LogOut size={14} /> <span>Lock</span>
                </button>
                <button
                  className="logout-btn"
                  onClick={handleLogout}
                  aria-label="Lock or log out"
                >
                  <LogOut size={14} /> <span>Log out</span>
                </button>

              </div>
            </nav>
            <section className="hero section" id="home">
              <div className="hero-orb orb-one" />
              <div className="hero-orb orb-two" />
              <div className="eyebrow">
                <span /> A DAY AS SPECIAL AS YOU <span />
              </div>
              <div className="hero-heart">
                <Heart size={43} strokeWidth={1.2} fill="currentColor" />
                <span className="heart-spark">✦</span>
              </div>
              <p className="tiny-date">{birthdayDate}</p>
              <h1>
                Happy Birthday,
                <br />
                <em>{girlfriendName}</em>
              </h1>
              <p className="hero-copy">
                {heroTagline}
                <br />
                Today, the whole little universe is celebrating you.
              </p>
              <a className="primary-btn" href="#letter">
                A little something for you <Heart size={16} fill="currentColor" />
              </a>
              <Countdown />
              <div className="scroll-hint">
                <ArrowDown size={15} /> SCROLL INTO OUR LITTLE WORLD
              </div>
              <div className="orbit orbit-a" />
              <div className="orbit orbit-b" />
            </section>

            <section className="intro section">
              <div className="section-kicker">✧ JUST A REMINDER ✧</div>
              <h2>
                Today isn't just your birthday.
                <br />
                <em>It's a celebration of you.</em>
              </h2>
              <p className="body-copy">
                Of your beautiful heart, your infectious smile, your little quirks, and all the magic you
                bring without even trying.
              </p>
              <div className="three-stars">
                <span>✧</span>
                <span>♡</span>
                <span>✧</span>
              </div>
            </section>

            <section className="letter-section section" id="letter">
              <div className="section-kicker">✧ OPEN WHEN YOU'RE READY ✧</div>
              <h2>
                A letter, <em>from my heart.</em>
              </h2>
              <div className={`envelope-wrap ${opened ? 'is-open' : ''}`}>
                <div className="envelope-glow" />
                <div className="letter-paper">
                  <div className="paper-flower">✿</div>
                  <p className="letter-to">To my favourite person,</p>
                  <p className="letter-content">{loveLetter}</p>
                  <p className="letter-sign">
                    With all my love,
                    <br />
                    <em>{yourName}</em> ♡
                  </p>
                </div>
                <div className="envelope">
                  <div className="envelope-back" />
                  <div className="envelope-front" />
                  <div className="envelope-flap" />
                  <div className="wax-seal">
                    <Heart size={24} fill="currentColor" />
                  </div>
                </div>
              </div>
              {!opened ? (
                <button className="outline-btn" onClick={() => { setOpened(true), sounds.playEnavlope() }}>
                  <MailOpen size={16} /> Open your letter
                </button>
              ) : (
                <p className="opened-note">A thousand hugs tucked into every word. ♡</p>
              )}
            </section>

            <LoveCarousel photos={photos} />



            <LoveVideoSection
              src={videosArr}
              poster="/images/video-cover.jpg"
              dateLabel="OUR FAVORITE DAY"
              note="Every second with you feels like my favorite scene."
            />




            <section className="quote-section section">
              <div className="quote-stars">✦　✧　✦</div>
              <div className="section-kicker">✧ LITTLE WORDS, BIG FEELINGS ✧</div>
              <div className="quote-mark">“</div>
              <blockquote key={quoteIndex}>{quotes[quoteIndex]}</blockquote>
              <div className="quote-controls">
                <button
                  aria-label="Previous quote"
                  onClick={() => setQuoteIndex((quoteIndex + quotes.length - 1) % quotes.length)}
                >
                  ←
                </button>
                <span>
                  {String(quoteIndex + 1).padStart(2, '0')} <i>/</i>{' '}
                  {String(quotes.length).padStart(2, '0')}
                </span>
                <button
                  aria-label="Next quote"
                  onClick={() => setQuoteIndex((quoteIndex + 1) % quotes.length)}
                >
                  →
                </button>
              </div>
            </section>

            {/* <section className="gallery-section section">
              <div className="section-kicker">✧ OUR LITTLE PHOTO ALBUM ✧</div>
              <h2>
                Moments I wish <em>could last forever.</em>
              </h2>
              <p className="body-copy">A few snapshots from a story I never want to stop writing.</p>
              <div className="gallery-frame">
                <div className="photo-placeholder">
                  <ImageIcon size={35} />
                  <strong>Add your favourite photo</strong>
                  <span>Replace {photos[photoIndex].src} in the public/photos folder</span>
                </div>
                <img
                  className="gallery-photo"
                  src={photos[photoIndex].src}
                  alt={photos[photoIndex].caption}
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                  onLoad={(e) => {
                    e.currentTarget.style.display = 'block';
                  }}
                />
                <div className="photo-caption">{photos[photoIndex].caption}</div>
              </div>
              <div className="gallery-controls">
                <button
                  onClick={() => setPhotoIndex((photoIndex + photos.length - 1) % photos.length)}
                  aria-label="Previous photo"
                >
                  ←
                </button>
                <span>
                  {photoIndex + 1} / {photos.length}
                </span>
                <button
                  onClick={() => setPhotoIndex((photoIndex + 1) % photos.length)}
                  aria-label="Next photo"
                >
                  →
                </button>
              </div>
            </section> */}

            <section className="memories-section section">
              <div className="section-kicker">✧ LITTLE PIECES OF FOREVER ✧</div>
              <h2>
                Our story is made of
                <br />
                <em>little moments.</em>
              </h2>
              <p className="body-copy">
                Every milestone, every laugh, and the snapshots that hold them close.
              </p>

              <div className="timeline">
                {memories.map((memory, i) => {
                  const matchedPhoto = memory.image || photos[i]?.src;
                  const photoAlt = photos[i]?.caption || memory.title;

                  return (
                    <article
                      className={`memory-card ${i % 2 ? 'right' : ''}`}
                      key={memory.title}
                      style={{ animationDelay: `${i * 0.12}s` }}
                    >
                      <div className="timeline-dot">
                        <Heart size={13} fill="currentColor" />
                      </div>

                      <div className="memory-inner">
                        {matchedPhoto && (
                          <div className="memory-photo-wrap">
                            <img
                              src={matchedPhoto}
                              alt={photoAlt}
                              className="memory-photo"
                              loading="lazy"
                              onError={(e) => {
                                e.currentTarget.parentElement.style.display = 'none';
                              }}
                            />
                            <span className="memory-photo-tag">
                              #{String(i + 1).padStart(2, '0')} ♡
                            </span>
                          </div>
                        )}

                        <div className="memory-body">
                          <span className="memory-date">{memory.date}</span>
                          <h3>{memory.title}</h3>
                          <p>{memory.text}</p>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>


            <section className="reasons-section section">
              <div className="reason-icon">
                <Star size={24} fill="currentColor" />
              </div>
              <div className="section-kicker">✧ A VERY SHORT LIST ✧</div>
              <h2>
                Reasons you're <em>my favourite.</em>
              </h2>
              <p className="body-copy">There are a million. Here are just a few.</p>
              <button className="primary-btn" onClick={() => setShowReasons(!showReasons)}>
                {showReasons ? 'Hide the little list' : 'Tell me why ♡'} <Sparkles size={16} />
              </button>
              {showReasons && (
                <div className="reasons-list">
                  {reasons.map((reason, i) => (
                    <div className="reason-row" key={reason}>
                      <span>0{i + 1}</span>
                      {reason}
                      <Heart size={14} fill="currentColor" />
                    </div>
                  ))}
                </div>
              )}
            </section>

            <section className="gift-section section">
              <div className="section-kicker">✧ A GIFT, WRAPPED IN LOVE ✧</div>
              <h2>
                A little box of <em>happiness.</em>
              </h2>
              <p className="body-copy">Tap the gift. I hope it makes you smile.</p>
              <button
                className={`gift-3d ${giftOpen ? 'gift-open' : ''}`}
                onClick={() => setGiftOpen(!giftOpen)}
                aria-label="Open the 3D gift"
              >
                <span className="gift-lid" />
                <span className="gift-bow">♡</span>
                <span className="gift-ribbon-v" />
                <span className="gift-ribbon-h" />
                <span className="gift-base" />
                <span className="gift-pop">♥　✦　♥</span>
              </button>
              <p className="gift-caption">
                {giftOpen
                  ? 'Surprise! The biggest gift is getting to celebrate you. ♡'
                  : 'A little magic is waiting inside…'}
              </p>
            </section>

            <section className="surprise-section section">
              <div className="gift-box">
                <Gift size={42} strokeWidth={1.2} />
                <span>✦</span>
              </div>
              <div className="section-kicker">✧ ONE LAST THING ✧</div>
              <h2>
                There's a little <em>surprise</em>
                <br />
                waiting for you.
              </h2>
              <p className="body-copy">
                Because someone as lovely as you deserves a little extra magic.
              </p>
              <button className="surprise-btn" onClick={() => setShowSecret(!showSecret)}>
                {showSecret ? 'Close your surprise' : 'Unwrap your surprise'}{' '}
                <Heart size={16} fill="currentColor" />
              </button>
              {showSecret && (
                <div className="secret-card">
                  <div className="secret-sparkles">✧　♡　✧</div>
                  <h3>My wish for you</h3>
                  <p>
                    May this year surprise you with beautiful beginnings, brave dreams, peaceful mornings,
                    loud laughter, and every kind of happiness your heart can hold.
                  </p>
                  <strong>And may you always know how loved you are. ♡</strong>
                </div>
              )}
            </section>

            <section className="open-when-section section" id="open-when">
              <div className="section-kicker">✧ LITTLE LETTERS FOR EVERY FEELING ✧</div>
              <h2>
                Open when you <em>need a little love.</em>
              </h2>
              <p className="body-copy">
                Every envelope holds a hug, a reminder, or a few words from my heart.
              </p>
              <div className="open-when-grid">
                {openWhenLetters.map((letter, i) => (
                  <button
                    className={`when-envelope ${openLetter === i ? 'when-open' : ''}`}
                    key={letter.title}
                    onClick={() => setOpenLetter(openLetter === i ? -1 : i)}
                  >
                    <span className="when-icon">{letter.icon}</span>
                    <strong>{letter.title}</strong>
                    <small>{openLetter === i ? 'Tap to fold this letter' : 'Tap to open'}</small>
                    {openLetter === i && <span className="when-message">{letter.message}</span>}
                  </button>
                ))}
              </div>
            </section>

            <section className="hundred-section section">
              <div className="section-kicker">✧ ONE HUNDRED LITTLE THINGS ✧</div>
              <h2>
                100 reasons I <em>adore you.</em>
              </h2>
              <p className="body-copy">
                Pick a heart. Each one has a reason, and there are a hundred of them.
              </p>
              <div className="reason-counter">
                {reasonCard < 0
                  ? '♡ Choose a heart'
                  : `REASON ${String(reasonCard + 1).padStart(2, '0')} OF 100`}
              </div>
              <div className="reason-flip-card" key={reasonCard}>
                <span className="reason-big-heart">♥</span>
                <p>{reasonCard < 0 ? 'A little reminder is waiting…' : hundredReasons[reasonCard]}</p>
                <span className="reason-card-hint">
                  {reasonCard < 0 ? 'Tap a heart below' : 'A little piece of my heart ♡'}
                </span>
              </div>
              <div className="reason-heart-grid">
                {hundredReasons.map((_, i) => (
                  <button
                    key={i}
                    className={reasonCard === i ? 'chosen' : ''}
                    onClick={() => setReasonCard(i)}
                    aria-label={`Show reason ${i + 1}`}
                  >
                    ♡
                  </button>
                ))}
              </div>
              <button
                className="outline-btn"
                onClick={() =>
                  setReasonCard((reasonCard + 1 + hundredReasons.length) % hundredReasons.length)
                }
              >
                Surprise me with a reason ✨
              </button>
            </section>

            <section className="universe-section section">
              <div className="section-kicker">✧ SOMEWHERE BETWEEN THE STARS ✧</div>
              <h2>
                In every universe, <em>I'd find you.</em>
              </h2>
              <p className="body-copy">
                Touch a star to discover a little message written in the sky just for you.
              </p>
              <div className="star-sky">
                {universeStars.map((star, i) => (
                  <button
                    key={star.label}
                    className={`sky-star ${activeStar === i ? 'star-active' : ''}`}
                    style={{ left: `${star.x}%`, top: `${star.y}%`, animationDelay: `${i * 0.35}s` }}
                    onClick={() => setActiveStar(i)}
                    aria-label={star.label}
                  >
                    ✦
                  </button>
                ))}
                <div className="sky-constellation">♡</div>
              </div>
              {activeStar >= 0 && (
                <div className="star-message">
                  <span>✧ {universeStars[activeStar].label} ✧</span>
                  <p>{universeStars[activeStar].message}</p>
                </div>
              )}
              <p className="sky-footnote">A whole sky full of reasons to smile.</p>
            </section>

            <section className="voice-section section">
              <div className="section-kicker">✧ IF MY WORDS COULD REACH YOU ✧</div>
              <h2>
                A little voice note, <em>just for you.</em>
              </h2>
              <p className="body-copy">Press play whenever you want to hear me say it.</p>
              <div className="voice-player">
                <div className="voice-disc">♫</div>
                <div className="voice-info">
                  <strong>A message from {yourName}</strong>
                  <span>Recorded with love · just for you</span>
                  <audio ref={voiceRef} controls preload="none" src={voiceMessagePath} />
                </div>
              </div>
              <p className="asset-note">
                Add your recording as <code>public/audio/voice-message.mp3</code>.
              </p>
            </section>

            <section className="puzzle-section section">
              <div className="section-kicker">✧ A LITTLE GAME, A BIG SMILE ✧</div>
              <h2>
                Match the hearts to unlock <em>our moment.</em>
              </h2>
              <p className="body-copy">
                Find all 6 matching pairs to reveal a hidden memory tucked behind the cards.
              </p>

              <div className="game-stats-pill">
                <span>
                  PAIRS: {matchedSymbols.length} / {cardSymbols.length}
                </span>
                <i>•</i>
                <span>MOVES: {moves}</span>
              </div>

              {!puzzleSolved ? (
                <div className="memory-game-grid">
                  {deck.map((card) => {
                    const isFlipped =
                      flippedIds.includes(card.id) || matchedSymbols.includes(card.symbol);
                    const isMatched = matchedSymbols.includes(card.symbol);

                    return (
                      <button
                        key={card.id}
                        type="button"
                        className={`memory-tile ${isFlipped ? 'is-flipped' : ''} ${isMatched ? 'is-matched' : ''
                          }`}
                        onClick={() => handleCardFlip(card)}
                        aria-label={isFlipped ? card.symbol : 'Hidden card'}
                      >
                        <div className="memory-tile-inner">
                          <div className="memory-tile-front">♡</div>
                          <div className="memory-tile-back">{card.symbol}</div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="puzzle-reveal">
                  <img
                    src={puzzlePhotoPath}
                    alt="A favourite memory"
                    onError={(e) => (e.currentTarget.style.display = 'none')}
                  />
                  <div>
                    <span>✧ MEMORY UNLOCKED IN {moves} MOVES ✧</span>
                    <p>Every moment with you is a piece of my favourite story. ♡</p>
                  </div>
                </div>
              )}

              <button className="outline-btn" onClick={resetMemoryGame} style={{ marginTop: '24px' }}>
                Shuffle & play again ↻
              </button>
            </section>


            <section className="playful-section section">
              <div className="section-kicker">✧ A VERY IMPORTANT QUESTION ✧</div>
              <h2>
                How much do you <em>love me?</em>
              </h2>
              <p className="body-copy">Careful. There is only one correct answer. 😉</p>
              <button
                className="love-meter-btn"
                onClick={() =>
                  setLoveAnswer(
                    [
                      'Infinity plus one. ♡',
                      'More than all the stars. ✨',
                      'Enough to share my dessert… maybe. 🍰',
                      'So much that this website still isn’t enough. 💗',
                    ][Math.floor(Math.random() * 4)]
                  )
                }
              >
                Measure my love ♡
              </button>
              {loveAnswer && <div className="love-answer">{loveAnswer}</div>}
            </section>

            <section className="future-section section">
              <div className="section-kicker">✧ THE DREAMS STILL WAITING FOR US ✧</div>
              <h2>
                Our little <em>future bucket list.</em>
              </h2>
              <p className="body-copy">
                Ten tiny dreams I hope we get to turn into beautiful memories.
              </p>
              <div className="dream-list">
                {futureDreams.map((dream, i) => (
                  <div className="dream-row" key={dream}>
                    <span>{String(i + 1).padStart(2, '0')}</span>
                    <p>{dream}</p>
                    <span>♡</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="hug-section section">
              <div className={`hug-illustration ${hugged ? 'hug-active' : ''}`}>
                <span>🧸</span>
                <span>💗</span>
                <span>🧸</span>
              </div>
              <div className="section-kicker">✧ SENDING A LITTLE WARMTH ✧</div>
              <h2>
                Need a hug? <em>I've got you.</em>
              </h2>
              <p className="body-copy">Press the button and imagine the biggest, warmest hug.</p>
              <button
                className="primary-btn"
                onClick={() => {
                  setHugged(true);
                  window.setTimeout(() => setHugged(false), 2200);
                }}
              >
                {hugged ? 'Hug delivered! ♡' : 'Send me a virtual hug 🤗'}
              </button>
            </section>

            <section className="rose-section section">
              <div className={`digital-rose ${roseBloom ? 'rose-bloomed' : ''}`}>
                <div className="rose-stem" />
                <div className="rose-leaf leaf-left" />
                <div className="rose-leaf leaf-right" />
                <div className="rose-head">
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                </div>
              </div>
              <div className="section-kicker">✧ A FLOWER THAT NEVER FADES ✧</div>
              <h2>
                A rose, <em>only for you.</em>
              </h2>
              <p className="body-copy">A little flower for someone who makes my world bloom.</p>
              <button className="outline-btn" onClick={() => setRoseBloom(!roseBloom)}>
                {roseBloom ? 'Let the rose rest' : 'Make your rose bloom 🌹'}
              </button>
            </section>

            <section className="cake-section section">
              <div className="section-kicker">✧ MAKE A WISH, BIRTHDAY GIRL ✧</div>
              <h2>
                Your birthday <em>cake is ready.</em>
              </h2>
              <div className={`birthday-cake ${cakeBlown ? 'candles-out' : ''}`}>
                <div className="cake-candles">
                  <i />
                  <i />
                  <i />
                </div>
                <div className="cake-top" />
                <div className="cake-middle" />
                <div className="cake-bottom" />
              </div>
              <p className="body-copy">Close your eyes, make a wish, and blow out the candles.</p>
              <button className="primary-btn" onClick={() => setCakeBlown(!cakeBlown)}>
                {cakeBlown ? 'Light the candles again ✨' : 'Blow out the candles 💨'}
              </button>
              {cakeBlown && <p className="wish-message">May your sweetest wish find its way to you. ♡</p>}
            </section>

            <section className="diary-section section">
              <div className="section-kicker">✧ THOUGHTS I KEEP CLOSE ✧</div>
              <h2>
                Pages from my <em>little diary.</em>
              </h2>
              <p className="body-copy">Some thoughts about you, written down so they never get lost.</p>
              <div className="diary-stack">
                {diaryEntries.map((entry, i) => (
                  <button
                    className={`diary-page ${diaryIndex === i ? 'diary-expanded' : ''}`}
                    key={entry.title}
                    onClick={() => setDiaryIndex(diaryIndex === i ? -1 : i)}
                  >
                    <span>{entry.date}</span>
                    <strong>{entry.title}</strong>
                    {diaryIndex === i && <p>{entry.text}</p>}
                    <small>{diaryIndex === i ? 'Close entry' : 'Read this page ↗'}</small>
                  </button>
                ))}
              </div>
            </section>

            <section className="calendar-section section">
              <div className="section-kicker">✧ DAYS WORTH REMEMBERING ✧</div>
              <h2>
                A calendar full of <em>little us moments.</em>
              </h2>
              <div className="love-calendar">
                {loveDates.map((item, i) => (
                  <article key={item.title}>
                    <div className="calendar-date">{item.date}</div>
                    <div>
                      <strong>{item.title}</strong>
                      <p>{item.note}</p>
                    </div>
                    <span>♡</span>
                  </article>
                ))}
              </div>
              <p className="asset-note">
                Edit these dates in <code>src/data.js</code> to add your real anniversaries.
              </p>
            </section>

            <section className="promise-section section">
              <div className="section-kicker">✧ NOT JUST WORDS, BUT LITTLE PROMISES ✧</div>
              <h2>
                Things I promise <em>to keep choosing.</em>
              </h2>
              <div className="promise-list">
                {promises.map((promise, i) => (
                  <div key={promise}>
                    <span>♡</span>
                    <p>{promise}</p>
                  </div>
                ))}
              </div>
              <div className="promise-sign">With intention, today and always — {yourName}.</div>
            </section>

            <section className="finale-section section">
              <div className="section-kicker">✧ BEFORE YOU GO ✧</div>
              <h2>
                One more thing, <em>{girlfriendName}…</em>
              </h2>
              <p className="body-copy">
                If I could make one wish come true today, it would be to see you smile a little brighter.
              </p>
              <button className="finale-btn" onClick={launchFinale}>
                <PartyPopper size={17} /> Make a wish, my love
              </button>
              <p className="finale-note">Close your eyes, take a breath, and let the magic begin. ♡</p>
            </section>


            <section className="section" id="little-diary">
              <div className="section-kicker">✧ A LITTLE SPACE FOR YOUR THOUGHTS ✧</div>
              <h2>
                Your <em>personal diary.</em>
              </h2>
              <p className="body-copy">
                Open your diary whenever you feel like writing down a memory or a quiet thought.
              </p>

              <button
                className="primary-btn"
                onClick={() => setShowLittleDiary(!showLittleDiary)}
                style={{ marginTop: '28px' }}
              >
                <Sparkles size={16} /> {showLittleDiary ? 'Close your diary' : 'Open & write in your diary ♡'}
              </button>

              {showLittleDiary && (
                <div style={{ marginTop: '36px' }}>
                  <LittleDiary />
                </div>
              )}
            </section>




            <footer className="footer">
              <div className="footer-heart">
                <Heart size={20} fill="currentColor" />
              </div>
              <p className="footer-main">Made for you, with all my heart.</p>
              <p className="footer-name">
                {yourName} <span>♡</span> {girlfriendName}
              </p>
              <p className="footer-small">A little corner of the universe, forever yours.</p>
              <button className="share-btn" onClick={copyLink}>
                {copied ? 'Link copied ♡' : 'Share this little world'}
              </button>
            </footer>
            {finale && (
              <div
                className="finale-overlay"
                role="status"
                onClick={() => setFireworkSeed((v) => v + 1)}
              >
                <div key={`fw1-${fireworkSeed}`} className="firework firework-one" />
                <div key={`fw2-${fireworkSeed}`} className="firework firework-two" />
                <div key={`fw3-${fireworkSeed}`} className="firework firework-three" />
                <div className="finale-message">
                  <div className="finale-heart">♥</div>
                  <p>HAPPY BIRTHDAY</p>
                  <h2>
                    {girlfriendName}, you are <em>so loved.</em>
                  </h2>
                  <span>May every beautiful thing find its way to you. ♡</span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setFinale(false);
                    }}
                  >
                    Keep this moment ♡
                  </button>
                </div>
                <div className="confetti">
                  {Array.from({ length: 75 }, (_, i) => (
                    <i
                      key={i}
                      style={{
                        left: `${(i * 29) % 100}%`,
                        animationDelay: `${(i % 18) * 0.13}s`,
                        transform: `rotate(${i * 31}deg)`,
                      }}
                    >
                      {['✦', '♡', '♥', '✧', '·'][i % 5]}
                    </i>
                  ))}
                </div>
              </div>
            )}

          </main>
        )
    }




  </>
}

createRoot(document.getElementById('root')).render(<App />);
