# Love Birthday Website 💗

A romantic, animated birthday greeting website built with React + Vite. All editable content lives in `src/data.js`; no database or backend is required.

## Run locally

```bash
npm install
npm run dev
```

Create a production build with `npm run build`.

## Included experiences

- Password welcome screen, animated hearts and falling flower petals
- Birthday countdown, music player, animated envelope and romantic quotes
- Photo gallery and relationship timeline
- Interactive 100 reasons wall (100 individual heart cards)
- Five Open When letters
- Clickable star map / Our Universe
- Voice message player
- Tap-to-solve memory puzzle that reveals a photo
- Playful love question with random responses
- Future-together bucket list
- Virtual hug animation and blooming digital rose
- Birthday cake with candle-blowing interaction
- Expandable secret diary entries
- Important-date calendar and personal promises
- Gift reveal, finale fireworks and confetti

## Personalize the website

Edit `src/data.js` to change names, birthday date, password, letters, quotes, memories, 100 reasons, future dreams, diary entries, dates and promises.

### Add photos

Place your images in `public/photos/` and update the `photos` array in `src/data.js`. The puzzle reveal uses `/photos/memory-1.jpg` by default.

### Add music

Place your chosen audio file at `public/music/our-song.mp3` (or update `musicPath` in `src/data.js`).

### Add your voice message

Record a message and place it at `public/audio/voice-message.mp3`.

## Notes

- The password gate is a front-end surprise, not secure authentication. Its password is visible in the client-side source.
- Music and voice playback require the user's tap due to browser autoplay restrictions.
- Replace sample text and placeholder dates with your real memories before sharing.
- The website respects `prefers-reduced-motion` for key decorative animations.
