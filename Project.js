import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    domain: { type: String, required: true, trim: true },
    targetCountry: { type: String, default: 'US' },
    language: { type: String, default: 'en' },
    device: { type: String, enum: ['desktop', 'mobile'], default: 'desktop' },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const Project = mongoose.model('Project', projectSchema);
export default Project;
