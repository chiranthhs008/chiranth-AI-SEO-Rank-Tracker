export const PLANS = {
  free: {
    name: 'Free',
    keywordLimit: 50,
    checkLimit: 5,
    competitorLimit: 2,
    features: ['5 analyses per day', 'Full SEO report', 'Keyword analysis'],
    price: '$0 / month',
  },
  pro: {
    name: 'Pro',
    keywordLimit: 1000,
    checkLimit: 1000,
    competitorLimit: 20,
    features: [
      'Unlimited analyses',
      'Priority processing',
      'Competitor analysis',
      'Historical tracking',
      'API access',
      'Email reports',
    ],
    price: '$19 / month',
  },
};

export const PLAN_CONFIGS = {
  free: { keywordLimit: 50, checkLimit: 5 },
  pro: { keywordLimit: 1000, checkLimit: 1000 },
};

export function getPlanConfig(plan = 'free') {
  return PLAN_CONFIGS[plan] || PLAN_CONFIGS.free;
}
