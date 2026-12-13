import mongoose from 'mongoose';

const rankRecordSchema = new mongoose.Schema(
  {
    keyword: { type: mongoose.Schema.Types.ObjectId, ref: 'Keyword', required: true },
    project: { type: mongoose.Schema.Types.ObjectId, ref: 'Project', required: true },
    position: { type: Number, default: null },
    checkedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

rankRecordSchema.index({ keyword: 1, checkedAt: -1 });

const RankRecord = mongoose.model('RankRecord', rankRecordSchema);
export default RankRecord;
