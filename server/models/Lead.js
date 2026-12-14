import mongoose from 'mongoose';

const leadSchema = new mongoose.Schema(
  {
    leadId: { type: String, required: true, unique: true, index: true },
    name: String,
    email: String,
    phone: String,
    message: String,
    source: { type: String, default: 'website' },
    score: { type: String, enum: ['hot', 'warm', 'cold'], default: 'warm' },
    reason: String,
    replied: { type: Boolean, default: false },
    followupStep: { type: Number, default: 0 },
    status: { type: String, default: 'new' },
    createdAt: { type: String, default: () => new Date().toISOString() },
  },
  { collection: 'leads', versionKey: false }
);

export default mongoose.model('Lead', leadSchema);
