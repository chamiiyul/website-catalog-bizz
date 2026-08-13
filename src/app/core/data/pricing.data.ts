export interface PricingPlan {
  name: string;
  price: number;
  period: string;
  description: string;
  features: string[];
  highlighted: boolean;
  cta: string;
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    name: 'Starter',
    price: 249,
    period: 'one-time',
    description: 'For a simple, single-page landing site.',
    features: [
      'One landing page template',
      'Content customization (text & images)',
      'Mobile-responsive layout',
      'Basic SEO setup',
      '1 round of revisions',
    ],
    highlighted: false,
    cta: 'Choose Starter',
  },
  {
    name: 'Business',
    price: 449,
    period: 'one-time',
    description: 'For businesses that need multiple sections and pages.',
    features: [
      'Everything in Starter',
      'Up to 4 pages/sections',
      'Custom color & brand styling',
      'Contact form integration',
      '3 rounds of revisions',
      'Priority support',
    ],
    highlighted: true,
    cta: 'Choose Business',
  },
  {
    name: 'Premium',
    price: 799,
    period: 'one-time',
    description: 'For custom features and deeper customization.',
    features: [
      'Everything in Business',
      'Unlimited sections',
      'Advanced customization',
      'Performance & SEO optimization',
      'Unlimited revisions',
      'Dedicated support',
    ],
    highlighted: false,
    cta: 'Choose Premium',
  },
];
