import { streamText } from "ai";
import { model, systemPrompts, webSearchTool } from "@saas-template/ai";
import type { Message } from "../types";

export interface ChatServiceOptions {
  messages: Message[];
  userId: string;
}

export async function chatService({ messages, userId }: ChatServiceOptions) {
  // Convert messages to AI SDK format
  const aiMessages = messages.map((msg) => ({
    role: msg.role as "user" | "assistant" | "system",
    content: msg.content,
  }));

  // Stream the AI response
  const result = await streamText({
    model,
    system: systemPrompts.assistant,
    messages: aiMessages,
    tools: {
      webSearch: webSearchTool,
    },
  });

  return result;
}

