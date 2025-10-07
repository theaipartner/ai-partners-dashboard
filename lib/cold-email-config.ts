import { StartScreenPrompt } from "@openai/chatkit";

export const COLD_EMAIL_WORKFLOW_ID = process.env.NEXT_PUBLIC_COLD_EMAIL_WORKFLOW_ID || process.env.NEXT_PUBLIC_CHATKIT_WORKFLOW_ID || "";

export const COLD_EMAIL_STARTER_PROMPTS: StartScreenPrompt[] = [];

export const COLD_EMAIL_PLACEHOLDER = "Paste your cold email or describe what you want to send...";

export const COLD_EMAIL_GREETING = "Welcome to Cold Email Reviewer";

