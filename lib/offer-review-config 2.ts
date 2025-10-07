import { StartScreenPrompt } from "@openai/chatkit";

export const OFFER_REVIEW_WORKFLOW_ID = process.env.NEXT_PUBLIC_OFFER_REVIEW_WORKFLOW_ID || process.env.NEXT_PUBLIC_CHATKIT_WORKFLOW_ID || "";

export const OFFER_REVIEW_STARTER_PROMPTS: StartScreenPrompt[] = [];

export const OFFER_REVIEW_PLACEHOLDER = "Paste your offer or describe it...";

export const OFFER_REVIEW_GREETING = "Welcome to Offer Review";

