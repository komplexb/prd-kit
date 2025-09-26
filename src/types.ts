import { Message } from "@anthropic-ai/sdk/resources";

export interface IClaudeResponse {
  contentId: string;
  selectedText: string;
  mock?: boolean;
}

export interface IFormattedClaudeResponse {
  title: string;
  userStory: string;
  acceptanceCriteria?: string;
  testCases?: string[];
}

export interface IModalProps {
  handleClose: (payload?: boolean) => void;
  isOpen: boolean;
}

export type TCreateTestCasesReturn = Promise<Message | { error: boolean }>;
