import Resolver from "@forge/resolver";
import { generateUserStory, generateAcceptanceCriteria } from "./backend/api";
import { createTestCases } from "./backend/createTestCases";

const resolver = new Resolver();

resolver.define("generateUserStory", async (req) => {
  return generateUserStory({
    contentId: req.payload.contentId,
    selectedText: req.payload.selectedText,
  });
});

resolver.define("generateAcceptanceCriteria", async (req) => {
  return generateAcceptanceCriteria(req.payload.userStory);
});

resolver.define("getTestCases", async (req) => {
  return createTestCases({
    messages: req.payload.askForTestCases,
  });
});

export const handler = resolver.getDefinitions();
