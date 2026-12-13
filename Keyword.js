import mongoose from 'mongoose';

const keywordSchema = new mongoose.Schema(
  {
    project: { type: mongoose.Schema.Types.ObjectId, ref: 'Project', required: true },
    keyword: { type: String, required: true, trim: true },
    cluster: { type: String },
    intent: { type: String, enum: ['informational', 'commercial', 'transactional'] },
    currentPosition: { type: Number, default: null },
    bestPosition: { type: Number, default: null },
    lastChecked: { type: Date },
  },
  { timestamps: true }
);

keywordSchema.index({ project: 1, keyword: 1 }, { unique: true });

const Keyword = mongoose.model('Keyword', keywordSchema);
export default Keyword;
