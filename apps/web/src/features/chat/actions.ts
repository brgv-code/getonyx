"use server";

import { z } from "zod";
import { chatService } from "./services/chat-service";
import { createServerClient } from "@saas-template/database";
import { cookies } from "next/headers";

const chatInputSchema = z.object({
  message: z.string().min(1).max(1000),
  sessionId: z.string().optional(),
});

export async function sendMessageAction(input: z.infer<typeof chatInputSchema>) {
  // Parse and validate input
  const parsed = chatInputSchema.parse(input);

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
  // Note: This is a simplified example. In production, you'd:
  // 1. Load existing messages from DB
  // 2. Add the new user message
  // 3. Call the AI service
  // 4. Save the response to DB

  return {
    success: true,
    message: "Message sent",
  };
}

