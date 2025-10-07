# TheAIPartner Dashboard Architecture Documentation

## Project Overview
Building a business tools dashboard for OpenAI ChatKit-based applications, starting with VSL Creator.

## Current Stack
- **Framework**: Next.js 15.5.4
- **UI**: Tailwind CSS, will add shadcn/ui
- **Chat Interface**: OpenAI ChatKit React Component
- **API**: OpenAI ChatKit API with workflow support

## Existing Structure
```
openai-chatkit-starter-app/
├── app/
│   ├── api/create-session/route.ts  # Session creation endpoint
│   ├── App.tsx                      # Main app component
│   ├── page.tsx                     # Home page
│   └── layout.tsx                   # Root layout
├── components/
│   ├── ChatKitPanel.tsx            # Chat interface wrapper
│   └── ErrorOverlay.tsx            # Error handling UI
├── lib/
│   └── config.ts                   # Workflow ID, prompts config
└── hooks/
    └── useColorScheme.ts           # Theme management

```

## Key Components Analysis

### 1. ChatKitPanel.tsx
- Manages ChatKit session lifecycle
- Handles theme switching
- Processes client tools (switch_theme, record_fact)
- Error handling for script loading and session creation

### 2. Session Management
- Creates sessions via `/api/create-session`
- Requires OPENAI_API_KEY and NEXT_PUBLIC_CHATKIT_WORKFLOW_ID
- Handles user identification via cookies

### 3. Configuration
- Workflow ID from environment variables
- Customizable prompts, greeting, and placeholder text
- Theme support (light/dark)

## Dashboard Requirements (from screenshot)

### Business Tools to Implement:
1. **Profile Setup** - Set up business context
2. **Offer Creation** - Create irresistible offers
3. **Offer Review** - Get expert feedback
4. **Landing Page Copywriter** - High-converting copy
5. **VSL Script Creation** - Video Sales Letter scripts (FIRST PRIORITY)
6. **Cold Email Reviewer** - Email feedback
7. **Email Marketing Scripts** - Email sequences
8. **Sales Call Reviewer** - Call transcript feedback
9. **Sales Script Creation** - Sales conversation scripts

### Dashboard Features:
- Grid layout with tool cards
- Each tool has icon, title, description, and "Launch Tool" button
- Dark theme with blue accent colors
- User profile section with email display
- Navigation sidebar

## Implementation Plan

### Phase 1: Setup & Infrastructure
1. Install and configure shadcn/ui
2. Create dashboard layout structure
3. Set up routing for multiple tools

### Phase 2: VSL Creator Implementation
1. Create dedicated route/page for VSL Creator
2. Customize ChatKitPanel for VSL-specific prompts
3. Implement VSL-specific workflow configuration

### Phase 3: Dashboard UI
1. Create tool cards grid
2. Add navigation sidebar
3. Implement tool launching mechanism

### Phase 4: Additional Tools
1. Add placeholder components for other tools
2. Implement one tool at a time based on priority

## OpenAI ChatKit Integration Notes

### Key Concepts:
- **Workflows**: Pre-configured AI assistants created in Agent Builder
- **Sessions**: Temporary chat instances with client secrets
- **Client Tools**: Custom functions the AI can call
- **Themes**: Customizable UI appearance

### Workflow Setup:
Each tool (VSL Creator, Email Reviewer, etc.) will need:
1. A workflow created in OpenAI Agent Builder
2. Unique workflow ID
3. Custom prompts and instructions
4. Specific client tools if needed

## What's Been Built

### Phase 1: Infrastructure Setup ✅
- Installed and configured shadcn/ui with Tailwind CSS
- Set up dark theme with slate color scheme
- Added necessary dependencies (lucide-react, class-variance-authority, etc.)
- Created utility functions for className management

### Phase 2: Dashboard Implementation ✅
- Created `DashboardLayout.tsx` with sidebar navigation
- Implemented tool cards grid showing all 9 business tools
- Added user profile section in sidebar footer
- Set up tool selection logic with proper state management
- Applied dark theme styling matching theaipartner design

### Phase 3: VSL Creator Tool ✅
- Created `VSLCreator.tsx` component with custom header
- Implemented `VSLChatKitPanel.tsx` with VSL-specific configuration
- Added VSL-specific prompts and greeting message
- Created save/export functionality for VSL scripts
- Integrated with OpenAI ChatKit workflow system

