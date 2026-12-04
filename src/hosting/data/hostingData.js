// Isolated PrimeNodes Hosting Theme Data & Assets
import vectorObject1 from '../assets/vector_object_1.png';
import vectorGamer from '../assets/vector_object_gamer.png';
import logoSvg from '../assets/logo.svg';
import arrowRightSvg from '../assets/arrow-right.svg';
import userSvg from '../assets/user.svg';
import starSvg from '../assets/star.svg';
import trustpilotSvg from '../assets/trustpilot.svg';
import worldMapPng from '../assets/world_map.png';
import paymethodPng from '../assets/paymethod.png';
import cpusWebp from '../assets/cpus.webp';
import techBgPng from '../assets/tech_bg.png';
import centosPng from '../assets/centos.png';
import ubuntuPng from '../assets/ubuntu.png';
import debianPng from '../assets/debian.png';
import freebsdPng from '../assets/freebsd.png';
import webConsoleSvg from '../assets/web_console.svg';
import ftpSvg from '../assets/ftp.svg';
import modSvg from '../assets/mod.svg';
import subUsersSvg from '../assets/sub_users.svg';
import hexObjectPng from '../assets/hex_object.png';
import infoMinecraft from '../assets/game_info/minecraft.png';
import bannerMinecraft from '../assets/games_banner/minecraft.png';

// Feature icons
import iconRadar from '../assets/features_icons/radar.svg';
import iconCloud from '../assets/features_icons/cloud.svg';
import iconStopwatch from '../assets/features_icons/stopwatch.svg';
import iconCpu from '../assets/features_icons/cpu.svg';
import iconFolder from '../assets/features_icons/folder.svg';
import iconPeace from '../assets/features_icons/peace.svg';

export const PRIMENODES_LINKS = {
  discord: 'https://discord.gg/SDu89h9Sut',
  panel: 'https://panel.primenodes.in/',
  promoCode: 'ALOO10',
};

export const HOSTING_ASSETS = {
  vectorObject1,
  vectorGamer,
  logoSvg,
  arrowRightSvg,
  userSvg,
  starSvg,
  trustpilotSvg,
  worldMapPng,
  paymethodPng,
  cpusWebp,
  techBgPng,
  webConsoleSvg,
  ftpSvg,
  modSvg,
  subUsersSvg,
  hexObjectPng,
  infoMinecraft,
  bannerMinecraft,
};

export const HOSTING_FEATURES = [
  {
    icon: iconRadar,
    title: 'DDoS Protection',
    desc: 'Game-optimized DDoS protection reliably shields your Minecraft & VPS servers 24/7.',
  },
  {
    icon: iconCloud,
    title: 'Personal Backups',
    desc: 'Our Game Panel lets you create, restore, and download personal server backups in one click.',
  },
  {
    icon: iconStopwatch,
    title: '24 / 7 Support',
    desc: 'Fast 24/7 Discord & ticket support from experienced Minecraft server technicians.',
  },
  {
    icon: iconCpu,
    title: 'Fast Processors',
    desc: 'Intel Platinum & AMD EPYC CPUs paired with DDR4 RAM and NVMe storage for steady 20 TPS.',
  },
  {
    icon: iconFolder,
    title: 'Full File Access',
    desc: 'Complete SFTP and web file manager access to customize every plugin, mod, and config.',
  },
  {
    icon: iconPeace,
    title: 'Zero Overselling',
    desc: 'Dedicated resources guaranteed — smooth performance even during big community events.',
  },
];

export const MINECRAFT_BUDGET_PLANS = [
  { name: 'Basic', price: '₹40/month', ram: '2GB', cpu: '100%', storage: '5GB NVMe', ports: '2 (1 Primary + 1 extra)', backups: '3' },
  { name: 'Standard', price: '₹80/month', ram: '4GB', cpu: '150%', storage: '10GB NVMe', ports: '2 (1 Primary + 1 extra)', backups: '3' },
  { name: 'Plus', price: '₹120/month', ram: '6GB', cpu: '200%', storage: '15GB NVMe', ports: '2 (1 Primary + 1 extra)', backups: '3' },
  { name: 'Pro', price: '₹160/month', ram: '8GB', cpu: '250%', storage: '20GB NVMe', ports: '2 (1 Primary + 1 extra)', backups: '3' },
  { name: 'Premium', price: '₹240/month', ram: '12GB', cpu: '300%', storage: '30GB NVMe', ports: '2 (1 Primary + 1 extra)', backups: '3' },
  { name: 'Elite', price: '₹320/month', ram: '16GB', cpu: '350%', storage: '40GB NVMe', ports: '2 (1 Primary + 1 extra)', backups: '3' },
  { name: 'Ultimate', price: '₹480/month', ram: '24GB', cpu: '400%', storage: '50GB NVMe', ports: '2 (1 Primary + 1 extra)', backups: '3' },
  { name: 'Enterprise', price: '₹640/month', ram: '32GB', cpu: '500%', storage: '80GB NVMe', ports: '2 (1 Primary + 1 extra)', backups: '3' },
];

