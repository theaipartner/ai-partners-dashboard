import { StartScreenPrompt } from "@openai/chatkit";

export const VSL_WORKFLOW_ID = process.env.NEXT_PUBLIC_VSL_WORKFLOW_ID || process.env.NEXT_PUBLIC_CHATKIT_WORKFLOW_ID || "";

export const VSL_STARTER_PROMPTS: StartScreenPrompt[] = [
  {
    label: "Create a VSL for my product",
    prompt: "I need help creating a Video Sales Letter script for my product. Can you guide me through the process?",
    icon: "circle-question",
  },
  {
    label: "Improve existing VSL",
    prompt: "I have a VSL script that needs improvement. Can you help me make it more compelling and persuasive?",
    icon: "sparkle",
  },
  {
    label: "VSL best practices",
    prompt: "What are the key elements and best practices for creating a high-converting Video Sales Letter?",
    icon: "lightbulb",
  },
  {
    label: "Hook and opening ideas",
    prompt: "I need help creating a powerful hook and opening for my VSL. What are some effective strategies?",
    icon: "circle-question",
  },
];

export const VSL_PLACEHOLDER = "Describe your product and target audience...";

export const VSL_GREETING = `👋 Welcome to the VSL Script Creator!

I'm here to help you create compelling Video Sales Letter scripts that convert. Whether you're starting from scratch or improving an existing script, I'll guide you through proven frameworks and techniques.

**What I can help you with:**
- Creating complete VSL scripts from scratch
- Improving existing scripts for better conversion
- Crafting powerful hooks and openings
- Developing compelling stories and case studies
- Writing persuasive calls-to-action
- Optimizing script flow and pacing

Let's create a VSL that sells! What would you like to work on today?`;