### Phase 4: Offer Creator Tool ✅
- Created `offer-creator-config.ts` with unique workflow ID
- Implemented `OfferCreatorChatKitPanel.tsx` wrapper
- Created `OfferCreator.tsx` tool component
- Integrated into App.tsx routing
- Enabled in DashboardLayout
- Configured environment variables for all tool workflows

### Phase 5: Profile Setup Tool ✅
- Created `ProfileSetup.tsx` with form-based UI (not chat-based)
- Implemented localStorage persistence for business profile
- Added all profile fields: business name, slogan, founded, headquarters, international toggle
- Created textarea fields for: description, mission, services, ideal clients
- Integrated save functionality with success feedback
- Enabled in DashboardLayout and routing

### Phase 6: Supabase Authentication ✅
- Installed `@supabase/ssr` and `@supabase/supabase-js` packages
- Created Supabase client utilities for browser and server
- Built signin and signup pages with shadcn UI components
- Implemented server actions for authentication (signin/signup)
- Added auth middleware to protect all routes (redirects to /signin if not authenticated)
- Created auth callback route for email verification
- Integrated user email display in dashboard sidebar with sign-out functionality
- Updated environment variables with Supabase credentials

### Phase 7: Business Profile Context Injection ✅
- Created `/prompts` folder for all Agent Builder system prompts
- Updated VSL Creator prompt to handle business profile JSON context
- Modified VSLChatKitPanel to auto-inject business profile from localStorage
- Profile data sent as first message when VSL Creator opens
- AI reads back profile details and asks for confirmation before starting
- Prevents re-asking basic business questions
- Same pattern can be applied to all other tools (Offer Creator, Email Scripts, etc.)

### Phase 8: All Tools Enabled with Template Selection ✅
- Created config files for all remaining tools (6 tools)
- Built `GenericChatKitPanel.tsx` - reusable ChatKit wrapper for all tools
- Created tool components with template selection screens:
  - `LandingPageCopywriter.tsx` - 4 templates (lead gen, sales, webinar, custom)
  - `ColdEmailReviewer.tsx` - 4 templates (review, outreach, follow-up, custom)
  - `EmailMarketing.tsx` - 4 templates (welcome, nurture, launch, custom)
  - `SalesCallReviewer.tsx` - 4 templates (discovery, demo, objection, custom)
  - `SalesScriptCreation.tsx` - 4 templates (discovery, demo, closing, custom)
  - `OfferReview.tsx` - 4 templates (conversion, pricing, risk-reversal, custom)
- Each tool has centered welcome text + 4 horizontal template buttons
- All 9 tools now LIVE and functional
- All use Offer Creator workflow as placeholder (can swap to unique workflows later)

### Phase 9: Supabase Database Integration ✅
- Created `business_profiles` table in Supabase with full schema
- Implemented Row Level Security (RLS) policies:
  - Users can only view/edit their own profiles
  - Secure insert/update/delete operations
  - User-scoped data via `auth.uid()`
- Updated ProfileSetup.tsx to save/load from Supabase instead of localStorage
- Updated VSLChatKitPanel to read profile from Supabase for context injection
- Automatic migration from localStorage to Supabase on first save
- Profile now persists across login/logout sessions
- Added `updated_at` trigger for automatic timestamp updates

### File Structure Updates
```
components/
├── ui/                               # shadcn components
│   ├── button.tsx, card.tsx, badge.tsx
│   ├── sidebar.tsx, navigation-menu.tsx
│   ├── separator.tsx, sheet.tsx, skeleton.tsx
│   ├── tooltip.tsx, input.tsx
├── tools/                            # All business tool components
│   ├── ProfileSetup.tsx              # Form-based profile setup
│   ├── OfferCreator.tsx              # Offer creation with templates
│   ├── OfferReview.tsx               # Offer review with templates
│   ├── VSLCreator.tsx                # VSL script creator
│   ├── LandingPageCopywriter.tsx     # Landing page copy with templates
│   ├── ColdEmailReviewer.tsx         # Cold email reviewer with templates
│   ├── EmailMarketing.tsx            # Email sequences with templates
│   ├── SalesCallReviewer.tsx         # Sales call analysis with templates
│   └── SalesScriptCreation.tsx       # Sales script builder with templates
├── ChatKitPanel.tsx                  # Original ChatKit wrapper
├── VSLChatKitPanel.tsx               # VSL-specific wrapper
├── OfferCreatorChatKitPanel.tsx      # Offer Creator wrapper
├── GenericChatKitPanel.tsx           # Reusable wrapper for all tools
├── DashboardLayout.tsx               # Main dashboard layout
└── ErrorOverlay.tsx                  # Error handling UI

lib/
├── supabase/
│   ├── client.ts                    # Browser Supabase client
│   ├── server.ts                    # Server Supabase client
│   └── middleware.ts                # Auth middleware logic
├── config.ts                        # Base config
├── vsl-config.ts                    # VSL tool config
├── offer-creator-config.ts          # Offer Creator config
├── offer-review-config.ts           # Offer Review config
├── landing-page-config.ts           # Landing Page config
├── cold-email-config.ts             # Cold Email config
├── email-marketing-config.ts        # Email Marketing config
├── sales-call-config.ts             # Sales Call config
├── sales-script-config.ts           # Sales Script config
└── utils.ts                         # shadcn utilities

app/
├── signin/
│   ├── page.tsx                     # Sign in page
│   └── actions.ts                   # Auth server actions
├── signup/
│   └── page.tsx                     # Sign up page
├── auth/
│   └── callback/
│       └── route.ts                 # Auth callback handler
└── ...

prompts/
├── README.md                        # Prompts documentation
├── vsl-creator-prompt.md            # VSL Creator Agent Builder prompt
└── offer-creator-prompt.md          # Offer Creator Agent Builder prompt

middleware.ts                        # Root middleware for auth protection
```

