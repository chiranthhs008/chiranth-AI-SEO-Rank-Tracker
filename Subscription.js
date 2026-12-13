import mongoose from 'mongoose';

const subscriptionSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    plan: { type: String, enum: ['free', 'pro'], default: 'free' },
    stripeCustomerId: { type: String },
    stripeSubscriptionId: { type: String },
    status: { type: String, default: 'inactive' },
    keywordLimit: { type: Number, default: 50 },
    checkLimit: { type: Number, default: 5 },
    dailyChecksUsed: { type: Number, default: 0 },
    lastCheckDate: { type: Date },
  },
  { timestamps: true }
);

const Subscription = mongoose.model('Subscription', subscriptionSchema);
export default Subscription;