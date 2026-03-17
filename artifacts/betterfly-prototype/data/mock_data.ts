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

export const healthQuestions = [
  {
    id: '1',
    question: 'How would you rate your overall health?',
    options: ['Excellent', 'Very Good', 'Good', 'Fair', 'Poor'],
  },
  {
    id: '2',
    question: 'Do you exercise regularly (3+ times per week)?',
    options: ['Yes', 'Sometimes', 'No'],
  },
  {
    id: '3',
    question: 'How many hours of sleep do you get on average?',
    options: ['Less than 5', '5-6 hours', '7-8 hours', 'More than 8'],
  },
  {
    id: '4',
    question: 'Do you smoke or use tobacco products?',
    options: ['No, never', 'Formerly', 'Yes, occasionally', 'Yes, daily'],
  },
  {
    id: '5',
    question: 'How would you describe your stress levels?',
    options: ['Very Low', 'Low', 'Moderate', 'High', 'Very High'],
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
