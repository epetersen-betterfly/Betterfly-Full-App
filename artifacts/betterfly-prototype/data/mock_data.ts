export const companyInfo = {
  name: 'Acme Corp',
  logo: 'briefcase',
};

export const userProfile = {
  firstName: 'Sarah',
  lastName: 'Johnson',
  email: 'sarah.johnson@acmecorp.com',
  company: 'Acme Corp',
};

export type HealthQuestion = {
  id: string;
  question: string;
  options: string[];
  multiSelect?: boolean;
  icons?: string[];
};

export const healthQuestions: HealthQuestion[] = [
  {
    id: '1',
    question: 'Have you had a general medical checkup in the last 12 months?',
    options: ['Yes', 'No', 'Not sure'],
  },
  {
    id: '2',
    question: 'How would you describe your physical activity level?',
    options: ['Very active', 'Moderately active', 'Not very active'],
  },
  {
    id: '3',
    question: 'How would you rate your sleep quality?',
    options: ['Excellent', 'Very good', 'Good', 'Fair', 'Poor'],
  },
  {
    id: '4',
    question: 'Do you smoke?',
    options: ['Yes', 'Occasionally', 'I used to', 'Never'],
  },
  {
    id: '5',
    question: 'What types of rewards interest you?',
    options: ['Gift cards', 'Wellness products', 'Experiences', 'Giving back', 'Surprise me'],
    multiSelect: true,
  },
  {
    id: '6',
    question: 'What matters most to you right now?',
    options: ['Move more', 'Feel better', 'Sleep better', 'Less stress', 'More energy'],
    multiSelect: true,
  },
  {
    id: '7',
    question: 'What wearable device do you have?',
    options: ['Apple Watch', 'Oura', 'Garmin', 'None'],
    icons: ['watch', 'circle', 'activity', 'x'],
  },
];

export const knockoutQuestions = [
  {
    id: 'k1',
    question: 'Have you been hospitalized in the last 12 months?',
    disqualifyingAnswer: 'Yes',
  },
  {
    id: 'k2',
    question: 'Have you been diagnosed with a chronic condition requiring ongoing treatment?',
    disqualifyingAnswer: 'Yes',
  },
  {
    id: 'k3',
    question: 'Are you currently pregnant or expecting?',
    disqualifyingAnswer: 'Yes',
  },
];

export const employerBenefits = [
  {
    id: 'eb1',
    name: 'Medical Insurance',
    provider: 'Blue Cross Blue Shield',
    description: 'Comprehensive medical coverage for you and your family',
    icon: 'heart',
    status: 'active',
    coverageLevel: 'Employee + Family',
  },
  {
    id: 'eb2',
    name: 'Dental Plan',
    provider: 'Delta Dental',
    description: 'Preventive and basic dental care coverage',
    icon: 'smile',
    status: 'active',
    coverageLevel: 'Employee Only',
  },
  {
    id: 'eb3',
    name: 'Vision Coverage',
    provider: 'VSP',
    description: 'Annual eye exams and eyewear benefits',
    icon: 'eye',
    status: 'active',
    coverageLevel: 'Employee Only',
  },
];

export const voluntaryBenefits = [
  {
    id: 'vb1',
    name: 'Life Insurance',
    provider: 'Colonial Life',
    description: 'Additional life insurance coverage up to 5x your salary',
    icon: 'shield',
    monthlyPremium: '$24.50',
    coverageAmount: '$250,000',
    status: 'available',
  },
  {
    id: 'vb2',
    name: 'Accident Insurance',
    provider: 'Colonial Life',
    description: 'Cash benefits for covered accidents and injuries',
    icon: 'alert-triangle',
    monthlyPremium: '$18.75',
    coverageAmount: '$50,000',
    status: 'available',
  },
  {
    id: 'vb3',
    name: 'Critical Illness',
    provider: 'Colonial Life',
    description: 'Lump-sum payment upon diagnosis of a covered condition',
    icon: 'activity',
    monthlyPremium: '$32.00',
    coverageAmount: '$30,000',
    status: 'available',
  },
  {
    id: 'vb4',
    name: 'Short-Term Disability',
    provider: 'Colonial Life',
    description: 'Income protection if you can\'t work due to illness or injury',
    icon: 'umbrella',
    monthlyPremium: '$42.00',
    coverageAmount: '60% of salary',
    status: 'available',
  },
];

export const marketplaceProducts = [
  {
    id: 'mp1',
    name: 'Pet Insurance',
    provider: 'Nationwide',
    description: 'Comprehensive coverage for your furry friends',
    icon: 'heart',
    startingPrice: '$29/mo',
    category: 'Insurance',
  },
  {
    id: 'mp2',
    name: 'Identity Theft Protection',
    provider: 'LifeLock',
    description: 'Monitor and protect your personal information',
    icon: 'lock',
    startingPrice: '$14.99/mo',
    category: 'Protection',
  },
  {
    id: 'mp3',
    name: 'Legal Services',
    provider: 'LegalShield',
    description: 'Affordable legal advice and document preparation',
    icon: 'file-text',
    startingPrice: '$24.95/mo',
    category: 'Services',
  },
];

export const coverageLevels = [
  { id: 'ee', label: 'Employee Only', premium: '$24.50/mo' },
  { id: 'es', label: 'Employee + Spouse', premium: '$48.00/mo' },
  { id: 'ec', label: 'Employee + Children', premium: '$52.00/mo' },
  { id: 'ef', label: 'Employee + Family', premium: '$72.00/mo' },
];

export const missions = [
  {
    id: 'm1',
    title: 'Complete Blood Test',
    description: 'Schedule and complete a routine blood panel to earn BetterFlies',
    reward: '500 BetterFlies',
    icon: 'droplet',
    status: 'available',
    category: 'Health',
  },
  {
    id: 'm2',
    title: '10,000 Steps Challenge',
    description: 'Walk 10,000 steps daily for 7 consecutive days',
    reward: '350 BetterFlies',
    icon: 'trending-up',
    status: 'in_progress',
    progress: 4,
    total: 7,
    category: 'Fitness',
  },
  {
    id: 'm3',
    title: 'Meditation Streak',
    description: 'Complete 5 meditation sessions this week',
    reward: '200 BetterFlies',
    icon: 'sun',
    status: 'available',
    category: 'Wellness',
  },
];
