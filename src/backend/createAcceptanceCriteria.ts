import AnthropicBedrock from "@anthropic-ai/bedrock-sdk";
import Anthropic from "@anthropic-ai/sdk";
import { MessageParam } from "@anthropic-ai/sdk/resources/messages";
import { CLAUDE_CONFIG } from "./anthropicClient";

export async function createAcceptanceCriteria(
  messages: MessageParam[],
  anthropicClient: Anthropic | AnthropicBedrock,
) {
  const response = await anthropicClient.messages.create({
    ...CLAUDE_CONFIG,
    messages,
  });

  if (!response) {
    throw new Error(`Error creating message: ${response.id}`);
  }

  return response;
}
