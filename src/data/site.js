// Central place for links, contact details and navigation.
export const APP_STORE_URL = 'https://apps.apple.com/in/app/empathy-safe-listening-space/id6762980810';
export const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.empathyapp';

export const CONTACT = {
  email: 'help@empathyapp.in',
  whatsappDisplay: '+91 80743 36835',
  whatsappUrl: 'https://wa.me/918074336835',
};

export const SOCIAL = [
  { name: 'Instagram', url: 'https://www.instagram.com/empathyapp.in/' },
  { name: 'Facebook', url: 'https://www.facebook.com/profile.php?id=61585753557014' },
  { name: 'YouTube', url: 'https://www.youtube.com/@Empathyapp_talknow' },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/company/joinempathyapp/' },
];

export const GUIDE_MENU = [
  { label: 'Listening Guides', desc: 'Be truly heard', to: '/listening-guide/' },
  { label: 'Counselling Guides', desc: 'Structured, qualified guidance', to: '/counselling-guide/' },
  { label: 'Astro Guides', desc: 'Astrology with ethics', to: '/astro-guide/' },
  { label: 'Compare all guides', desc: 'See them side by side', to: '/compare-guides/' },
];

export const MAIN_NAV = [
  { label: 'How it Works', to: '/how-it-works/' },
  { label: 'Why Empathy', to: '/why-empathy/' },
  { label: 'About Us', to: '/about/' },
];

export const JOIN_MENU = [
  {
    label: 'Listener Application',
    desc: 'Become a Listening Guide',
    href: 'https://forms.gle/BNgf3BTmiBFwiKWD8',
    external: true,
  },
  {
    label: 'Counsellor Application',
    desc: 'Become a Counselling Guide',
    href: 'https://forms.gle/s8M8vEfqfdjATJr18',
    external: true,
  },
  {
    label: 'Astro Guide Application',
    desc: 'Become an Astro Guide',
    href: 'https://docs.google.com/forms/d/e/1FAIpQLSdCqIvk9CvhWTMh3FKfZpkIyqG_g6M6JWCXzukWytSlABNeJA/viewform',
    external: true,
  },
  { label: 'Why guide on Empathy', desc: 'How it works for Guides', to: '/become-a-guide/' },
];

export const FOOTER_COLUMNS = [
  {
    title: 'Guides',
    links: [
      { label: 'Listening Guides', to: '/listening-guide/' },
      { label: 'Counselling Guides', to: '/counselling-guide/' },
      { label: 'Astro Guides', to: '/astro-guide/' },
      { label: 'Compare All Guides', to: '/compare-guides/' },
    ],
  },
  {
    title: 'Platform',
    links: [
      { label: 'How It Works', to: '/how-it-works/' },
      { label: 'Why Empathy', to: '/why-empathy/' },
      { label: 'FAQ', to: '/faq/' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', to: '/about/' },
      { label: 'Become a Guide', to: '/become-a-guide/' },
      { label: 'Blog', to: '/blogs/' },
      { label: 'Contact', to: '/contact/' },
    ],
  },
];

export const LEGAL_LINKS = [
  { label: 'Terms & Conditions', to: '/terms/' },
  { label: 'Privacy Policy', to: '/privacy/' },
  { label: 'Guide Policy', to: '/guide-policy/' },
];
