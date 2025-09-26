import { MessageParam } from "@anthropic-ai/sdk/resources/messages";
import { mockTestCasesMessage } from "../mocks/testCases";
import { anthropicClient, CLAUDE_CONFIG } from "./anthropicClient";
import { TCreateTestCasesReturn } from "../types";

interface ICreateTestCases {
  messages: MessageParam[];
  mock?: boolean;
}

export async function createTestCases({
  messages,
  mock = false,
}: ICreateTestCases): TCreateTestCasesReturn {
  try {
    if (mock) {
      return mockTestCasesMessage;
    }

    const response = await anthropicClient.messages.create({
      ...CLAUDE_CONFIG,
      messages,
    });

    if (!response) {
      throw new Error(`Error creating message: ${response.id}`);
    }

    return response;
  } catch (error) {
    return {
      error: true,
    };
  }
}
