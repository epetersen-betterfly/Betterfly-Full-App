export type RewardCategoryId = 'gift_cards' | 'wellness' | 'experiences' | 'giving_back';

export const REWARD_CATEGORY_LABELS: Record<RewardCategoryId, string> = {
  gift_cards: 'Gift Cards',
  wellness: 'Wellness',
  experiences: 'Experiences',
  giving_back: 'Giving Back',
};

export interface CatalogReward {
  id: string;
  title: string;
  subtitle: string;
  points: number;
  category: RewardCategoryId;
}

export interface ClaimedReward extends CatalogReward {
  claimedAt: string;
  redemptionCode: string;
}

export interface NgoCause {
  id: string;
  name: string;
  tagline: string;
  description: string;
  impactLine: string;
  focusArea: string;
}

export const INITIAL_CATALOG: CatalogReward[] = [
  {
    id: 'gc-amazon',
    title: '$25 Amazon',
    subtitle: 'Digital gift card · US only',
    points: 2500,
    category: 'gift_cards',
  },
  {
    id: 'gc-target',
    title: '$15 Target',
    subtitle: 'Digital gift card',
    points: 1500,
    category: 'gift_cards',
  },
  {
    id: 'wl-classpass',
    title: 'ClassPass credits',
    subtitle: 'One month starter pack',
    points: 3200,
    category: 'wellness',
  },
  {
    id: 'wl-headspace',
    title: 'Headspace Plus',
    subtitle: '3-month subscription',
    points: 1800,
    category: 'wellness',
  },
  {
    id: 'ex-spa',
    title: 'Local spa day',
    subtitle: 'Partner network · major metros',
    points: 4500,
    category: 'experiences',
  },
  {
    id: 'ex-cooking',
    title: 'Cooking class for two',
    subtitle: 'Virtual or in-person',
    points: 2800,
    category: 'experiences',
  },
  {
    id: 'gb-trees',
    title: 'Plant 50 trees',
    subtitle: 'Climate action bundle',
    points: 900,
    category: 'giving_back',
  },
  {
    id: 'gb-meals',
    title: 'School meals × 20',
    subtitle: 'US hunger relief partners',
    points: 1200,
    category: 'giving_back',
  },
];

export const INITIAL_CLAIMED: ClaimedReward[] = [
  {
    id: 'claimed-1',
    title: '$10 Starbucks',
    subtitle: 'Claimed reward',
    points: 1000,
    category: 'gift_cards',
    claimedAt: '2026-03-12T14:00:00.000Z',
    redemptionCode: 'SBX-7F3Q-9K2M',
  },
  {
    id: 'claimed-2',
    title: 'Calm Premium',
    subtitle: 'Annual pass',
    points: 2200,
    category: 'wellness',
    claimedAt: '2026-02-02T11:30:00.000Z',
    redemptionCode: 'CLM-YEAR-4H8P',
  },
  {
    id: 'claimed-3',
    title: 'Museum day pass',
    subtitle: 'Partner museums',
    points: 800,
    category: 'experiences',
    claimedAt: '2025-11-20T09:15:00.000Z',
    redemptionCode: 'MUS-PASS-22LX',
  },
];

export const NGO_CAUSES: NgoCause[] = [
  {
    id: 'ngo-water',
    name: 'ClearWater Alliance',
    tagline: 'Clean water for rural communities',
    description:
      'ClearWater Alliance builds sustainable wells and filtration systems. Every donation funds maintenance training so communities own the solution long term.',
    impactLine: '$25 provides clean water for one family for a month.',
    focusArea: 'Global health',
  },
  {
    id: 'ngo-edu',
    name: 'BrightStart Learning',
    tagline: 'Books and tutors for underserved schools',
    description:
      'BrightStart partners with public schools to supply STEM kits, reading programs, and after-school mentors where funding falls short.',
    impactLine: '$40 stocks a classroom mini-library for a semester.',
    focusArea: 'Education',
  },
  {
    id: 'ngo-climate',
    name: 'Urban Canopy Project',
    tagline: 'Trees and green corridors in cities',
    description:
      'Urban Canopy works with cities to plant native species, reduce heat islands, and train local crews in long-term tree care.',
    impactLine: '$15 plants and maintains one street tree for a year.',
    focusArea: 'Climate',
  },
];

/** User point balance for prototype */
export const USER_POINTS_BALANCE = 1296;
