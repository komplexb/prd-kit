import "@anthropic-ai/sdk/shims/node";
import Anthropic from "@anthropic-ai/sdk";
import AnthropicBedrock from "@anthropic-ai/bedrock-sdk";

if (!process.env.ANTHROPIC_API_KEY) {
  throw new Error("ANTHROPIC_API_KEY environment variable not set.");
}

if (!process.env.AWS_ACCESS_KEY || !process.env.AWS_SECRET_KEY) {
  throw new Error("AWS Keys not set.");
}

const awsRegion = "ap-southeast-2";

const anthropicBedrock = new AnthropicBedrock({
  // Authenticate by either providing the keys below or use the default AWS credential providers, such as
  // using ~/.aws/credentials or the "AWS_SECRET_ACCESS_KEY" and "AWS_ACCESS_KEY_ID" environment variables.
  awsAccessKey: process.env.AWS_ACCESS_KEY,
  awsSecretKey: process.env.AWS_SECRET_KEY,

  // Temporary credentials can be used with awsSessionToken.
  // Read more at https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_temp.html.
  // awsSessionToken: '<session_token>',

  // awsRegion changes the aws region to which the request is made. By default, we read AWS_REGION,
  // and if that's not present, we default to us-east-1. Note that we do not read ~/.aws/config for the region.
  awsRegion,
  maxRetries: 5,
});

const anthropicNative = new Anthropic();

/**
 * list all providers:
 * aws bedrock list-foundation-models --region=ap-southeast-2 --by-provider anthropic --query "modelSummaries[*].modelId"
 */
export const MODELS = {
  CLAUDE_BEDROCK_HAIKU: {
    identifier: "anthropic.claude-3-haiku-20240307-v1:0",
    client: anthropicBedrock,
  },
  CLAUDE_HAIKU: {
    identifier: "claude-3-haiku-20240307",
    client: anthropicNative,
  },
};
// update activeModel to change the model used across the app
export const activeModel = MODELS.CLAUDE_HAIKU;
export const anthropicClient = activeModel.client;

export const CLAUDE_CONFIG = {
  model: activeModel.identifier,
  max_tokens: 4096,
  temperature: 0.5,
};

console.log({ model: CLAUDE_CONFIG.model, awsRegion });
