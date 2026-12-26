import { getPhotos, videoFromApi, } from "./services/diaryApi";
// const surprisePassword = import.meta.env.VITE_SUPRISEPASSWORD;

// 💗 Edit this file to personalize the whole website. No database is used.
export const girlfriendName = 'My Love Butki';
export const yourName = 'Your Rishabh';
export const birthdayDate = 'A day made just for you';
export const birthdayDateISO = '2027-01-05T00:00:00'; // Set her birthday: YYYY-MM-DDTHH:mm:ss
export const heroTagline = 'A little universe, made just for you.';

// A simple front-end gate, not high-security authentication.
export const enablePasswordGate = true;
// export const surprisePassword = surprisePassword; // Change this to a private word only she knows.
export const surprisePassword = '0524'; // Change this to a private word only she knows.

// Add your own song at public/music/our-song.mp3, then keep this path or change it.
export const musicPath = '/music/Ed Sheeran - Perfect (Lyrics)(MP3_160K).mp3';

// Put photos in public/photos/ and replace these paths with your filenames.
export const photos = [];

export const photosArr = async () => {
  const response = await getPhotos();
  const formatted = (Array.isArray(response) ? response : []).map(
    ({ id, src, caption }) => ({
      id,
      src,
      caption,
    })
  );

  photos.splice(0, photos.length, ...formatted);
  return formatted;
};

export const videos = [];

export const videosArr = async () => {
  const response = await videoFromApi();

  // Handle both a list of videos or a single video object
  const list = Array.isArray(response)
    ? response
    : response && typeof response === 'object'
      ? [response]
      : [];

  const formatted = list.map(
    ({
      id,
      src,
      poster,
      coverPhoto, // Fallback if an older field name is returned
      title,
      subtitle,
      dateLabel,
      note,
      caption, // Fallback if an older field name is returned
      isPortrait,
    }) => ({
      id,
      src,
      poster: poster || coverPhoto || '',
      title: title || 'A little reel of my favorite us.',
      subtitle:
        subtitle ||
        'Press play, turn your sound up, and relive the moments words can never quite capture.',
      dateLabel: dateLabel || 'OUR SPECIAL REEL',
      note: note || caption || 'Every second with you feels like my favorite scene.',
      isPortrait: Boolean(isPortrait),
    })
  );

  videos.splice(0, videos.length, ...formatted);
  return formatted;
};




export const photo = [
  { src: '/photos/memory-1.jpg', caption: 'The beginning of something beautiful' },
  { src: '/photos/memory-2.jpg', caption: 'My favourite smile' },
  { src: '/photos/memory-3.jpg', caption: 'A moment I wish I could pause' },
  { src: '/photos/memory-4.jpg', caption: 'More memories, always' },
  { src: '/photos/memory-5.jpg', caption: 'Side by side, my favorite place to be' },
  { src: '/photos/memory-6.jpg', caption: 'Happiness looks like us' },
  { src: '/photos/memory-7.jpg', caption: 'Just hanging out and making memories' },
  { src: '/photos/memory-8.jpg', caption: 'Sun-kissed days and endless laughter' },
  { src: '/photos/memory-9.jpg', caption: 'Every day gets brighter with you' },
  { src: '/photos/memory-10.jpg', caption: 'Stealing kisses and my heart' },
  { src: '/photos/memory-11.jpg', caption: 'Holding onto you forever' },
  { src: '/photos/memory-13.jpg', caption: 'You have my whole heart' },
  { src: '/photos/memory-14.jpg', caption: 'Always silly, always together' },
  { src: '/photos/memory-15.jpg', caption: 'The way I look at you says it all' },
  { src: '/photos/memory-16.jpg', caption: 'Two smiles, one story' },
  { src: '/photos/memory-17.jpg', caption: 'Candid moments are the sweetest' },
  { src: '/photos/memory-18.jpg', caption: 'Standing tall together' },
  { src: '/photos/memory-19.jpg', caption: 'Closer to you every single day' },
  { src: '/photos/memory-20.jpg', caption: 'Pure joy in one frame' },
  { src: '/photos/memory-21.jpg', caption: 'My safe place and my greatest adventure' },
  { src: '/photos/memory-22.jpg', caption: 'Dressed up and falling deeper' },
  { src: '/photos/memory-23.jpg', caption: 'Our own little world' }
];

