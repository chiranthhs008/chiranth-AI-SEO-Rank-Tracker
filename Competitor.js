import mongoose from 'mongoose';

const competitorSchema = new mongoose.Schema(
  {
    project: { type: mongoose.Schema.Types.ObjectId, ref: 'Project', required: true },
    domain: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

competitorSchema.index({ project: 1, domain: 1 }, { unique: true });

const Competitor = mongoose.model('Competitor', competitorSchema);
export default Competitor;
