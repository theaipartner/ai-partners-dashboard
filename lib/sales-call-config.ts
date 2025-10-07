import { StartScreenPrompt } from "@openai/chatkit";

export const SALES_CALL_WORKFLOW_ID = process.env.NEXT_PUBLIC_SALES_CALL_WORKFLOW_ID || process.env.NEXT_PUBLIC_CHATKIT_WORKFLOW_ID || "";

export const SALES_CALL_STARTER_PROMPTS: StartScreenPrompt[] = [];

export const SALES_CALL_PLACEHOLDER = "Paste your call transcript or describe the call...";

export const SALES_CALL_GREETING = "Welcome to Sales Call Reviewer";

