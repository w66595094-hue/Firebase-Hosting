import heroBgImg from '../assets/images/banner_aurora_odyssey_1798017979462.jpg';

export const CONFIG = {
  name: 'AniVora',
  tagline: 'Your Ultimate Entertainment Universe',
  developer: 'AniVora Studios',
  version: '3.5.0',
  packageName: 'com.anivora.app',
  android: 'Android 7.0 and above',
  logo: './assets/aistudio/184c3c9cddb78c15a6808f198c7fc478_160b3196.jpg',
  apkUrl: 'https://github.com/w66595094-hue/My-prpj/releases/download/apk-latest/AniVora-latest.apk',
  telegram: 'https://t.me/anivoraofficial6',
  email: '',
  year: 2026,
  heroBg: heroBgImg,
  screenshots: [
    {
      title: 'Home',
      src: './assets/aistudio/Screenshot_20261223-142718_392fc6ce.jpg',
    },
    {
      title: 'Anime',
      src: './assets/aistudio/Screenshot_20261223-142807_452fa252.jpg',
    },
    {
      title: 'Movies & Series',
      src: './assets/aistudio/Screenshot_20261223-142809_266665c8.jpg',
    },
    {
      title: 'Live TV',
      src: './assets/aistudio/Screenshot_20261223-142815_a565e419.jpg',
    },
    {
      title: 'Featured',
      src: './assets/aistudio/Screenshot_20261223-143746_c6c6f613.jpg',
    },
    {
      title: 'Music',
      src: './assets/aistudio/Screenshot_20261223-142832_57d500db.jpg',
    },
  ],
  features: [
    {
      icon: 'anime',
      title: 'Anime & Entertainment Discovery',
      desc: 'Browse anime and trending entertainment in one place.',
      go: 'Anime',
      category: 'Anime',
      steps: [
        'Open the Home tab and tap the Anime filter chip above Top 10.',
        'Tap any poster card to check rating, release year, and Hindi / EN audio.',
      ],
      tip: 'Use the Featured banner carousel at the top to catch newly added anime faster.',
    },
    {
      icon: 'movies',
      title: 'Movies and Series',
      desc: 'Find movies and series fast.',
      go: 'Movies & Series',
      category: 'Movies',
      steps: [
        'Choose Movies or Series from the home category row or OTT shortcut tiles.',
        'Open a title card to review the synopsis and start streaming on Android 7.0+.',
      ],
      tip: 'Bookmark favorite franchises so new sequels stay easy to reach in one tap.',
    },
    {
      icon: 'live',
      title: 'Live TV Experience',
      desc: 'Watch live channels in the app.',
      go: 'Live TV',
      category: 'Live TV',
      steps: [
        'Tap Live TV in the bottom navigation bar to view active streams.',
        'Check the 576p, 720p HD, or 1080p label on each card and tap Watch.',
      ],
      tip: 'Switch to 576p/720p channels on slower mobile data for smoother playback.',
    },
    {
      icon: 'sports',
      title: 'Cricket and Sports',
      desc: 'Follow cricket and sports content.',
      go: 'Live TV',
      category: 'Live TV',
      steps: [
        'Head to the Live TV tab during live match windows to spot sports feeds.',
        'Tap the active channel card to jump straight into match coverage.',
      ],
      tip: 'Keep Telegram alerts on (@anivoraofficial6) for big match stream updates.',
    },
    {
      icon: 'music',
      title: 'Music Experience',
      desc: 'Listen to music without leaving the app.',
      go: 'Music',
      category: 'Music',
      steps: [
        'Launch the Music hub from the home platform shortcuts.',
        'Filter by For You, Punjabi, or Hindi, then tap Play Now or Shuffle.',
      ],
      tip: 'Tap the heart icon on tracks to build a quick Liked Songs mix inside v3.5.0.',
    },
    {
      icon: 'search',
      title: 'Smart Search',
      desc: 'Find a title in a few taps.',
      category: 'Tools',
      steps: [
        'Tap Search in the bottom bar and type a movie, series, or anime name.',
        'Scan matching posters with star ratings and dual-audio tags right away.',
      ],
      tip: 'Search by short keywords or genre names when browsing for something new.',
    },
    {
      icon: 'voice',
      title: 'Voice Search',
      desc: 'Say a title instead of typing it.',
      category: 'Tools',
      steps: [
        'Tap the microphone icon inside the Search bar on your Android keyboard.',
        'Speak the title clearly and pick the matching result from the grid.',
      ],
      tip: 'Make sure microphone permission is enabled once for instant hands-free lookup.',
    },
    {
      icon: 'watchlist',
      title: 'Personal Watchlist',
      desc: 'Save titles to watch later.',
      category: 'Series',
      steps: [
        'Tap + Add to List on the featured banner or any movie and series card.',
        'Reopen your saved queue anytime without searching again.',
      ],
      tip: 'Group weekend series binges inside your watchlist for quick one-tap resume.',
    },
    {
      icon: 'download',
      title: 'Offline Downloads',
      desc: 'Download to watch without internet.',
      category: 'Movies',
      steps: [
        'Open a supported title and select the Download option when available.',
        'Check free storage on your Android 7.0+ device before queuing long episodes.',
      ],
      tip: 'Download on Wi-Fi first so commuting playback stays smooth and data-free.',
    },
    {
      icon: 'profile',
      title: 'User Profiles',
      desc: 'Keep your own profile and settings.',
      category: 'Tools',
      steps: [
        'Open the More tab in the bottom bar to view your app preferences.',
        'Adjust playback and interface options to match your screen and connection.',
      ],
      tip: 'Keep History enabled so you can pick up episodes right where you stopped.',
    },
    {
      icon: 'personal',
      title: 'Personalized Experience',
      desc: 'See content that fits your taste.',
      category: 'Series',
      steps: [
        'Browse across Anime, Movies, Series, and Music to shape home recommendations.',
        'Use category filters to focus the feed on what you feel like watching now.',
      ],
      tip: 'Checking the Top 10 row highlights the most watched releases each day.',
    },
    {
      icon: 'notify',
      title: 'Notifications and Updates',
      desc: 'Get alerts for new content and updates.',
      category: 'Tools',
      steps: [
        'Keep AniVora updated (currently v3.5.0) via the Download section or Telegram.',
        'Join @anivoraofficial6 on Telegram for new release notices and support.',
      ],
      tip: 'If Android blocks an update APK, confirm it matches com.anivora.app before installing.',
    },
  ],
  why: [
    { icon: 'globe', title: 'Many experiences, one app', desc: 'Anime, movies, live TV, sports and music together.' },
    { icon: 'dark', title: 'Modern interface', desc: 'A clean dark design that is easy on the eyes.' },
    { icon: 'compass', title: 'Easy discovery', desc: 'Search and browse to reach content quickly.' },
    { icon: 'bookmark', title: 'Your watchlist', desc: 'Keep track of what you want to watch.' },
    { icon: 'play', title: 'Convenient viewing', desc: 'Watch wherever you are.' },
    { icon: 'phone', title: 'Built for Android', desc: 'A native Android app experience.' },
  ],
  faq: [
    ['What is AniVora?', 'AniVora is an Android entertainment app for anime, movies, live TV, sports and music.'],
    ['How can I download AniVora?', 'Tap any Download button on this page. The APK downloads to your phone; open it and allow installation from this source if Android asks.'],
    ['Which devices are supported?', 'Android phones and tablets. See the compatibility note in the download section.'],
    ['What entertainment features are available?', 'Anime, movies and series, live TV, sports, music, search, watchlist, downloads and profiles. See the Features section.'],
    ['How do I update the application?', 'Come back to this page and download the latest version, or follow update notices on our Telegram channel.'],
    ['How can I contact support?', 'Message us on Telegram using the Contact Support link in the footer.'],
  ],
  privacyText:
    'Write your Privacy Policy here.\nEdit CONFIG.privacyText in src/data/config.ts, or replace this with a link to your policy page.',
  termsText:
    'Write your Terms & Conditions here.\nEdit CONFIG.termsText in src/data/config.ts.',
};

export interface UserComment {
  name: string;
  text: string;
  rating: number;
  time: number;
}
