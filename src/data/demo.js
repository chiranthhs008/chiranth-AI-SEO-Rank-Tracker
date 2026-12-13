export const demoProjects = [
  { _id: 'p1', domain: 'example.com', targetCountry: 'US', language: 'en', device: 'desktop' },
  { _id: 'p2', domain: 'shopify-store.com', targetCountry: 'IN', language: 'en', device: 'mobile' },
];

export const demoKeywords = [
  { _id: 'k1', project: 'p1', keyword: 'best running shoes', currentPosition: 3, bestPosition: 2, cluster: 'Commercial', intent: 'commercial', lastChecked: new Date().toISOString() },
  { _id: 'k2', project: 'p1', keyword: 'how to choose running shoes', currentPosition: 7, bestPosition: 5, cluster: 'Guides', intent: 'informational', lastChecked: new Date().toISOString() },
  { _id: 'k3', project: 'p1', keyword: 'running shoes sale', currentPosition: 12, bestPosition: 9, cluster: 'Transactional', intent: 'transactional', lastChecked: new Date().toISOString() },
  { _id: 'k4', project: 'p1', keyword: 'marathon training plan', currentPosition: null, bestPosition: null, cluster: 'Guides', intent: 'informational', lastChecked: null },
  { _id: 'k5', project: 'p1', keyword: 'lightweight running shoes review', currentPosition: 18, bestPosition: 14, cluster: 'Reviews', intent: 'commercial', lastChecked: new Date().toISOString() },
];

export const demoHistory = [
  { date: 'Jun 14', position: 14 },
  { date: 'Jun 18', position: 11 },
  { date: 'Jun 22', position: 12 },
  { date: 'Jun 26', position: 8 },
  { date: 'Jun 30', position: 6 },
  { date: 'Jul 4', position: 5 },
  { date: 'Jul 8', position: 3 },
];

export const demoCompetitors = [
  { _id: 'c1', project: 'p1', domain: 'nike.com', avgPosition: 2 },
  { _id: 'c2', project: 'p1', domain: 'adidas.com', avgPosition: 4 },
  { _id: 'c3', project: 'p1', domain: 'asics.com', avgPosition: 6 },
];
