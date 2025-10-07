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

### File Structure Updates
```
components/
├── ui/                               # shadcn components
│   ├── button.tsx
│   ├── card.tsx
│   ├── badge.tsx
│   ├── sidebar.tsx
│   └── navigation-menu.tsx
├── tools/
│   ├── ProfileSetup.tsx             # Profile Setup (form-based, no chat)
│   ├── VSLCreator.tsx               # VSL Creator tool component
│   └── OfferCreator.tsx             # Offer Creator tool component
├── DashboardLayout.tsx              # Main dashboard layout
├── VSLChatKitPanel.tsx              # VSL-specific ChatKit wrapper
├── OfferCreatorChatKitPanel.tsx     # Offer Creator ChatKit wrapper
└── ChatKitPanel.tsx                 # Original ChatKit wrapper

lib/
├── supabase/
│   ├── client.ts                    # Browser Supabase client
│   ├── server.ts                    # Server Supabase client
│   └── middleware.ts                # Auth middleware logic
├── config.ts                        # Original config
├── vsl-config.ts                    # VSL-specific config
├── offer-creator-config.ts          # Offer Creator config
└── utils.ts                         # shadcn utility functions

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
- Click "Launch Tool" on any active tool:
  - **Profile Setup** - Form-based business profile (saves to localStorage)
  - **VSL Script Creation** - AI-powered VSL scripts
  - **Offer Creation** - AI-powered offer creation
  - Other tools - Coming soon (using placeholder workflows)
- Profile Setup saves immediately to localStorage (ready for Supabase integration)
- Chat tools let you create content with AI assistance
- Click "Sign Out" in the sidebar to log out

## Next Steps

### Immediate Tasks:
1. ✅ ~~Add authentication~~ (Complete - Supabase Auth with signin/signup)
2. **Create database tables** in Supabase for:
   - Business profiles (migrate from localStorage)
   - VSL scripts
   - Offers
   - User-generated content
3. **Implement real save functionality** connecting to Supabase
4. **Add Row Level Security (RLS)** policies for data protection
5. **Create placeholder components** for the remaining 6 tools

### Tool Development Priority:
1. ✅ Profile Setup (Complete - Form-based)
2. ✅ VSL Script Creation (Complete - Chat-based)
3. ✅ Offer Creation (Complete - Chat-based)
4. Landing Page Copywriter
5. Email Marketing Scripts
6. Cold Email Reviewer
7. Sales Script Creation
8. Offer Review
9. Sales Call Reviewer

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