## How to Use

### 1. Environment Setup
Add to your `.env.local`:
```bash
OPENAI_API_KEY=your-api-key

# Supabase (get these from your Supabase project settings)
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here

# Default/fallback workflow
NEXT_PUBLIC_CHATKIT_WORKFLOW_ID=your-default-workflow-id

# Tool-specific workflows (create in OpenAI Agent Builder)
NEXT_PUBLIC_VSL_WORKFLOW_ID=your-vsl-workflow-id
NEXT_PUBLIC_OFFER_CREATOR_WORKFLOW_ID=your-offer-creator-workflow-id
NEXT_PUBLIC_PROFILE_SETUP_WORKFLOW_ID=your-profile-setup-workflow-id
NEXT_PUBLIC_OFFER_REVIEW_WORKFLOW_ID=your-offer-review-workflow-id
NEXT_PUBLIC_LANDING_PAGE_WORKFLOW_ID=your-landing-page-workflow-id
NEXT_PUBLIC_COLD_EMAIL_WORKFLOW_ID=your-cold-email-workflow-id
NEXT_PUBLIC_EMAIL_MARKETING_WORKFLOW_ID=your-email-marketing-workflow-id
NEXT_PUBLIC_SALES_CALL_WORKFLOW_ID=your-sales-call-workflow-id
NEXT_PUBLIC_SALES_SCRIPT_WORKFLOW_ID=your-sales-script-workflow-id
```

### 2. Running the Application
```bash
npm run dev
```

### 3. Using the Application
**First Time Setup:**
1. Navigate to `http://localhost:3000` (redirects to `/signin`)
2. Click "Sign up" to create an account
3. Enter your email and password (min 6 characters)
4. You'll be signed in automatically and redirected to the dashboard

**Using the Dashboard:**
- You'll see your email displayed in the sidebar footer
- **ALL 9 TOOLS ARE NOW LIVE!** Click "Launch Tool" on any:
  1. **Profile Setup** - Form-based business profile (saves to localStorage)
  2. **Offer Creation** - 4 templates (high-ticket, course, done-with-you, custom)
  3. **Offer Review** - 4 templates (conversion audit, pricing, risk-reversal, general)
  4. **Landing Page Copywriter** - 4 templates (lead gen, sales, webinar, custom)
  5. **VSL Script Creation** - AI-powered VSL scripts (auto-injects profile)
  6. **Cold Email Reviewer** - 4 templates (review, outreach, follow-up, custom)
  7. **Email Marketing Scripts** - 4 templates (welcome, nurture, launch, custom)
  8. **Sales Call Reviewer** - 4 templates (discovery, demo, objection, general)
  9. **Sales Script Creation** - 4 templates (discovery, demo, closing, custom)
- Each tool shows template selection screen, then opens chat when template is clicked
- Profile Setup saves to localStorage (ready for Supabase integration)
- VSL Creator auto-injects your business profile for personalized assistance
- Click "Sign Out" in the sidebar to log out

## Next Steps

