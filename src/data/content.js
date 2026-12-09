// All home-page copy and lists. Edit text here; layouts read from this file.
import listeningImg from '../assets/images/listening-guide.webp';
import counsellingImg from '../assets/images/counselling-guide.webp';
import astroImg from '../assets/images/astro-guide.webp';
import blogFeelingAlone from '../assets/images/blog-feeling-alone.webp';
import blogStopCaring from '../assets/images/blog-stop-caring.webp';
import blogBreakup from '../assets/images/blog-breakup.webp';

export const GUIDE_TYPES = [
  {
    key: 'listening',
    italic: 'Listening',
    to: '/listening-guide/',
    image: listeningImg,
    alt: 'A Listening Guide in conversation',
    text: 'Thoughtful conversations that help you process emotions, find perspective, and feel truly heard.',
    tags: ['Chat', 'Audio', 'Video'],
    session: false,
    dark: false,
  },
  {
    key: 'counselling',
    italic: 'Counselling',
    to: '/counselling-guide/',
    image: counsellingImg,
    alt: 'A Counselling Guide offering structured guidance',
    text: 'Qualified professionals offering structured guidance for personal, career, and mental well-being.',
    tags: ['Chat', 'Audio', 'Video'],
    session: true,
    dark: false,
  },
  {
    key: 'astro',
    italic: 'Astro',
    to: '/astro-guide/',
    image: astroImg,
    alt: 'An Astro Guide with a glowing crescent moon',
    text: 'Intuitive astro guides that blend astro wisdom and practical understanding to give perspective on life decisions.',
    tags: ['Chat', 'Audio', 'Video'],
    session: true,
    dark: true,
  },
];

// Guides shown in the "Meet the Guides" carousel.
// Add guides to the counselling / astro lists and they will appear automatically.
export const GUIDES = {
  listening: [
    { name: 'Devika', initials: 'D', languages: 'Hindi, English, Bengali', rating: 4.7, ageGender: '32/F', helped: 1856, live: true },
    { name: 'Sanjna Rohra', initials: 'SR', languages: 'Hindi, English, Marathi, Sindhi', rating: 4.7, ageGender: '35/F', helped: 939, live: true },
    { name: 'Aisha', initials: 'A', languages: 'Hindi, English', rating: 4.9, ageGender: '29/F', helped: 2103, live: true },
    { name: 'Kavya Nair', initials: 'KN', languages: 'Malayalam, English, Hindi', rating: 4.8, ageGender: '30/F', helped: 1422, live: true },
    { name: 'Rohan', initials: 'R', languages: 'Hindi, English', rating: 4.6, ageGender: '28/M', helped: 814, live: true },
  ],
  counselling: [],
  astro: [],
};

export const GUIDE_TABS = [
  { key: 'listening', label: 'Listening Guides', short: 'Listening', badge: 'Listening Guide' },
  { key: 'counselling', label: 'Counselling Guides', short: 'Counselling', badge: 'Counselling Guide' },
  { key: 'astro', label: 'Astro Guides', short: 'Astro', badge: 'Astro Guide' },
];

export const SUPPORT_AREAS = [
  { title: 'Relationships & Family', icon: 'heart', dark: false, items: ['Marriage', 'Parenting', 'Dating', 'Family conflicts'] },
  {
    title: 'Emotional Life',
    icon: 'sun',
    dark: false,
    items: ['Anxiety', 'Self-esteem', 'Loneliness', 'Burnout', 'Relocation', 'Career pivot', 'Marriage', 'Starting over'],
  },
  { title: 'Work & Growth', icon: 'briefcase', dark: true, items: ['Career confusion', 'Toxic workplace', 'Burnout', 'Job loss'] },
];

export const TRUST_POINTS = [
  { title: 'Verified & Qualified Guides', text: 'Every Guide passes a structured verification of qualifications, certifications, and Government ID.' },
  { title: 'Professional Expertise', text: "See each Guide's experience, languages, ratings, and total consultations before you choose." },
  { title: 'Privacy by Design', text: 'Anonymous, encrypted, and confidential conversations, with protected document and horoscope sharing.' },
  { title: 'AI-Powered Safety', text: 'AI moderation blocks inappropriate content, abuse, and spam, keeping conversations safe and respectful.' },
  { title: 'Premium Human Guidance', text: 'Professional, respectful, ethical, and confidential consultations with genuine human understanding.' },
];

export const STEPS = [
  { title: 'Choose your Guide category', text: "Listening, Counselling, or Astro, based on what you're facing." },
  { title: 'Browse verified profiles', text: 'Credentials, expertise, experience, languages, ratings, and an introduction video.' },
  { title: 'Connect your way', text: 'Instant chat, audio, or video, or book a scheduled 45-minute consultation.' },
  { title: 'Gain clarity and direction', text: 'Structured, respectful, confidential conversations designed to help you move forward.' },
];

