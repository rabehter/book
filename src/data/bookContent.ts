export const BOOK_ASSETS = {
  cover3D: '/assets/aistudio/Portrait_canin_en_couverture_orange_ec28fdde.png',
  fullSpread: '/assets/aistudio/Votre_chien_vous_observe_720428b1.png',
  bondingPhoto: '/assets/aistudio/Complicit__chaleureuse_avec_un_Labrador_c7ed52d3.png',
  doomenicooAvatar: '/assets/aistudio/Portrait_Instagram_de_Labrador_dor___l_gant_d8c73ef9.png',
} as const;

export const BOOK_PRICE = 19;

export const CHECKOUT_URL =
  'https://whop.com/checkout/plan_CdnZ3bfv2rQOn/?session=chs_PLcT5xRpGrwM5o';

export const DIGITAL_EDITION = {
  id: 'digital' as const,
  title: 'Instant Digital Edition (PDF + EPUB)',
  subtitle: 'Start reading in 30 seconds on your phone, tablet, Kindle, or laptop',
  price: BOOK_PRICE,
  deliveryNote: 'Immediate download link sent straight to your inbox after checkout',
  formatSpecs: 'High-resolution full-color layout · Compatible with all devices · 214 pages',
};

export interface CuriosityMystery {
  id: string;
  number: string;
  question: string;
  hook: string;
  teaserAnswer: string;
  chapterRef: string;
}

export const CURIOSITY_MYSTERIES: CuriosityMystery[] = [
  {
    id: 'stare',
    number: '01',
    question: 'Why does your dog stare at you when you say nothing?',
    hook: 'It is never an empty gaze—it is a silent emotional scan.',
    teaserAnswer:
      'Dogs track micro-shifts in your facial muscles, gaze direction, and breathing rhythm to read your intentions before you move. In Chapter 1, discover how your dog maps your mood in less than four seconds.',
    chapterRef: 'Chapter 1 · The Silent Language of Eyes',
  },
  {
    id: 'scent',
    number: '02',
    question: 'Can he sense your emotions before you express them?',
    hook: 'You breathe the air; your dog reads the chemistry of your feelings.',
    teaserAnswer:
      'Stress, sadness, and relief alter your body chemistry in microscopic ways your dog detects immediately. This book reveals why he rests his chin on your knee the exact moment you try to hide how you feel.',
    chapterRef: 'Chapter 2 · Secrets of the Sixth Sense',
  },
  {
    id: 'dreams',
    number: '03',
    question: 'Does he dream while sleeping beside you on the sofa?',
    hook: 'Why his paws twitch, his ears flick, and soft barks escape in the dark.',
    teaserAnswer:
      'Neuroscience reveals that dogs enter deep REM sleep and replay moments from their daily routine—especially the faces and routines of the humans they love most. Learn what his midnight movements really mean.',
    chapterRef: 'Chapter 3 · Inside the Sleeping Canine Mind',
  },
  {
    id: 'words',
    number: '04',
    question: 'How much does he really understand about your words and habits?',
    hook: 'Your keys, your shoes, your morning sigh—he has memorized every clue.',
    teaserAnswer:
      'Beyond basic commands, dogs connect vocal tone, time cues, and subtle household patterns with startling accuracy. You will be amazed by how he predicts your arrival long before your car pulls up.',
    chapterRef: 'Chapter 4 · Hidden Intelligence on Your Sofa',
  },
  {
    id: 'wolves',
    number: '05',
    question: 'What ancient wolf instincts still live inside your gentle companion?',
    hook: 'Circling before bed, guarding doorways, and following you from room to room.',
    teaserAnswer:
      'Behind that innocent expression lies thousands of years of evolutionary wisdom. Understanding those wild roots turns puzzling everyday habits into moments of awe and deeper connection.',
    chapterRef: 'Chapter 5 · From Wild Wolves to Loyal Companions',
  },
];

export interface DiscoveryPillar {
  index: string;
  title: string;
  description: string;
}

export const DISCOVERY_PILLARS: DiscoveryPillar[] = [
  {
    index: '01.',
    title: "The hidden intelligence behind your dog's innocent face",
    description:
      'Surprising scientific discoveries about how dogs analyze situations, make decisions, and read human expressions.',
  },
  {
    index: '02.',
    title: 'The true meaning of everyday behaviors you misunderstood',
    description:
      'Decode head tilts, sudden yawns, ear angles, staring contests, and why he brings you toys at the front door.',
  },
  {
    index: '03.',
    title: 'The powerful bond that keeps dogs deeply connected to humans',
    description:
      'How quiet eye contact triggers the exact same bonding hormone in both your brain and your dog’s.',
  },
  {
    index: '04.',
    title: 'The fascinating history of dogs—from wild wolves to loyal companions',
    description:
      'The unforgettable story of how dogs chose life beside humans and became the animal that knows us best.',
  },
  {
    index: '05.',
    title: 'Practical tips for a happier, healthier, more fulfilling life',
    description:
      'Simple daily rituals that strengthen trust, reduce anxiety, and make every year together richer.',
  },
];

export interface ReaderTestimonial {
  name: string;
  role: string;
  quote: string;
  outcome: string;
}

export const READER_TESTIMONIALS: ReaderTestimonial[] = [
  {
    name: 'Emily Carter',
    role: 'Golden Retriever Owner · Austin, TX',
    quote:
      'I always thought my dog stared at me just for treats. After Chapter 2, I recognized his stress and reassurance cues—and our daily walks transformed overnight.',
    outcome: 'Calmer communication within 2 weeks',
  },
  {
    name: 'Tyler Bennett',
    role: 'Pet Photographer · Denver, CO',
    quote:
      'It blends real science with pure heart. I read the entire digital book in one evening with my dog curled up beside me, looking at him in total amazement.',
    outcome: '15+ strange behaviors finally decoded',
  },
  {
    name: 'Dr. Rachel Morgan',
    role: 'Veterinarian & Dog Mom of Two · Portland, OR',
    quote:
      'What makes Doomenicoo’s book special is how effortlessly it translates canine behavioral science into warm, unforgettable storytelling every dog lover should read.',
    outcome: 'Top recommendation for new dog owners',
  },
];

export const CHAPTER_EXCERPT = {
  chapterTitle: 'Exclusive Excerpt from Chapter 1',
  headline: 'The Moment Everyone Assumes Nothing Is Happening',
  paragraphs: [
    'You sit down on your sofa at the end of a long day. The room is quiet, your phone is in your hand, and you have not said a single word. Yet across the rug—or right at the other end of the cushions—your dog lifts his head and locks his eyes onto yours.',
    'In the exact second you think it is just an ordinary stare, your dog’s brain has already completed a remarkable assessment: the speed of your blinking, the drop of your shoulders, and the shift in your breathing. Dogs do not wait for spoken language to understand us; over thousands of years, they mastered the art of reading silence itself.',
    'After reading this book, you will never look at that curious gaze the same way again—because you will finally know what your dog sees when he looks at you.',
  ],
};
