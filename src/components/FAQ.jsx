import '../styles/FAQ.css';
import { RiDiscordFill } from 'react-icons/ri';
import {
  MdHelpOutline as MdHelp,
  MdDns as MdDnsIcon,
  MdPhoneAndroid as MdPhone,
  MdPayment as MdPay,
  MdStorefront as MdStore,
  MdShield as MdProtect,
  MdLayers as MdVersion,
} from 'react-icons/md';
import {
  Badge,
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from './ui';

const FAQS = [
  {
    id: 'ip-address',
    icon: <MdDnsIcon />,
    question: 'What is the server IP and port for AlooSMP?',
    answer:
      'The main server IP for Bedrock Edition (Pocket Edition / MCPE, Windows, Consoles, and PojavLauncher) is play.aloosmp.fun with Port 19132 (Recommended). For Java Edition, connect using play.aloosmp.fun with Port 19140.',
  },
  {
    id: 'crossplay',
    icon: <MdPhone />,
    question: 'Can I play Aloo SMP from Mobile (Bedrock/PE) or PojavLauncher?',
    answer:
      'Yes! AlooSMP features seamless cross-play integration. Java Edition, Bedrock Edition, MCPE, and PojavLauncher players can all connect together in the same world with zero issues.',
  },
  {
    id: 'cracked-free',
    icon: <MdPay />,
    question: 'Is AlooSMP free to join and does it support cracked accounts?',
    answer:
      'Yes! AlooSMP is 100% free to join and there is no whitelist. We warmly welcome both premium and cracked Minecraft players (including TLauncher, Pojav, and official launchers).',
  },
  {
    id: 'version',
    icon: <MdVersion />,
    question: 'What Minecraft version do I need to connect?',
    answer:
      'AlooSMP supports Minecraft 1.16 through 26.x on both Java and Bedrock. The server world runs natively on 1.21.10 featuring custom TerraformGenerator biomes.',
  },
  {
    id: 'features-economy',
    icon: <MdStore />,
    question: 'What gameplay features and plugins are on AlooSMP?',
    answer:
      'AlooSMP offers custom player shops (EconomyShopGUI), a live auction house (AxAuctions), legendary crates (ExcellentCrates), balanced PvP combat (DeluxeCombat & PvPManager), bounties (DonutBounty), and 2b2t India Anarchy (/server 2b2t).',
  },
  {
    id: 'land-claim',
    icon: <MdProtect />,
    question: 'How do I protect my base and claim land against griefing?',
    answer:
      'Our GriefPrevention system allows you to easily claim territory with a golden shovel or /claim. All chests, builds, and farms inside your Survival claim are completely protected.',
  },
  {
    id: 'discord-support',
    icon: <RiDiscordFill />,
    question: 'How do I join the Discord or get staff support?',
    answer:
      'Join our active Discord community at discord.gg/Ecf6UJq8MR. You can chat with other players, claim vote/partner rewards, participate in giveaways, or open a support ticket with our staff team.',
  },
];

export const FAQ = () => {
  return (
    <section className="faq-section" id="faq">
      <div className="smp-container faq-inner">
        <div className="smp-section-header">
          <Badge variant="blue">
            <MdHelp /> Frequently Asked Questions
          </Badge>
          <h2 className="smp-section-title">
            Everything About <span>AlooSMP</span>
          </h2>
          <p className="smp-section-subtitle">
            Quick answers to the most common questions about connecting, cross-play, and gameplay.
          </p>
        </div>

        <div className="faq-accordion-wrap">
          <Accordion type="single" collapsible defaultValue="ip-address">
            {FAQS.map(({ id, icon, question, answer }) => (
              <AccordionItem key={id} value={id}>
                <AccordionTrigger>
                  <span className="faq-q-inner">
                    <span className="faq-q-icon">{icon}</span>
                    <span>{question}</span>
                  </span>
                </AccordionTrigger>
                <AccordionContent>{answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
