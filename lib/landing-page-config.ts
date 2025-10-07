import { StartScreenPrompt } from "@openai/chatkit";

export const LANDING_PAGE_WORKFLOW_ID = process.env.NEXT_PUBLIC_LANDING_PAGE_WORKFLOW_ID || process.env.NEXT_PUBLIC_CHATKIT_WORKFLOW_ID || "";

export const LANDING_PAGE_STARTER_PROMPTS: StartScreenPrompt[] = [];

export const LANDING_PAGE_PLACEHOLDER = "Describe your product and target audience...";

export const LANDING_PAGE_GREETING = "Welcome to Landing Page Copywriter";

