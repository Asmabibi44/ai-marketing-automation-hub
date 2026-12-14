import Report from '../models/Report.js';

// GET /api/reports
export const getReports = async (req, res, next) => {
  try {
    const reports = await Report.find().sort({ createdAt: -1 }).limit(20);
    res.json(reports);
  } catch (err) {
    next(err);
  }
};