export const loveLetter = `My dearest love,\n\nIf I could wrap up every beautiful feeling in the world and give it to you, I still don't think it would be enough to show how much you mean to me. You make ordinary days feel magical, quiet moments feel special, and my world feel brighter just by being in it.\n\nI hope this new chapter brings you warmth, kindness, laughter, brave dreams, and every happiness your heart can hold. Keep shining in your own beautiful way, and never forget how wonderfully you are loved.\n\nToday, tomorrow, and in all the little moments in between — I'm cheering for you.\n\nHappy Birthday, my favourite person. ♡`;

export const quotes = [
  'In a room full of people, my heart would still look for you.',
  'You are my favourite notification, my safest thought, and my sweetest hello.',
  'Some people make life beautiful. You make my world feel like poetry.',
  'If I had to choose again, in every lifetime, I would still find my way to you.',
  'My favourite place is not a place. It is wherever you are.'
];

export const memories = [
  {
    date: 'THE BEGINNING',
    title: 'The day my story got sweeter',
    text: 'Some beginnings are quiet, but they change everything. Sitting there in pink, you gave me a thousand reasons to smile.'
  },
  {
    date: 'A LITTLE MOMENT',
    title: 'Your smile, my favourite view',
    text: 'I hope you never stop smiling that smile. It has a way of making even the longest day feel lighter.'
  },
  {
    date: 'PURE JOY',
    title: 'A moment I wish I could pause',
    text: 'Just one glance at how happy you look here reminds me how lucky I am to have you in my life.'
  },
  {
    date: 'TOGETHER',
    title: 'Where we truly started',
    text: 'Side by side, figuring things out and realizing that everything feels a little easier when you are around.'
  },
  {
    date: 'GOLDEN HOURS',
    title: 'My favourite place to be',
    text: 'Close together, matching the warmth of the day. No matter where we go, right next to you is home.'
  },
  {
    date: 'CANDID LAUGHS',
    title: 'Happiness looks like us',
    text: 'No filters, no posing—just genuine smiles and the effortless comfort of being completely ourselves.'
  },
  {
    date: 'HANGING OUT',
    title: 'Just us on the stairs',
    text: 'Even the simplest days just sitting around talking turn into the memories I hold onto the tightest.'
  },
  {
    date: 'SUNNY DAYS',
    title: 'Chasing sunlight and laughter',
    text: 'Outdoors, carefree, and soaking in the moment—every adventure is brighter when I get to share it with you.'
  },
  {
    date: 'EVERY DAY',
    title: 'Closer with every selfie',
    text: 'Another snapshot to remind me that my favourite part of any day is simply spending it with you.'
  },
  {
    date: 'SWEETEST MEMORY',
    title: 'Stealing kisses and my heart',
    text: 'One of those rare, candid moments that still makes my heart skip a beat every single time I look at it.'
  },
  {
    date: 'PROMISE',
    title: 'Holding onto you forever',
    text: 'Through every season and every busy day, holding your hand is still the best feeling in the world.'
  },
  {
    date: 'US',
    title: 'You have my whole heart',
    text: 'Two hands coming together to make one heart—simple, silly, and everything I ever wanted.'
  },
  {
    date: 'SILLY TIMES',
    title: 'Never a dull moment',
    text: 'From goofy poses to inside jokes, thank you for always keeping life fun and full of laughter.'
  },
  {
    date: 'THE WAY I LOOK AT YOU',
    title: 'Lost in your eyes',
    text: 'While you are smiling for the camera, I am just admiring the person who means everything to me.'
  },
  {
    date: 'TWO SMILES',
    title: 'One story, two happy hearts',
    text: 'Looking back at how far we have come, I still get the same butterflies whenever you smile at me.'
  },
  {
    date: 'QUIET MOMENTS',
    title: 'Comfort in the everyday',
    text: 'It does not take a grand occasion to make a great memory—just you, me, and a peaceful afternoon.'
  },
  {
    date: 'STANDING TALL',
    title: 'Better together, always',
    text: 'Whether we are dressed casual or heading out, having you by my side makes me feel unstoppable.'
  },
  {
    date: 'CLOSER',
    title: 'My constant favourite',
    text: 'Another frame, another smile, and another reminder that you are my favourite person to be around.'
  },
  {
    date: 'CUTEST FRAME',
    title: 'Effortlessly adorable',
    text: 'You do not even have to try—you bring so much warmth and charm into every single room you walk into.'
  },
  {
    date: 'SAFE PLACE',
    title: 'Leaning into forever',
    text: 'Whenever life gets loud, resting right next to you brings me all the peace I could ever ask for.'
  },
  {
    date: 'DRESSED UP',
    title: 'Looking our best together',
    text: 'Out on the green, dressed up and glowing—every milestone feels twice as special with you there.'
  },
  {
    date: 'OUR WORLD',
    title: 'More memories to make',
    text: 'The best chapters are still ahead of us—new places, silly jokes, long talks, and a lifetime of little adventures.'
  }
];


