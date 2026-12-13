import asyncHandler from 'express-async-handler';
import Stripe from 'stripe';
import User from '../models/User.js';
import Subscription from '../models/Subscription.js';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export const createCheckout = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  const customerId = user.stripeCustomerId;

  let customer;
  if (!customerId) {
    customer = await stripe.customers.create({ email: user.email });
    user.stripeCustomerId = customer.id;
    await user.save();
  } else {
    customer = { id: customerId };
  }

  const session = await stripe.checkout.sessions.create({
    customer: customer.id,
    line_items: [
      {
        price: process.env.STRIPE_PRO_PRICE_ID,
        quantity: 1,
      },
    ],
    mode: 'subscription',
    success_url: `${process.env.CLIENT_URL}/dashboard?success=true`,
    cancel_url: `${process.env.CLIENT_URL}/pricing?canceled=true`,
  });

  res.json({ url: session.url });
});

export const portal = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  const session = await stripe.billingPortal.sessions.create({
    customer: user.stripeCustomerId,
    return_url: `${process.env.CLIENT_URL}/dashboard`,
  });
  res.json({ url: session.url });
});

export const webhook = asyncHandler(async (req, res) => {
  const sig = req.headers['stripe-signature'];
  let event;

  try {
    event = stripe.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    res.status(400).send(`Webhook Error: ${err.message}`);
    return;
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object;
    await User.findOneAndUpdate(
      { stripeCustomerId: session.customer },
      { plan: 'pro', subscriptionStatus: 'active' }
    );
    await Subscription.findOneAndUpdate(
      { user: await User.findOne({ stripeCustomerId: session.customer }).then((u) => u._id) },
      { plan: 'pro', status: 'active', keywordLimit: 1000, checkLimit: 100 },
      { upsert: true }
    );
  }

  res.json({ received: true });
});