export const BUDGET_INFO_HIGHLIGHTS = [
  '97% Uptime Guaranteed',
  'Intel Platinum 8269CY / 8168 CPU',
  'India — Mumbai & Delhi',
  'Custom plan available on request',
];

export const MINECRAFT_PREMIUM_PLANS = [
  { name: 'Dirt Plan', price: '₹100/month', cpu: '100%', ram: '2GB', storage: '5GB SSD' },
  { name: 'Stone Plan', price: '₹200/month', cpu: '200%', ram: '4GB', storage: '10GB SSD' },
  { name: 'Copper Plan', price: '₹400/month', cpu: '300%', ram: '8GB', storage: '15GB SSD' },
  { name: 'Emerald Plan', price: '₹600/month', cpu: '350%', ram: '12GB', storage: '20GB SSD' },
  { name: 'Iron Plan', price: '₹800/month', cpu: '400%', ram: '16GB', storage: '30GB SSD' },
  { name: 'Lapis Plan', price: '₹1,220/month', cpu: '500%', ram: '24GB', storage: '40GB SSD' },
  { name: 'Gold Plan', price: '₹1,660/month', cpu: '600%', ram: '32GB', storage: '60GB SSD' },
  { name: 'Diamond Plan', price: '₹2,400/month', cpu: '800%', ram: '48GB', storage: '80GB SSD' },
];

export const PREMIUM_INFO_HIGHLIGHTS = [
  'AMD EPYC 7xxx / 9xxx',
  '256GB (64x4) 3600MHz DDR4 Memory',
  '6 x 1TB NVMe SSD Drive',
  '99.99% Uptime & Advanced DDoS Protection',
  'India — Mumbai & Delhi',
];

export const VPS_TIERS = [
  {
    step: 1,
    name: 'PLAT-6',
    ram: '6GB DDR4 ECC',
    core: '2 vCores',
    ssd: '50GB NVMe SSD',
    bw: 'Unmetered (1 Gbps)',
    ddos: 'Advanced DDoS Mitigation',
    location: 'India - Noida',
    price: '₹499/mo',
  },
  {
    step: 2,
    name: 'PLAT-8',
    ram: '8GB DDR4 ECC',
    core: '2 vCores',
    ssd: '80GB NVMe SSD',
    bw: 'Unmetered (1 Gbps)',
    ddos: 'Advanced DDoS Mitigation',
    location: 'India - Noida',
    price: '₹699/mo',
  },
  {
    step: 3,
    name: 'PLAT-12',
    ram: '12GB DDR4 ECC',
    core: '4 vCores',
    ssd: '100GB NVMe SSD',
    bw: 'Unmetered (1 Gbps)',
    ddos: 'Advanced DDoS Mitigation',
    location: 'India - Noida',
    price: '₹899/mo',
  },
  {
    step: 4,
    name: 'PLAT-16',
    ram: '16GB DDR4 ECC',
    core: '6 vCores',
    ssd: '150GB NVMe SSD',
    bw: 'Unmetered (1 Gbps)',
    ddos: 'Advanced DDoS Mitigation',
    location: 'India - Noida',
    price: '₹1,099/mo',
  },
  {
    step: 5,
    name: 'PLAT-24',
    ram: '24GB DDR4 ECC',
    core: '6 vCores',
    ssd: '200GB NVMe SSD',
    bw: 'Unmetered (1 Gbps)',
    ddos: 'Advanced DDoS Mitigation',
    location: 'India - Noida',
    price: '₹1,499/mo',
  },
  {
    step: 6,
    name: 'PLAT-32',
    ram: '32GB DDR4 ECC',
    core: '8 vCores',
    ssd: '300GB NVMe SSD',
    bw: 'Unmetered (1 Gbps)',
    ddos: 'Advanced DDoS Mitigation',
    location: 'India - Noida',
    price: '₹1,899/mo',
  },
  {
    step: 7,
    name: 'PLAT-48',
    ram: '48GB DDR4 ECC',
    core: '10 vCores',
    ssd: '350GB NVMe SSD',
    bw: 'Unmetered (1 Gbps)',
    ddos: 'Advanced DDoS Mitigation',
    location: 'India - Noida',
    price: '₹2,199/mo',
  },
  {
    step: 8,
    name: 'PLAT-64',
    ram: '64GB DDR4 ECC',
    core: '12 vCores',
    ssd: '400GB NVMe SSD',
    bw: 'Unmetered (1 Gbps)',
    ddos: 'Advanced DDoS Mitigation',
    location: 'India - Noida',
    price: 'Contact for Price',
  },
];

