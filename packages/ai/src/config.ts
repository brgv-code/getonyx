import { openai } from "@ai-sdk/openai";

export const model = openai("gpt-4-turbo-preview");

export function getModel(modelName: string = "gpt-4-turbo-preview") {
  return openai(modelName);
}

