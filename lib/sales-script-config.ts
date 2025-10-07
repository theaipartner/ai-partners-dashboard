import { StartScreenPrompt } from "@openai/chatkit";

export const SALES_SCRIPT_WORKFLOW_ID = process.env.NEXT_PUBLIC_SALES_SCRIPT_WORKFLOW_ID || process.env.NEXT_PUBLIC_CHATKIT_WORKFLOW_ID || "";

export const SALES_SCRIPT_STARTER_PROMPTS: StartScreenPrompt[] = [];

export const SALES_SCRIPT_PLACEHOLDER = "Describe your product and sales scenario...";

export const SALES_SCRIPT_GREETING = "Welcome to Sales Script Creation";

