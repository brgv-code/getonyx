import { streamText } from "ai";
import { model, systemPrompts, webSearchTool } from "@saas-template/ai";
import { createServerClient } from "@saas-template/database";
import { cookies } from "next/headers";

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    // Auth check
    const cookieStore = await cookies();
    const supabase = createServerClient(cookieStore);
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return new Response("Unauthorized", { status: 401 });
    }

    // Stream AI response
    const result = await streamText({
      model,
      system: systemPrompts.assistant,
      messages,
      tools: {
        webSearch: webSearchTool,
      },
    });

    return result.toDataStreamResponse();
  } catch (error) {
    console.error("Chat API error:", error);
    return new Response("Internal Server Error", { status: 500 });
  }
}

