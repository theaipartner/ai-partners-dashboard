# System Prompts for AI Partner Dashboard

This folder contains all system prompts used in OpenAI Agent Builder workflows.

## How to Use

1. Each tool has its own prompt file
2. Copy the content and paste it into OpenAI Agent Builder when creating/editing workflows
3. The prompts are designed to work with business profile context injection

## Files

- `vsl-creator-prompt.md` - VSL Script Creator workflow prompt
- `offer-creator-prompt.md` - Offer Creation workflow prompt
- `profile-setup-prompt.md` - Profile Setup instructions (if needed)

## Business Profile Context

All tools receive the user's business profile as JSON at the start of the conversation:

```json
{
  "businessName": "theaipartner",
  "slogan": "Launch AI-powered client acquisition...",
  "founded": "2023",
  "headquarters": "New York, NY",
  "international": true,
  "description": "We help service businesses...",
  "mission": "Put elite, measurable AI marketing...",
  "services": "AI Funnel Setup...",
  "idealClients": "B2B agencies, coaches..."
}
```

Your prompts should acknowledge this context and use it to personalize the conversation.

