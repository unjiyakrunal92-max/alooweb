export const DISCORD_INVITE = 'https://discord.gg/Ecf6UJq8MR';

export const RANKS = [
  {
    id: 'banana',
    iconKey: 'banana',
    name: 'Banana Rank',
    price: 59,
    tag: '🍌 Banana',
    money: '$50,000',
    shards: 'None',
    homes: '3 Homes',
    fly: '—',
    accent: '#facc15',
    featured: false,
    perks: [
      { text: '/nick', iconKey: 'edit', inherited: false },
      { text: '/feed', iconKey: 'feed', inherited: false },
      { text: '/disposal', iconKey: 'disposal', inherited: false },
      { text: '3 Homes', iconKey: 'home', inherited: false },
      { text: 'Banana Rank Kit', iconKey: 'kit', inherited: false },
    ],
  },
  {
    id: 'warrior',
    iconKey: 'sword',
    name: 'Warrior Rank',
    price: 149,
    tag: '⚔️ Warrior',
    money: '$500,000',
    shards: '200',
    homes: '10 Homes',
    fly: '1h / day',
    accent: '#fb7185',
    featured: false,
    perks: [
      { text: 'Includes all Banana Rank perks', iconKey: 'check', inherited: true },
      { text: '/heal', iconKey: 'heal', inherited: false },
      { text: '/craft', iconKey: 'craft', inherited: false },
      { text: '/fly (1h everyday)', iconKey: 'fly', inherited: false },
      { text: '10 Homes', iconKey: 'home', inherited: false },
      { text: 'Warrior Rank Kit', iconKey: 'kit', inherited: false },
    ],
  },
  {
    id: 'champion',
    iconKey: 'crown',
    name: 'Champion Rank',
    price: 199,
    tag: '👑 Champion',
    money: '$1,500,000',
    shards: '500',
    homes: '10 Homes',
    fly: '3h / day',
    accent: 'var(--mc-grass)',
    featured: false,
    perks: [
      { text: 'Includes all Warrior Rank perks', iconKey: 'check', inherited: true },
      { text: '/near', iconKey: 'near', inherited: false },
      { text: '/enderchest', iconKey: 'echest', inherited: false },
      { text: '/ptime', iconKey: 'ptime', inherited: false },
      { text: '/fly (3h everyday)', iconKey: 'fly', inherited: false },
      { text: 'Champion Rank Kit', iconKey: 'kit', inherited: false },
    ],
  },
  {
    id: 'aloo',
    iconKey: 'starcrown',
    name: 'Aloo Rank',
    price: 299,
    tag: '🌟 Aloo',
    money: '$3,000,000',
    shards: '1,000',
    homes: 'Unlimited',
    fly: 'Unlimited',
    accent: '#fbbf24',
    featured: true,
    perks: [
      { text: 'Includes all Champion Rank perks', iconKey: 'check', inherited: true },
      { text: '/fly (unlimited)', iconKey: 'fly', inherited: false },
      { text: 'Access to All Rank Commands', iconKey: 'auto', inherited: false },
      { text: 'Unlimited Homes', iconKey: 'home', inherited: false },
      { text: 'Exclusive Server Benefits', iconKey: 'star', inherited: false },
      { text: 'Aloo Rank Kit', iconKey: 'kit', inherited: false },
    ],
  },
];

export const CRATE_KEYS = [
  {
    id: 'crate',
    iconKey: 'key',
    name: 'Spawner Keys',
    sub: 'Great starter crate rewards',
    accent: '#4ade80',
    bundles: [
      { count: 2, price: 55 },
      { count: 4, price: 100 },
      { count: 8, price: 190 },
      { count: 12, price: 275 },
      { count: 16, price: 360 },
    ],
  },
  {
    id: 'rare',
    iconKey: 'gem',
    name: 'Rare Keys',
    sub: 'Upgraded gear & crate loot',
    accent: 'var(--mc-grass)',
    bundles: [
      { count: 2, price: 65 },
      { count: 4, price: 120 },
      { count: 8, price: 230 },
      { count: 12, price: 335 },
      { count: 16, price: 440 },
    ],
  },
  {
    id: 'ultimate',
    iconKey: 'chest',
    name: 'Ultimate Keys',
    sub: 'High-tier weapons & armor',
    accent: '#fb7185',
    bundles: [
      { count: 2, price: 80 },
      { count: 4, price: 150 },
      { count: 8, price: 290 },
      { count: 12, price: 425 },
      { count: 16, price: 560 },
    ],
  },
  {
    id: 'fortune',
    iconKey: 'spark',
    name: 'Fortune Keys',
    sub: 'Best jackpots & vouchers',
    accent: '#fbbf24',
    bundles: [
      { count: 2, price: 85 },
      { count: 4, price: 160 },
      { count: 8, price: 310 },
      { count: 12, price: 455 },
      { count: 16, price: 600 },
    ],
  },
];

export const RANK_COMPARE_ROWS = [
  { label: 'Monthly Price', values: ['₹59', '₹149', '₹199', '₹299'] },
  { label: 'Starting Cash', values: ['$50,000', '$500,000', '$1,500,000', '$3,000,000'] },
  { label: 'Shards Bonus', values: ['—', '200', '500', '1,000'] },
  { label: 'Set Homes', values: ['3 Homes', '10 Homes', '10 Homes', 'Unlimited'] },
  { label: '/fly Access', values: ['—', '1h / day', '3h / day', 'Unlimited'] },
  { label: 'Utility Commands', values: ['/nick, /feed, /disposal', '+ /heal, /craft', '+ /near, /ec, /ptime', 'All Rank Commands'] },
];

export const GLOBAL_BENEFITS = [
  {
    iconKey: 'spawn',
    color: 'var(--mc-grass)',
    title: 'Spawn Recognition',
    desc: 'Your customized Ranked Player NPC is showcased right at the main server spawn.',
  },
  {
    iconKey: 'discord',
    color: 'var(--mc-grass)',
    title: 'Discord VIP Role',
    desc: 'Exclusive VIP Role & supporter badge automatically assigned in our Discord community.',
  },
  {
    iconKey: 'hof',
    color: '#fbbf24',
    title: 'Hall of Fame',
    desc: 'Your name is featured on the AlooSMP Official Website Donator & Rank Hall of Fame.',
  },
];

export const STORE_FAQS = [
  {
    id: 'delivery',
    question: 'How do I buy a Rank or Crate Key bundle?',
    answer: 'Click any Buy button to open our official Discord server, create a Store Ticket, share your Minecraft username (Java or Bedrock), and our staff activates your perks within minutes.',
  },
  {
    id: 'bedrock',
    question: 'Do Ranks & Crate Keys work on Bedrock Edition?',
    answer: 'Yes! Connect via Java (play.aloosmp.fun Port 19140) or Bedrock / PE (play.aloosmp.fun Port 19132) — all ranks, tags, homes, and crate keys work identically across both editions.',
  },
  {
    id: 'support',
    question: 'Where does store support go?',
    answer: '100% of rank and key purchases fund AlooSMP server hosting, DDoS protection, custom plugin development, and monthly community events.',
  },
];
