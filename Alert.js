import mongoose from 'mongoose';

const alertSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    keyword: { type: String },
    project: { type: mongoose.Schema.Types.ObjectId, ref: 'Project' },
    change: { type: Number },
    message: { type: String },
    read: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const Alert = mongoose.model('Alert', alertSchema);
export default Alert;
