// All copy, links and images for the site live here.
// Everything below is placeholder content carried over from v1 — swap freely.

import portrait from '@/assets/me-portrait.jpg'
import miffy from '@/assets/miffy.jpg'
import tokiPona from '@/assets/toki-pona.jpeg'
import books from '@/assets/books.png'
import crochet from '@/assets/crochet.jpg'
import smileyCover from '@/assets/smiley-cover.png'

export const SITE = {
  name: 'Jace Sung',
  heroWord: 'JACE',
  subtitle: 'portfolio · 2026',
  tagline: "korean-american · entj · 5'2\"",
  doodleWord: 'hi there',
}

export const NAV = [
  { label: 'About', href: '#about' },
  { label: 'Hobbies', href: '#hobbies' },
  { label: 'Projects', href: '#projects' },
]

export const SOCIALS = {
  instagram: { label: 'Instagram', href: 'https://www.instagram.com/jace.chaeyoon/' },
  github: { label: 'GitHub', href: 'https://github.com/iso-sejun' },
  linkedin: { label: 'LinkedIn', href: 'https://www.linkedin.com/in/jace-sung/' },
}
export const SOCIAL_LIST = Object.values(SOCIALS)

export const ABOUT = {
  heading: 'About me',
  photo: portrait,
  photoAlt: 'Portrait of Jace',
  photoScript: 'jace :)',
  caption: 'my interests · 2026',
  lede: "hi, i'm jace! i study math and computer science at dartmouth. on campus, i'm involved in the risc lab, dali lab, association of women in math, quant club, and alpha xi delta",
  cardTitle: 'current favorites',
  // Shown as a two-column grid (label in bold, item underneath), filled left to right.
  // Six entries make a 3x2 grid; an odd last entry stretches across both columns.
  favorites: [
    { label: 'favorite place', value: 'michaels craft store' },
    { label: 'favorite food', value: 'eomuktang' },
    { label: 'favorite drink', value: 'banana milk tea w/ tapioca' },
    // placeholders, pulled from elsewhere on the site
    { label: 'favorite musical artist', value: 'twice' },
    { label: 'favorite movie', value: 'mean girls' },
    { label: 'favorite color', value: 'pale pink and blue' },
  ],
}

// ── Interests ────────────────────────────────────────────────
// Add, remove or reorder entries freely — up to MAX_INTERESTS (8).
// Each one shows up as a tab under the photo.
//   title: short label for the tab
//   desc:  one or two sentences shown when the interest is selected
// Going over 8 is a type error in `pnpm build`; in dev the extras are dropped with a console warning.

export const MAX_INTERESTS = 8

export type Interest = {
  title: string
  desc: string
}

export const INTERESTS = [
  {
    title: 'kpop',
    desc: 'my playlist is 37 hours long. ive seen twice, itzy, ive, stray kids, and bigbang in concert',
  },
  {
    title: 'miffy',
    desc: 'super obsessed with miffy! ask me about my wallpapers and custom mood boards',
  },
  {
    title: 'fashion',
    desc: "love trying new outfits and im always down to spend a day at the mall",
  },
  {
    title: 'desserts',
    desc: "i love cafes, dessert cafes, boba shops, and anywhere that sells yummy desserts",
  },
  {
    title: 'lockpicking',
    desc: "i got into this in 5th grade and accidentally broke the lock on my front door",
  },
] satisfies UpTo<Interest, typeof MAX_INTERESTS>

// [] | [T] | [T, T] | ... up to N items
type UpTo<T, N extends number, Acc extends T[] = []> = Acc['length'] extends N
  ? Acc
  : Acc | UpTo<T, N, [...Acc, T]>

export const HOBBIES_INTRO = {
  heading: 'what i do for fun',
  photo: crochet,
  photoAlt: 'Jace posing in a vest',
}

export const HOBBIES = [
  {
    title: 'crochet',
    body: 'my #1 favorite thing of all time!! i love crocheting and making gifts for my friends',
    image: miffy,
    imageAlt: 'Flowers',
    fit: 'cover' as const,
    link: {
      label: 'See my crochet',
      href: 'https://docs.google.com/presentation/d/1moVVdnY9My8dtNNlimG_wCTZUKrNbFGy1qKpu9BUHK0/',
    },
  },
  {
    title: 'toki pona',
    body: 'toki pona is a conlang created by linguist sonja lang in 2001, with only around 140 words in its total vocabulary. ive been speaking it for a few years now',
    image: tokiPona,
    imageAlt: 'Toki pona notes',
    fit: 'cover' as const,
    link: { label: 'learn toki pona', href: 'https://tp-website-neon.vercel.app/' },
  },
  {
    title: 'reading',
    body: 'my favorite books/series: The Stormlight Archive, 3-Body Problem, The Poppy War, Harry Potter and the Methods of Rationality, House of Leaves.',
    image: books,
    imageAlt: 'Books I like',
    fit: 'contain' as const,
    link: null,
  },
]

export const PROJECTS = [
  {
    title: 'Hyperion',
    year: '2026',
    desc: 'Marketplace that tackles food waste for farms, lost profit for farmers, and access to fresh produce for low-income households.',
    link: 'https://www.youtube.com/watch?v=c2fOL3o77h4',
    linkLabel: 'Watch demo',
  },
  {
    title: 'Root to Recipe',
    year: '2026',
    desc: 'Recipe-search platform to find recipes, locate nearby grocery stores, and view a blended environmental score.',
    link: 'https://www.youtube.com/watch?v=VfJMw2h7dlI',
    linkLabel: 'Watch demo',
  },
  {
    title: 'Toki Pona Explained',
    year: '2026',
    desc: 'An informative webpage explaining the conlang toki pona — built so I could share one of my hobbies.',
    link: 'https://tp-website-neon.vercel.app/',
    linkLabel: 'Visit site',
  },
]

export const SONG = {
  title: 'Smiley',
  artist: 'Yena ft. Bibi',
  cover: smileyCover,
  spotifyUrl: 'https://open.spotify.com/track/4zCIxSnVWpGNghERX4uWZF',
}
