import { StartScreenPrompt } from "@openai/chatkit";

export const OFFER_CREATOR_WORKFLOW_ID = process.env.NEXT_PUBLIC_OFFER_CREATOR_WORKFLOW_ID || "wf_68e4b0fc199081908b77303abca5cd4405cbbb429372fa70";

export const OFFER_CREATOR_STARTER_PROMPTS: StartScreenPrompt[] = [
  {
    label: "Create a new offer",
    prompt: "I need help creating an irresistible offer for my product/service. Can you guide me through the process?",
    icon: "circle-question",
  },
  {
    label: "Improve existing offer",
    prompt: "I have an offer that needs improvement. Can you help me make it more compelling and irresistible?",
    icon: "sparkle",
  },
  {
    label: "Offer frameworks",
    prompt: "What are the proven frameworks and best practices for creating offers that convert?",
    icon: "lightbulb",
  },
  {
    label: "Value stack builder",
    prompt: "Help me build a powerful value stack for my offer that maximizes perceived value.",
    icon: "circle-question",
  },
];

export const OFFER_CREATOR_PLACEHOLDER = "Describe your product, target audience, and what you want to achieve...";

export const OFFER_CREATOR_GREETING = `👋 Welcome to the Offer Creator!

I'm here to help you create irresistible offers that your prospects can't refuse. Whether you're launching a new product or revamping an existing offer, I'll guide you through proven frameworks.

**What I can help you with:**
- Creating complete offer structures from scratch
- Building powerful value stacks
- Crafting compelling guarantees and bonuses
- Pricing strategy and positioning
- Scarcity and urgency elements
- Risk reversal mechanisms

Let's create an offer that converts! What would you like to work on today?`;