export const reasons = [
  'The way your smile makes everything feel lighter.',
  'Your kind heart and the way you care.',
  'How you make ordinary moments memorable.',
  'Your laugh — I could listen to it forever.',
  'Simply because you are wonderfully, uniquely you.'
];

// Extra romantic experiences — edit these locally; no database needed.
export const openWhenLetters = [
  { title: 'Open when you miss me', icon: '💌', message: 'Close your eyes for a second and imagine the biggest hug. Distance can separate moments, but it can never make you less loved. I am cheering for you, always. ♡' },
  { title: "Open when you're sad", icon: '🌷', message: 'You do not have to be happy every minute. Take your time, breathe, and remember that you are precious even on your hardest days. I am on your team.' },
  { title: "Open when you're angry", icon: '🫶', message: 'Take a breath, my love. You deserve patience, softness and understanding. I hope we always choose kindness while figuring things out together.' },
  { title: 'Open when you need a hug', icon: '🤗', message: 'Consider this your unlimited virtual hug. Squeeze your pillow, smile a little, and remember that someone is wishing they could hold you right now.' },
  { title: 'Open when you cannot sleep', icon: '🌙', message: 'Let the day go. You have done enough. May your thoughts grow quiet, your dreams be gentle, and tomorrow greet you with something beautiful.' }
];

export const hundredReasons = [
  'Your smile can change the mood of my entire day.', 'You make ordinary moments feel special.', 'Your laugh is one of my favourite sounds.', 'You care in ways you do not even notice.', 'You are beautifully, unapologetically you.',
  'You make me want to become a better person.', 'Your little quirks make you unforgettable.', 'You bring warmth wherever you go.', 'You make silence feel comfortable.', 'You have a beautiful way of seeing the world.',
  'You are stronger than you give yourself credit for.', 'Your happiness matters to me.', 'You make the smallest things worth remembering.', 'You have the kindest heart.', 'You make my world brighter.',
  'Your voice can calm a busy mind.', 'You are my favourite hello.', 'You make distance feel smaller.', 'You inspire me without trying.', 'You deserve every good thing life has to offer.',
  'You make me laugh at the most random things.', 'You are thoughtful in your own special way.', 'You make beautiful memories out of simple days.', 'You have a magic no one else can copy.', 'You are easy to admire.',
  'You make me excited about tomorrow.', 'Your dreams deserve to come true.', 'You are both soft and strong.', 'You make every conversation interesting.', 'You are my favourite notification.',
  'You have a smile I could recognise anywhere.', 'You make being myself feel easy.', 'You notice little details.', 'You make the world feel less ordinary.', 'You are worth celebrating every day.',
  'Your happiness is contagious.', 'You make even a boring day better.', 'You are full of beautiful surprises.', 'You have your own kind of sparkle.', 'You make me believe in little miracles.',
  'You are patient in ways I appreciate.', 'You have a lovely sense of humour.', 'You make me feel lucky.', 'You turn moments into stories.', 'You are my favourite person to tell things to.',
  'You make kindness look effortless.', 'You are brave even when you feel unsure.', 'You make my heart feel at home.', 'You are more wonderful than you know.', 'You make every season sweeter.',
  'You have a beautiful mind.', 'You are worth listening to.', 'You make me smile without being here.', 'You make plans feel exciting.', 'You are a lovely part of my life.',
  'You make little celebrations feel big.', 'You have a special way of comforting people.', 'You are never ordinary to me.', 'You make hope feel natural.', 'You are a reason to look forward to the day.',
  'You make me appreciate the present.', 'You are full of potential.', 'You deserve gentle days.', 'You make every memory glow.', 'You have a heart I deeply respect.',
  'You are fun to tease and lovely to adore.', 'You make every good song feel more meaningful.', 'You make the future feel bright.', 'You are a beautiful chapter in my story.', 'You make me grateful for coincidences.',
  'You are wonderfully unpredictable.', 'You make my favourite memories even better.', 'You deserve to be loved loudly and gently.', 'You have a way of making things okay.', 'You are my favourite kind of magic.',
  'You make me proud.', 'You make every little win worth sharing.', 'You are thoughtful, even in tiny ways.', 'You make my heart do silly things.', 'You are a gift to the people who know you.',
  'You make the moon look less beautiful by comparison.', 'You are someone I can keep discovering.', 'You make every day a chance for a new memory.', 'You deserve all the flowers.', 'You are lovely inside and out.',
  'You make love feel like friendship and home.', 'You make me believe the best is still ahead.', 'You are my favourite person to cheer for.', 'You make the world feel softer.', 'You are a beautiful reason to smile.',
  'You make every little detail matter.', 'You are worth every thoughtful effort.', 'You are my once-in-a-lifetime kind of person.', 'You make today brighter just by being in it.', 'And after all these reasons, I still have a million more.'
];

