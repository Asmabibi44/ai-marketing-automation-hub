import axios from 'axios';
import Lead from '../models/Lead.js';

// POST /api/leads  -> forwards a new lead to n8n (AI Scorer workflow)
export const createLead = async (req, res, next) => {
  try {
    const { name, email, phone, message, source } = req.body;
    if (!name || !message || (!email && !phone)) {
      res.status(400);
      throw new Error('name, message and either email or phone are required');
    }
    try {
      await axios.post(
        process.env.N8N_LEAD_WEBHOOK,
        { name, email, phone, message, source: source || 'website' },
        { timeout: 10000 }
      );
    } catch (e) {
      res.status(502);
      throw new Error('Could not reach n8n. Is the lead workflow active?');
    }
    res.status(202).json({ message: 'Lead received. AI is scoring it now.' });
  } catch (err) {
    next(err);
  }
};

// GET /api/leads?score=hot
export const getLeads = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.score) filter.score = req.query.score;
    const leads = await Lead.find(filter).sort({ createdAt: -1 }).limit(200);
    res.json(leads);
  } catch (err) {
    next(err);
  }
};

// PATCH /api/leads/:leadId/replied  -> stops the follow-up chain in n8n
export const markReplied = async (req, res, next) => {
  try {
    const lead = await Lead.findOneAndUpdate(
      { leadId: req.params.leadId },
      { replied: true, status: 'engaged' },
      { new: true }
    );
    if (!lead) {
      res.status(404);
      throw new Error('Lead not found');
    }
    res.json(lead);
  } catch (err) {
    next(err);
  }
};
