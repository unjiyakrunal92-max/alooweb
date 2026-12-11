import primenodeBannerImg from '../assets/primenode-banner.jpg';

// Toggle Vote page maintenance mode ON/OFF here (no code removal needed)
export const VOTE_MAINTENANCE = {
  enabled: false,
  badgeText: 'Maintenance · Fixing Soon',
  title: 'Voting Is Temporarily Under Maintenance',
  subtitle:
    'None of the vote links are working right now while we fix and reconfigure our voting providers. Your rewards and vote streaks will return as soon as maintenance is complete.',
  eta: 'Fixing Soon',
  discordUrl: 'https://discord.gg/Ecf6UJq8MR',
};

export const ACTIVE_AD = {
  enabled: true,
  mediaType: 'image',
  mediaSrc: primenodeBannerImg,
  link: 'https://discord.gg/SDu89h9Sut',
  altText: 'PrimeNode Game Hosting — Starting ₹20/GB • 10% OFF First Month with Code ALOO10',
  showBadge: true,
  partnerName: 'PrimeNode Game Hosting',
  promoCode: 'ALOO10',
  offerHeadline: '10% OFF First Month',
};

export const VOTE_LINKS = [
  {
    id: 1,
    number: '#1',
    name: 'Vote Link #1',
    site: 'Minecraft-MP',
    domain: 'minecraft-mp.com',
    url: 'https://minecraft-mp.com/server/362586/vote',
    reward: '5k Money + Vote Key',
    badgeColor: '#8b5cf6',
  },
  {
    id: 2,
    number: '#2',
    name: 'Vote Link #2',
    site: 'Minecraft ServerList',
    domain: 'minecraft-serverlist.com',
    url: 'https://minecraft-serverlist.com/server/6140/vote',
    reward: '5k Money + Vote Key',
    badgeColor: '#6366f1',
  },
  {
    id: 3,
    number: '#3',
    name: 'Vote Link #3',
    site: 'Minecraft Buzz',
    domain: 'minecraft.buzz',
    url: 'https://minecraft.buzz/vote/aloo-smp',
    reward: '5k Money + Vote Key',
    badgeColor: '#3b82f6',
  },
  {
    id: 4,
    number: '#4',
    name: 'Vote Link #4',
    site: 'TopG Servers',
    domain: 'topg.org',
    url: 'https://topg.org/minecraft-servers/server-685238',
    reward: '5k Money + Vote Key',
    badgeColor: '#0ea5e9',
  },
  {
    id: 5,
    number: '#5',
    name: 'Vote Link #5',
    site: 'Minecraft Server List',
    domain: 'minecraft-server-list.com',
    url: 'https://minecraft-server-list.com/server/524684/vote/',
    reward: '5k Money + Vote Key',
    badgeColor: '#10b981',
  },
  {
    id: 6,
    number: '#6',
    name: 'Vote Link #6',
    site: 'Planet Minecraft',
    domain: 'planetminecraft.com',
    url: 'https://www.planetminecraft.com/server/aloo-smp/vote/',
    reward: '5k Money + Vote Key',
    badgeColor: '#FB2910',
  },
  {
    id: 7,
    number: '#7',
    name: 'Vote Link #7',
    site: 'Best Minecraft Servers',
    domain: 'best-minecraft-servers.co',
    url: 'https://best-minecraft-servers.co/server-aloo-smp.33349/vote',
    reward: '5k Money + Vote Key',
    badgeColor: '#FB7E10',
  },
  {
    id: 8,
    number: '#8',
    name: 'Vote Link #8',
    site: 'Minecraft Pocket-Servers',
    domain: 'minecraftpocket-servers.com',
    url: 'https://minecraftpocket-servers.com/server/134299/vote/',
    reward: '5k Money + Vote Key',
    badgeColor: '#FBBF24',
  },
  {
    id: 9,
    number: '#9',
    name: 'Vote Link #9',
    site: 'MinecraftKrant',
    domain: 'minecraftkrant.nl',
    url: 'https://minecraftkrant.nl/server/aloo-smp/vote',
    reward: '5k Money + Vote Key',
    badgeColor: '#ec4899',
  },
  {
    id: 10,
    number: '#10',
    name: 'Vote Link #10',
    site: 'Minecraft Menu',
    domain: 'minecraft.menu',
    url: 'https://minecraft.menu/server-aloo-smp.6968/vote',
    reward: '5k Money + Vote Key',
    badgeColor: '#14b8a6',
  },
  {
    id: 11,
    number: '#11',
    name: 'Vote Link #11',
    site: 'MineTier',
    domain: 'minetier.com',
    url: 'https://minetier.com/server/aloo-smp#vote',
    reward: '5k Money + Vote Key',
    badgeColor: '#38bdf8',
  },
];

export const TOP_VOTERS = [];

export const VOTE_FAQS = [
  {
    id: 'freq',
    question: 'How often can I vote across all 11 links?',
    answer: `Most server lists allow 1 vote every 24 hours (a few reset every 12h). Voting on all ${VOTE_LINKS.length} links daily earns 55k Money, 11 Vote Crate Keys, and +2,750 Level XP.`,
  },
  {
    id: 'bedrock',
    question: 'How should Bedrock / PE players enter their username?',
    answer: 'Prefix your Xbox / Bedrock Gamertag with a dot, for example .Steve (or replace spaces with underscores if applicable). Use the Edition switcher at the top to format and copy your exact IGN automatically.',
  },
  {
    id: 'claim',
    question: 'How do I claim my rewards in-game?',
    answer: 'Rewards credit automatically within ~60 seconds when you are online. If you voted while offline, join AlooSMP and type /vote claim in chat to collect all pending keys and cash.',
  },
  {
    id: 'ip',
    question: 'What is the Java & Bedrock Server IP and Port?',
    answer: 'Connect on Java Edition using play.aloosmp.fun (Port: 19140) or Bedrock / Pocket Edition using play.aloosmp.fun (Port: 19132). Both Cracked & Premium accounts are welcome.',
  },
];
