import Stripe from "stripe";
import { env } from "@/env.mjs";

const stripe = new Stripe(env.STRIPE_SECRET_KEY, {
  apiVersion: "2024-11-20.acacia",
});

export interface CreateCheckoutSessionOptions {
  userId: string;
  planId: string;
}

export async function createCheckoutSession({
  userId,
  planId,
}: CreateCheckoutSessionOptions) {
  // Get or create Stripe customer
  // This is a simplified example - in production, you'd check the DB first
  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    payment_method_types: ["card"],
    line_items: [
      {
        price: planId, // This should be a Stripe Price ID
        quantity: 1,
      },
    ],
    success_url: `${process.env.NEXT_PUBLIC_APP_URL}/billing/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/billing/cancel`,
    metadata: {
      userId,
    },
  });

  return session;
}

