import Stripe from "stripe";
import { createClient } from "@saas-template/database";

export const stripeWebhookService = {
  async handleEvent(event: Stripe.Event) {
    switch (event.type) {
      case "customer.subscription.created":
      case "customer.subscription.updated":
        await this.handleSubscriptionUpdate(event.data.object as Stripe.Subscription);
        break;
      case "customer.subscription.deleted":
        await this.handleSubscriptionDeleted(event.data.object as Stripe.Subscription);
        break;
      case "checkout.session.completed":
        await this.handleCheckoutCompleted(event.data.object as Stripe.Checkout.Session);
        break;
      default:
        console.log(`Unhandled event type: ${event.type}`);
    }
  },

  async handleSubscriptionUpdate(subscription: Stripe.Subscription) {
    const supabase = createClient();

    // Update subscription in database
    // This is a placeholder - implement based on your schema
    const { error } = await supabase
      .from("subscriptions")
      .upsert({
        stripe_subscription_id: subscription.id,
        stripe_customer_id: subscription.customer as string,
        status: subscription.status,
        current_period_end: new Date(subscription.current_period_end * 1000).toISOString(),
        updated_at: new Date().toISOString(),
      });

    if (error) {
      throw new Error(`Failed to update subscription: ${error.message}`);
    }
  },

  async handleSubscriptionDeleted(subscription: Stripe.Subscription) {
    const supabase = createClient();

    const { error } = await supabase
      .from("subscriptions")
      .update({
        status: "canceled",
        updated_at: new Date().toISOString(),
      })
      .eq("stripe_subscription_id", subscription.id);

    if (error) {
      throw new Error(`Failed to cancel subscription: ${error.message}`);
    }
  },

  async handleCheckoutCompleted(session: Stripe.Checkout.Session) {
    const supabase = createClient();

    // Create subscription record after successful checkout
    // This is a placeholder - implement based on your schema
    if (session.subscription && session.customer) {
      const { error } = await supabase.from("subscriptions").insert({
        stripe_subscription_id: session.subscription as string,
        stripe_customer_id: session.customer as string,
        user_id: session.metadata?.userId,
        status: "active",
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      });

      if (error) {
        throw new Error(`Failed to create subscription: ${error.message}`);
      }
    }
  },
};

