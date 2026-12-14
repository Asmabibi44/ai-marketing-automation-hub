import Lead from '../models/Lead.js';
import Campaign from '../models/Campaign.js';
import Report from '../models/Report.js';

// GET /api/stats  -> every number here is counted by code, never by AI
export const getStats = async (req, res, next) => {
  try {
    const since = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString();

    const [total, hot, warm, cold, lastWeek, replied, pending, approved, rejected, bySource, latestReport] =
      await Promise.all([
        Lead.countDocuments(),
        Lead.countDocuments({ score: 'hot' }),
        Lead.countDocuments({ score: 'warm' }),
        Lead.countDocuments({ score: 'cold' }),
        Lead.countDocuments({ createdAt: { $gte: since } }),
        Lead.countDocuments({ replied: true }),
        Campaign.countDocuments({ status: 'pending_approval' }),
        Campaign.countDocuments({ status: 'approved' }),
        Campaign.countDocuments({ status: 'rejected' }),
        Lead.aggregate([
          { $group: { _id: '$source', count: { $sum: 1 } } },
          { $sort: { count: -1 } },
        ]),
        Report.findOne().sort({ createdAt: -1 }),
      ]);

    res.json({
      leads: { total, hot, warm, cold, lastWeek, replied },
      campaigns: { pending, approved, rejected },
      bySource: bySource.map((s) => ({ source: s._id || 'unknown', count: s.count })),
      latestReport,
    });
  } catch (err) {
    next(err);
  }
};
