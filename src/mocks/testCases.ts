import { Message } from "@anthropic-ai/sdk/resources/messages";

const mockTestCases = {
  testCases: [
    {
      testId: "TC001",
      description:
        "Verify that the tool can establish a secure connection with the financial data providers' APIs",
      expected: "Successful connection establishment",
    },
    {
      testId: "TC002",
      description:
        "Verify that the tool can handle high-volume data streams without any data loss or latency issues",
      expected: "No data loss, acceptable latency",
    },
    {
      testId: "TC003",
      description:
        "Verify that the tool can parse and process the incoming data in real-time",
      expected: "Successful parsing and processing",
    },
    {
      testId: "TC004",
      description:
        "Verify that the tool provides a user-friendly interface to display real-time data from various markets",
      expected: "Intuitive and responsive UI",
    },
    {
      testId: "TC005",
      description:
        "Verify that the tool can filter and sort the data based on user preferences",
      expected: "Accurate filtering and sorting",
    },
  ],
};

export const mockTestCasesMessage: Message = {
  id: "mock-test-cases",
  role: "assistant",
  stop_reason: "max_tokens",
  stop_sequence: "Based on",
  model: "anthropic.claude-3-haiku-20240307-v1:0",
  type: "message",
  content: [{ type: "text", text: JSON.stringify(mockTestCases) }],
  usage: {
    input_tokens: 10,
    output_tokens: 25,
  },
};
