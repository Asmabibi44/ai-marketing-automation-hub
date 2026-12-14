import mongoose from 'mongoose';

const campaignSchema = new mongoose.Schema(
  {
    campaignId: { type: String, required: true, unique: true, index: true },
    product: String,
    offer: String,
    audience: String,
    tone: String,
    content: {
      facebook_post: String,
      instagram_caption: String,
      hashtags: [String],
      ad_headlines: [String],
      ad_descriptions: [String],
    },
    flagged: [String],
    status: {
      type: String,
      enum: ['pending_approval', 'approved', 'rejected'],
      default: 'pending_approval',
    },
    // n8n stores ISO strings, so we keep the same type here
    createdAt: { type: String, default: () => new Date().toISOString() },
  },
  { collection: 'campaigns', versionKey: false }
);

export default mongoose.model('Campaign', campaignSchema);