export const SAMPLE_PROFILE = {
  name: 'Shreya',
  badge: 'Astro Guide',
  rating: '4.8',
  ageGender: '21/F',
  chips: [
    { icon: 'globe', text: 'English, Hindi' },
    { icon: 'star', text: '4.3 (10 Reviews)' },
    { icon: 'phone', text: '68 Sessions' },
    { icon: 'clock', text: '608,532 Min' },
  ],
  specialities: ['Vedic', 'Palmistry', 'Tarot'],
  about:
    "Hey! I am Shreya. I specialize in astrology, tarot reading, and relationship counseling. My approach combines traditional Vedic wisdom with modern psychological insights to help you navigate life's challenges.",
  tagGroups: [
    { title: 'Communication', color: '#f43f5e', tags: ['In-Person', 'Chat', 'Call'] },
    { title: 'Personality', color: '#2ca58d', tags: ['Calm', 'Focused', 'Warm'] },
    { title: 'Hobbies', color: '#8f85ff', tags: ['Journaling', 'Hiking', 'Music'] },
  ],
  education: 'MBA',
  certification: 'Life Coach',
  successRate: '97%',
  repeatUsers: '27',
  availability: [
    ['Mon', '09:00 AM - 12:00 PM, 02:30 PM - 04:00 PM'],
    ['Tue', '08:00 AM - 09:00 AM'],
    ['Wed', '08:00 AM - 09:00 AM'],
    ['Thu', '08:00 AM - 09:00 AM'],
    ['Fri', '08:00 AM - 09:00 AM'],
    ['Sat', 'Unavailable'],
    ['Sun', '08:30 PM - 10:30 PM'],
  ],
};

export const PROFILE_CHECKS = [
  'Detailed background & credentials',
  'Verified ratings from real sessions',
  'Specialisation areas and languages spoken',
  'Availability and session formats',
];

export const LANGUAGES = [
  'English', 'Hindi', 'Marathi', 'Telugu', 'Tamil', 'Bengali', 'Gujarati',
  'Kannada', 'Malayalam', 'Punjabi', 'Odia', 'Assamese',
];

export const TESTIMONIALS = [
  { name: 'Anup Panchagar', role: 'App User', quote: 'Having a simple one-app would make things so much easier in life!', dark: false },
  { name: 'Mayankavath', role: 'App User', quote: 'I really appreciated our listener to her taught me how to overcome any situation', dark: true },
  {
    name: 'Bhavna M Dube',
    role: 'App User',
    quote: "Since I've been on this app has been a life changing for my health so much. I really needed this kind of support.",
    dark: false,
  },
];

export const BLOG_POSTS = [
  {
    slug: 'feeling-alone-5-tips-that-actually-help',
    title: 'Feeling Alone? 5 Tips That Actually Help',
    category: 'Loneliness',
    image: blogFeelingAlone,
    excerpt:
      'Loneliness lies to you. It tells you nobody would want to hear from you right now. It tells you reaching out would just be a burden, that everyone…',
    author: 'Nandani',
    minutes: 5,
  },
  {
    slug: '5-ways-to-stop-caring-about-someone-who-doesnt-care-about-you',
    title: "5 Ways to Stop Caring About Someone Who Doesn't Care About You",
    category: 'Relationships & Family',
    image: blogStopCaring,
    excerpt:
      "There's a very specific kind of tired that comes from caring about someone who's shown you, over and over, in small ways, that you're just not that…",
    author: 'Nandani',
    minutes: 6,
  },
  {
    slug: '3-ways-to-feel-like-yourself-again-after-a-breakup',
    title: '3 Ways to Feel Like Yourself Again After a Breakup',
    category: 'Relationships & Family',
    image: blogBreakup,
    excerpt:
      'Nobody tells you about the small things. The way you stop halfway through typing a text because you second-guess if it sounds needy now. The way you…',
    author: 'Nandani',
    minutes: 6,
  },
];

export const FAQS = [
  {
    q: 'What exactly is Empathy?',
    a: 'Empathy is a Human Conversation & Guidance Platform. We connect you with verified, qualified, and experienced Guides (Listening Guides, Counselling Guides, and Astro Guides) who help you navigate important life situations through professional knowledge, practical experience, ethical standards, and genuine human understanding.',
  },
  {
    q: 'How is Empathy different from free chat or listening apps?',
    a: 'Free platforms typically offer random, untrained users, unstructured venting, unclear data handling, and risky environments. Empathy offers verified and qualified Guides, structured consultations focused on clarity, strict professional boundaries, AI-powered safety, and absolute confidentiality. Different expertise, one trusted platform.',
  },
  {
    q: "What's the difference between the three Guide categories?",
    a: 'Listening Guides are thoughtful conversation partners who help you gain clarity through structured listening (instant chat, audio, video). Counselling Guides are qualified professionals with recognised education and certifications who provide structured guidance (instant plus scheduled 45-minute consultations). Astro Guides are verified astrologers, numerologists, and tarot professionals offering responsible, ethical guidance (instant plus scheduled 45-minute consultations).',
  },
  {
    q: 'Are my conversations private?',
    a: 'Yes. Conversations can be anonymous, consultations are confidential, data is handled with encryption, and document and horoscope sharing are protected. Privacy is built into every interaction by design.',
  },
  {
    q: 'Is Empathy therapy? Do you provide medical help?',
    a: 'No. Empathy provides professional human guidance, not medical diagnosis, prescriptions, clinical psychology, psychiatry, or emergency mental health care. If your situation requires clinical, legal, or emergency intervention, please seek the appropriate qualified service.',
  },
  {
    q: 'How do I become a Guide on Empathy?',
    a: 'Apply through the Become a Guide page, complete structured verification of your credentials and identity, finish onboarding and training, build your profile, and start offering consultations.',
  },
];
