import asyncHandler from 'express-async-handler';

export const auditPage = asyncHandler(async (req, res) => {
  const { url } = req.body;
  if (!url) {
    res.status(400);
    throw new Error('URL is required');
  }

  // Mock on-page audit. In production, fetch the page and parse meta tags/headings.
  const audit = {
    url,
    titleTag: 'Suggested: Primary Keyword | Brand Name',
    metaDescription: 'Suggested meta description including target keyword (150-160 chars).',
    h1: 'Suggested H1 heading',
    h2Suggestions: ['What is X', 'How X works', 'Benefits of X'],
    issues: ['Missing alt text on 2 images', 'Page load time above 3s'],
  };

  res.json(audit);
});