### Immediate Tasks:
1. ✅ ~~Add authentication~~ (Complete - Supabase Auth with signin/signup)
2. ✅ ~~Create all 9 tools~~ (Complete - All tools live with template selection)
3. ✅ ~~Create business profiles table~~ (Complete - Full Supabase integration with RLS)
4. **Create additional database tables** in Supabase for:
   - VSL scripts (user-generated VSL content)
   - Offers (user-generated offers)
   - Email campaigns (user-generated email sequences)
   - Sales scripts (user-generated sales scripts)
   - Landing pages (user-generated landing page copy)
5. **Implement save functionality** for AI-generated content in all tools
6. **Create unique workflows** in Agent Builder for each tool (currently using placeholders)

### Tool Development Status:
1. ✅ Profile Setup (Complete - Form-based, localStorage)
2. ✅ Offer Creation (Complete - Custom workflow, template selection)
3. ✅ VSL Script Creation (Complete - Custom workflow, profile injection)
4. ✅ Offer Review (Complete - Template selection, placeholder workflow)
5. ✅ Landing Page Copywriter (Complete - Template selection, placeholder workflow)
6. ✅ Cold Email Reviewer (Complete - Template selection, placeholder workflow)
7. ✅ Email Marketing Scripts (Complete - Template selection, placeholder workflow)
8. ✅ Sales Call Reviewer (Complete - Template selection, placeholder workflow)
9. ✅ Sales Script Creation (Complete - Template selection, placeholder workflow)

**ALL TOOLS ARE LIVE!** Tools 4-9 use placeholder workflow IDs and can be swapped to unique workflows when created in Agent Builder.

### OpenAI Agent Builder Integration:
For chat-based tools, you'll need to:
1. Create a workflow in OpenAI Agent Builder
2. Configure specific prompts and instructions
3. Add the workflow ID to environment variables
4. Create a custom ChatKitPanel variant
5. Implement tool-specific actions and handlers

**Note:** Profile Setup is form-based (traditional UI) and doesn't use ChatKit or workflows. It saves directly to localStorage and will connect to Supabase for persistence.

### Deployment Considerations:
- Set up proper API key management
- Configure CORS for production
- Implement rate limiting
- Add error logging and monitoring
- Set up user analytics

## Technical Notes

### ChatKit Integration
The application uses OpenAI's ChatKit React component which provides:
- Streaming responses
- Thread management
- Client tool invocations
- Theme customization
- Error handling

### Workflow Configuration
Each business tool can have its own workflow with:
- Custom system prompts
- Specific capabilities
- Tool-specific functions
- Tailored response formats

### State Management
Currently using React's built-in state. Consider adding:
- Context API for global state
- Local storage for draft persistence
- Database integration for permanent storage

## Common Issues & Solutions

### ✅ Module not found: '@/hooks/use-mobile'
**Fixed**: Created `hooks/use-mobile.tsx` hook for responsive behavior detection (< 768px).

### ✅ Missing shadcn components
**Fixed**: Installed all required components:
- button, card, badge, sidebar, navigation-menu
- separator, sheet, skeleton, tooltip, input

### ✅ Invalid ChatKit icon names
**Fixed**: Changed icon names in `vsl-config.ts` to valid ChatKitIcon values:
- `"sparkles"` → `"sparkle"`
- `"circle-play"` → `"circle-question"`
- `"rocket"` → `"circle-question"`

### ✅ Tailwind darkMode configuration error
**Fixed**: Changed `darkMode: ["class"]` to `darkMode: "class"` in `tailwind.config.ts`

### ✅ CSS @apply utility class error
**Fixed**: Replaced `@apply border-border` and `@apply bg-background text-foreground` with direct CSS properties in `globals.css`

### ✅ useSidebar hook context error
**Fixed**: Restructured `DashboardLayout.tsx` by creating `DashboardContent` component inside `SidebarProvider` context

### ✅ Unused variables warning
**Fixed**: Removed unused `scheme` and `setScheme` imports from `App.tsx`

### ✅ ChatKit React Component Loading Issue
**Fixed**: Simplified `VSLChatKitPanel.tsx` to use proper React pattern. The component had unnecessary script loading detection logic meant for vanilla JS web components. When using `@openai/chatkit-react`, the React component handles all script loading internally. Removed:
- Custom script status checking
- `isInitializingSession` state management
- ErrorOverlay complexity
- widgetInstanceKey resets

The fix follows the official ChatKit React pattern from Context7 docs, using only:
- `useChatKit` hook with `api.getClientSecret`
- Direct `<ChatKit control={chatkit.control} />` rendering
- Simplified error handling through `onError` callback

### Installation Command Reference
If you encounter missing component errors in the future:
```bash
npx shadcn add [component-name] --yes
```
