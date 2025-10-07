import { StartScreenPrompt } from "@openai/chatkit";

export const EMAIL_MARKETING_WORKFLOW_ID = process.env.NEXT_PUBLIC_EMAIL_MARKETING_WORKFLOW_ID || process.env.NEXT_PUBLIC_CHATKIT_WORKFLOW_ID || "";

export const EMAIL_MARKETING_STARTER_PROMPTS: StartScreenPrompt[] = [];

export const EMAIL_MARKETING_PLACEHOLDER = "Describe your campaign goal and target audience...";

export const EMAIL_MARKETING_GREETING = "Welcome to Email Marketing Scripts";

