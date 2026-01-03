"use server";

import { z } from "zod";
import { createCheckoutSession } from "./services/checkout-service";
import { createServerClient } from "@saas-template/database";
import { cookies } from "next/headers";

const checkoutInputSchema = z.object({
  planId: z.string().min(1),
});

export async function createCheckoutAction(
  input: z.infer<typeof checkoutInputSchema>
) {
  // Parse and validate input
  const parsed = checkoutInputSchema.parse(input);

  // Auth check
  const cookieStore = await cookies();
  const supabase = createServerClient(cookieStore);
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("Unauthorized");
  }

  // Call service layer
  const session = await createCheckoutSession({
    userId: user.id,
    planId: parsed.planId,
  });

  return {
    success: true,
    url: session.url,
  };
}

