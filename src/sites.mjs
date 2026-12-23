// Site settings. Each site's pages come from src/content/pages/<key>/.
// nav: list page URLs to show in the header; empty means every Pillar, Support and Brand page.
// Facts still to confirm are marked TODO and render as yellow placeholders.
export const HUB = 'auscy';

export const SITES = {
  auscy: {
    prefix: 'AC', domain: 'auscy.com.au', name: 'AusCy', tagline: 'SOCI and board cyber governance, Perth',
    accent: '#0b5fff', accentDark: '#5b8fff',
    nav: [],
    contact: '/contact', ctaLabel: 'Book a briefing',
  },
  cyberhelp: {
    prefix: 'CH', domain: 'cyberhelp.now', name: 'Cyber Help Now', tagline: 'Urgent help when you have been hacked or scammed',
    accent: '#c62828', accentDark: '#ff6b6b', helpLines: true,
    nav: [],
    contact: 'https://auscy.com.au/contact', ctaLabel: 'Book a call',
  },
  aussiecyberhelp: {
    prefix: 'SB', domain: 'aussiecyberhelp.com.au', name: 'Aussie Cyber Help', tagline: 'Plain-English cyber security for small business',
    accent: '#6a3fd1', accentDark: '#a98bff',
    nav: [],
    contact: '/cyber-security-checklist', ctaLabel: 'Free checklist',
  },
  aussieaiguys: {
    prefix: 'AI', domain: 'aussieaiguys.com.au', name: 'Aussie AI Guys', tagline: 'AI governance for small business',
    accent: '#b25a00', accentDark: '#ffa84d',
    nav: [],
    contact: '/ai-governance-review', ctaLabel: 'Book a review',
  },
  aussieitguy: {
    prefix: 'IG', domain: 'aussieitguy.com.au', name: 'Aussie IT Guy', tagline: 'Information governance for small business',
    accent: '#00788a', accentDark: '#4fd3e6',
    nav: [],
    contact: '/data-map-template', ctaLabel: 'Free data map',
  },
};

// Business facts for footers and schema. Fill these in before launch.
export const FACTS = {
  legalName: null,      // TODO: registered business name
  abn: null,            // TODO: ABN
  email: null,          // TODO: business email
  phone: null,          // TODO: business phone
  bookingUrl: null,     // TODO: how leads book (form, calendar link)
  city: 'Perth, Western Australia',
};
