import { apiRequest } from "./api";
import type { PlantAnalysis, ChatMessage } from "../types/chat";

type ChatHistory = {
  role: "user" | "assistant";
  content: string;
};

type ChatResponse = {
  response: string;
};

export async function sendMessage(
  question: string,
  plant: PlantAnalysis,
  history: ChatMessage[],
): Promise<string> {
  const messages: ChatHistory[] = history
    .filter(
      (
        message,
      ): message is Extract<ChatMessage, { type: "user" | "assistant" }> =>
        message.type !== "initial",
    )
    .map((message) => ({
      role: message.type,
      content: message.content,
    }));

  const data = await apiRequest<ChatResponse>("/api/chat", {
    method: "POST",
    body: JSON.stringify({
      question,
      plant,
      history: messages,
    }),
  });

  return data.response;
}
