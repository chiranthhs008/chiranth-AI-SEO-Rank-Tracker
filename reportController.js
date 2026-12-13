import asyncHandler from 'express-async-handler';

export const exportReport = asyncHandler(async (req, res) => {
  const { format = 'csv' } = req.query;

  if (format === 'pdf') {
    res.setHeader('Content-Type', 'application/pdf');
    res.send('%PDF-1.4 mock pdf content');
    return;
  }

  res.setHeader('Content-Type', 'text/csv');
  res.setHeader('Content-Disposition', 'attachment; filename=rank-report.csv');
  res.send('Keyword,Position,Change\nmock-keyword,5,+2\n');
});