export const VPS_DISTROS = [
  { name: 'CentOS', img: centosPng },
  { name: 'Ubuntu', img: ubuntuPng },
  { name: 'Debian', img: debianPng },
  { name: 'FreeBSD', img: freebsdPng },
];

export const MAP_LOCATIONS = [
  { id: 'india', label: 'India', className: 'ht-india-mark ht-arrow-top' },
  { id: 'singapore', label: 'Singapore', className: 'ht-singapore-mark ht-arrow-right' },
];

export const CUSTOMER_REVIEWS = [
  {
    stars: 5,
    title: 'Rock-Solid SMP Performance!',
    text: 'PrimeNodes powers our community smoothly even during high-player events. Low India ping, steady 20 TPS, and quick support whenever we need it.',
    author: 'KRUNAL',
    role: 'ALOO SMP CO-OWNER',
  },
  {
    stars: 5,
    title: 'Best Minecraft & VPS Hosting',
    text: 'Zero unexpected downtime, ultra-fast NVMe speeds, and real DDoS protection right out of the box. Best value hardware for growing servers.',
    author: 'RAHUL BISWAS',
    role: 'OWNER',
  },
  {
    stars: 5,
    title: 'Lag-Free Content & Streams!',
    text: 'Recording videos and hosting subscriber events with PrimeNodes is super smooth. Great Singapore routing, clean Game Panel, and instant setup.',
    author: 'GTRONN',
    role: 'YOUTUBER',
  },
];

export const INCLUDED_GAME_FEATURES = [
  ['Instant Server Setup', 'Powered by NVMe SSDs', '24/7 Discord Support'],
  ['DDoS Protection', 'Full SFTP & File Access', 'Plugin & Modpack Installer'],
  ['Automated Backups', 'Sub-User Permissions', 'Free MySQL Database'],
];

export const SPECS_COMPARISON = [
  { label: 'Processor', premium: 'AMD EPYC 7xxx / 9xxx', budget: 'Intel Platinum 8269CY / 8168' },
  { label: 'Memory', premium: '256GB (64x4) 3600MHz DDR4', budget: 'High-Speed DDR4 ECC' },
  { label: 'Storage', premium: '6 x 1TB Enterprise NVMe SSD', budget: '5GB – 80GB NVMe SSD' },
  { label: 'Uptime Guarantee', premium: '99.99% Uptime', budget: '97% Uptime Guaranteed' },
  { label: 'Ports & Backups', premium: 'Dedicated Ports & Backups', budget: '2 Ports • 3 Backup Slots' },
  { label: 'Location', premium: 'India (Mumbai & Delhi) / Singapore', budget: 'India (Mumbai & Delhi)' },
  { label: 'DDoS Protection', premium: true, budget: true, isCheck: true },
  { label: 'Custom Plans Available', premium: true, budget: true, isCheck: true },
];

export const GAME_PANEL_TABS = [
  { id: 'console', label: 'Manage your server', desc: 'Real-time live console output, resource telemetry, and instant power controls.' },
  { id: 'type', label: 'Change server type', desc: 'Switch effortlessly between Paper, Purpur, Forge, Fabric, BungeeCord, or Vanilla.' },
  { id: 'logs', label: 'Server Logs', desc: 'Searchable crash reports and console history at your fingertips.' },
  { id: 'rcon', label: 'Remote Console', desc: 'Schedule commands, timed restarts, and automated broadcasts.' },
  { id: 'mods', label: 'Change Mods', desc: '1-click modpack & plugin installation directly inside the panel.' },
];

export const HOSTING_FAQS = [
  {
    q: 'How long before my Minecraft server is online?',
    a: 'All PrimeNodes services activate automatically upon order and are ready within minutes with pre-configured Java & Bedrock compatibility.',
  },
  {
    q: 'What hardware will host my server?',
    a: 'Budget nodes run Intel Platinum 8269CY/8168 CPUs with NVMe storage, while Performance (Premium) nodes run AMD EPYC 7xxx/9xxx with 256GB 3600MHz DDR4 and enterprise NVMe drives.',
  },
  {
    q: 'How do I access my Game Panel and support?',
    a: 'Manage your server anytime at panel.primenodes.in or open a ticket in our official Discord server for fast 24/7 assistance.',
  },
  {
    q: 'Can I install Mods & Plugins on my server?',
    a: 'Yes! Full SFTP access and 1-click Paper, Spigot, Forge, and Fabric installers are included across all Budget, Performance, and VPS plans.',
  },
  {
    q: 'How do I claim 10% OFF my first month?',
    a: 'Join our Discord via the Join button and mention promo code ALOO10 during checkout to get 10% OFF your first month.',
  },
  {
    q: 'Can I request a custom plan or upgrade later?',
    a: 'Yes! Custom RAM/CPU plans are available on request, and you can upgrade between Budget, Performance, or Intel Platinum VPS anytime without losing data.',
  },
];