export const universeStars = [
  { label: 'The first hello', message: 'A tiny moment that became the beginning of something beautiful.', x: 13, y: 25 },
  { label: 'Your smile', message: 'If I could save one view forever, it would be your smile.', x: 32, y: 16 },
  { label: 'Our favourite memory', message: 'Some moments never leave the heart. This is one of mine.', x: 54, y: 32 },
  { label: 'My safe place', message: 'Home is sometimes a person, not a place.', x: 78, y: 19 },
  { label: 'A thousand dreams', message: 'There are so many beautiful things still waiting for us.', x: 22, y: 68 },
  { label: 'Always you', message: 'In every version of tomorrow, I hope we keep choosing joy.', x: 68, y: 72 },
  { label: 'My wish', message: 'May life be kind to you, today and every day.', x: 88, y: 53 }
];

export const futureDreams = ['Watch a sunrise together', 'Take a spontaneous road trip', 'Explore a new city hand in hand', 'Cook something and laugh at the result', 'Celebrate each other’s little wins', 'Make a home full of warmth', 'Dance together in the living room', 'Collect silly photos and stories', 'Support every big dream', 'Keep choosing each other, every day'];

export const diaryEntries = [
  { date: 'A thought I keep', title: 'You make simple days special', text: 'Sometimes nothing extraordinary happens. We just talk, laugh, or share a little moment. Somehow those are the moments I want to keep forever.' },
  { date: 'A little confession', title: 'I smile when I think of you', text: 'There are random moments in the day when something reminds me of you, and suddenly the day feels a little lighter.' },
  { date: 'A promise to myself', title: 'Never stop appreciating you', text: 'I never want the familiar to make me forget how lucky I am to know you. You deserve to feel appreciated in the little ways, every day.' }
];

export const loveDates = [
  { date: '27 May', title: 'A new life, more memories', note: 'A new chapter of our llfe started to fill with lovely moments.' },
  { date: '25 June', title: 'A little extra love', note: 'A reminder that you are adored. And accept that spend your entire life with me' },
  { date: '24 Nov ', title: 'My birthday', note: 'The universe choose me for you.' },
  { date: '05 Jan ', title: 'Your birthday, The world got luckier', note: 'The day someone wonderful came into this world.' }
];

export const promises = ['I will keep listening, even when the conversation is difficult.', 'I will celebrate your wins as if they were my own.', 'I will respect your dreams, space and individuality.', 'I will keep finding little ways to make you smile.', 'I will choose honesty, patience and kindness.', 'I will never stop learning how to love you better.'];

export const voiceMessagePath = '/audio/voice-message.mp3';
export const puzzlePhotoPath = '/photos/memory-1.jpg';
// Five extra reasons complete the 100-note collection.
hundredReasons.push(
  'You make even a quick hello feel meaningful.',
  'You remind me that the little things are the big things.',
  'You make my favourite stories better just by being in them.',
  'You deserve a lifetime of gentle surprises.',
  'Because being you is already more than enough.'
);
