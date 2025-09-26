import type { MessageParam } from "@anthropic-ai/sdk/resources/messages";

import { requestUserStory } from "./getGherkinUserStory";
import { IClaudeResponse, IFormattedClaudeResponse } from "../types";
import { fetchConfluencePage } from "./fetchPage";
import { createAcceptanceCriteria } from "./createAcceptanceCriteria";
import { mockUserStory, mockUserStoryAC } from "../mocks/claudeResponse";
import { anthropicClient } from "./anthropicClient";
import { answerInJson } from "../modules/constants";

/**
 * Prefill the Assistant turn with your desired format.
 * This trick bypasses Claude’s friendly preamble and enforces your structure.
 * - https://docs.anthropic.com/en/docs/test-and-evaluate/strengthen-guardrails/increase-consistency#specify-the-desired-output-format
 * - https://docs.anthropic.com/en/docs/test-and-evaluate/strengthen-guardrails/increase-consistency#prefill-claudes-response
 */

const getUserStoryPrompt = (selectedText: string) => `
  <example>${JSON.stringify(mockUserStory)}</example>
  <prompt>
    - Using Gherkin format, Generate user stories for the feature within
    <feature>${selectedText}</feature> based on the product requirements
    document within <prd></prd>.
    - Gherkin Uses Given, When, Then story structure.
    - Generate a title for the user story
    - Respond with syntactically correct JSON { title, userStory } as seen in <example>
    - Check the response for errors and correct them if necessary.
  </prompt>
`;

let cachedPageObj: string | null = null;

export const generateUserStory = async ({
  contentId,
  selectedText,
  mock,
}: IClaudeResponse): Promise<
  Pick<IFormattedClaudeResponse, "title" | "userStory"> | { error: boolean }
> => {
  if (mock) {
    return {
      title: mockUserStoryAC.title,
      userStory: mockUserStoryAC.userStory,
    };
  }

  try {
    if (!cachedPageObj) {
      cachedPageObj = await fetchConfluencePage(contentId);
    }

    const userStoryPrompt = getUserStoryPrompt(selectedText);
    const askForUserStory: MessageParam[] = [
      {
        role: "user",
        content: [{ text: userStoryPrompt, type: "text" }, answerInJson],
      },
    ];

    const response = await requestUserStory(
      askForUserStory,
      cachedPageObj,
      anthropicClient,
    );

    return JSON.parse(response.content[0].text);
  } catch (error) {
    console.error(JSON.stringify(error));
    return {
      error: true,
    };
  }
};

export const generateAcceptanceCriteria = async (
  userStory: string,
): Promise<string | { error: boolean }> => {
  try {
    const acPrompt = `
      <prompt>
        Based on ${userStory} provide:
        - Acceptance Criteria as a numbered list, delimited by new lines.
        - Respond with syntactically correct JSON { acceptanceCriteria }
        - Check the response for errors and correct them if necessary.
      </prompt>
    `;

    const askForAcceptanceCriteria: MessageParam[] = [
      {
        role: "user",
        content: [{ text: acPrompt, type: "text" }, answerInJson],
      },
    ];

    const getAcceptanceCriteria = await createAcceptanceCriteria(
      askForAcceptanceCriteria,
      anthropicClient,
    );

    const parsed = JSON.parse(getAcceptanceCriteria.content[0].text);

    // TODO: hopefully a temp solution until we can guarantee a specific format,
    // this is possible with json_former python library
    return Array.isArray(parsed.acceptanceCriteria)
      ? parsed.acceptanceCriteria.join("\n")
      : parsed.acceptanceCriteria.split(".,").join(".\n");
  } catch (error) {
    console.error(JSON.stringify(error));
    return {
      error: true,
    };
  }
};

// Clear the page cache when needed (e.g., when the app is closed or reset)
export const clearPageCache = () => {
  cachedPageObj = null;
};
