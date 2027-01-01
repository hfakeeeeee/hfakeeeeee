export const sideProjects = [
  {
    name: 'Syncbox',
    repo: 'youtube-streaming',
    image: 'syncbox',
    alt: 'Syncbox listening room and collaborative queue setup',
    summary:
      'A shared YouTube room where friends add videos to one queue and listen in sync.',
    story:
      'Sending a link is easy. Getting everyone to press play at the same time takes more work. Syncbox shares playback state across devices so the group can follow one timeline.',
    feature:
      'Guests can join without creating an account. The player also integrates SponsorBlock to skip marked segments.',
    stack: 'React · TypeScript · Neon · Cloudflare Workers',
  },
  {
    name: 'Trackly',
    repo: 'Trackly',
    image: 'trackly',
    alt: 'Trackly budget overview with spending breakdown and daily allowance',
    summary:
      'A personal budget that turns income, bills and savings into a daily spending allowance.',
    story:
      'Trackly answers a practical question. How much can I spend today while still covering my bills and putting money aside?',
    feature:
      'Each budget sheet has its own period. Today’s allowance stays fixed while a preview shows how current spending affects tomorrow. A category chart shows where the money went.',
    stack: 'React · TypeScript · Vite · Neon',
  },
  {
    name: 'Game Hub',
    upcoming: true,
    image: 'game-hub',
    alt: 'Game Hub preview artwork with playing cards and dice',
    summary: 'A multiplayer game room for colleagues to play cards and board games together over Tết.',
    story: 'A place for colleagues to get together during the Lunar New Year. The plan is to let a host start a room and invite everyone to join from their own devices.',
    feature: 'The planned lineup includes a property trading game, Tiến lên miền Nam, Lô tô, Cờ cá ngựa, Blackjack and Poker. All games will use play points with no real-money stakes.',
  },
  {
    name: 'ShuttleSplit',
    repo: 'ShuttleSplit',
    image: 'shuttle',
    alt: 'ShuttleSplit payment summary with example players and individual fees',
    summary:
      'A badminton cost calculator for groups whose players join different sessions each month.',
    story:
      'Dividing the monthly court bill equally gets awkward when one player showed up once and another played every week. ShuttleSplit calculates each share using actual attendance.',
    feature:
      'Organizers can record court rental, shuttlecocks and extras, check individual session costs and mark payments as they come in.',
    stack: 'React · TypeScript · Neon · Cloudflare Workers',
  },
  {
    name: 'Night Council',
    repo: 'Werewolf',
    image: 'wolf',
    alt: 'Night Council room creation screen and briefing',
    summary:
      'Real-time Werewolf with private roles, night actions and a village vote at dawn.',
    story:
      'A host creates a room and friends join with a five-character code. The game keeps the group in sync as the village moves between night, discussion and voting.',
    feature:
      'A seer can inspect a role while the bodyguard chooses someone to protect. Chat access changes with the phase of the game and whether a player is still alive.',
    stack: 'React · TypeScript · Firestore',
  },
  {
    name: 'Interview Handbook',
    repo: 'Interview-Handbook',
    image: 'book',
    alt: 'Interview Handbook displaying a sample JavaScript question and answer',
    summary:
      'A bilingual study library for practicing technical interviews in English and Vietnamese.',
    story:
      'Use the same set of questions to practice explaining a concept in two languages. Categories, favorites and full-text search make it easy to revisit a topic.',
    feature:
      'Review mode hides the answer until you’re ready. Markdown supports comparison tables, and bulk import lets you update translations across a whole category.',
    stack: 'React · TypeScript · Firestore · Markdown',
  },
]

// Professional entries are deliberately separate. See README for the fields.
export const companyProjects = []
