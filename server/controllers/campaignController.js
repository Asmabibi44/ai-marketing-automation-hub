import axios from 'axios';
import Campaign from '../models/Campaign.js';

// POST /api/campaigns/brief  -> sends the brief to n8n (AI Writer workflow)
export const createBrief = async (req, res, next) => {
  try {
    const { product, offer, audience, tone } = req.body;
    if (!product || !offer || !audience || !tone) {
      res.status(400);
      throw new Error('product, offer, audience and tone are all required');
    }
    try {
      await axios.post(process.env.N8N_CONTENT_WEBHOOK, { product, offer, audience, tone }, { timeout: 10000 });
    } catch (e) {
      res.status(502);
      throw new Error('Could not reach n8n. Is the workflow active and N8N_CONTENT_WEBHOOK correct?');
    }
    res.status(202).json({ message: 'Brief sent. AI is writing the draft; it will appear in Drafts shortly.' });
  } catch (err) {
    next(err);
  }
};

// GET /api/campaigns?status=pending_approval
export const getCampaigns = async (req, res, next) => {
  try {
    const filter = req.query.status ? { status: req.query.status } : {};
    const campaigns = await Campaign.find(filter).sort({ createdAt: -1 }).limit(100);
    res.json(campaigns);
  } catch (err) {
    next(err);
  }
};

// PATCH /api/campaigns/:campaignId/status   body: { status: 'approved' | 'rejected' }
export const updateCampaignStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    if (!['approved', 'rejected'].includes(status)) {
      res.status(400);
      throw new Error("status must be 'approved' or 'rejected'");
    }
    const campaign = await Campaign.findOneAndUpdate(
      { campaignId: req.params.campaignId },
      { status },
      { new: true }
    );
    if (!campaign) {
      res.status(404);
      throw new Error('Campaign not found');
    }
    res.json(campaign);
  } catch (err) {
    next(err);
  }
};
