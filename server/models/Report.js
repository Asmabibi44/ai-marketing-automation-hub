import mongoose from 'mongoose';

const reportSchema = new mongoose.Schema(
  {
    weekStart: String,
    stats: mongoose.Schema.Types.Mixed,
    summary: String,
    createdAt: { type: String, default: () => new Date().toISOString() },
  },
  { collection: 'reports', versionKey: false }
);

export default mongoose.model('Report', reportSchema);
