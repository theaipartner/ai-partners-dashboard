# Onboarding Flow Documentation

## 🎯 Overview
Complete onboarding experience with landing page, signup, and 4-step business profile setup.

## 📍 Where to Access

### For New Users:
1. **Landing Page**: `http://localhost:3002/landing`
   - Wavy animated background
   - "Get Started Free" → `/signup`
   - "Sign In" → `/signin`

2. **Sign Up**: `http://localhost:3002/signup`
   - After successful signup → Redirects to `/onboarding`

3. **Onboarding**: `http://localhost:3002/onboarding`
   - 4-step wizard:
     - Step 1: Business Basics (name, slogan, founded, headquarters)
     - Step 2: Business Details (description, mission)
     - Step 3: Services & Clients (services, ideal clients)
     - Step 4: International toggle
   - After completion → Redirects to `/` (Dashboard)

### For Existing Users:
- **Sign In**: `http://localhost:3002/signin`
- **Dashboard**: `http://localhost:3002/` (main app)

## 🔄 Flow Diagram

```
New User:
/landing → /signup → /onboarding → / (dashboard)

Existing User:
/landing → /signin → / (dashboard)
```

## 🛡️ Middleware Protection

- **Public Pages**: `/landing`, `/signin`, `/signup`, `/auth`
- **Protected Pages**: All others (requires authentication)
- **Auto-redirect**: 
  - Not logged in → `/landing`
  - Logged in on signin/signup/landing → `/` (dashboard)

## 📋 Onboarding Form Fields

### Step 1: Business Basics
- **Business Name*** (required)
- Slogan (optional)
- Founded (optional)
- Headquarters (optional)

### Step 2: Business Details
- **Business Description*** (required, textarea)
- Mission Statement (optional, textarea)

### Step 3: Services & Clients
- **Services Offered*** (required, textarea)
- Ideal Clients (optional, textarea)

### Step 4: Final Details
- International Business (toggle, default: false)

## 💾 Data Storage

All data saves to Supabase `business_profiles` table:
- `user_id` (FK to auth.users)
- `business_name`
- `slogan`
- `founded`
- `headquarters`
- `international`
- `description`
- `mission`
- `services`
- `ideal_clients`
- `created_at`
- `updated_at`

## 🎨 Features

### Landing Page
- Animated wavy background (blue gradient)
- Responsive layout
- 3 feature highlights
- Hero section with CTA buttons

### Onboarding
- Progress bar with step indicators
- Form validation (required fields)
- Smooth transitions between steps
- Back/Next navigation
- Auto-save to Supabase on completion
- Responsive design

## 🧪 Testing

1. **New User Flow**:
   ```
   1. Go to http://localhost:3002/landing
   2. Click "Get Started Free"
   3. Fill signup form (email + password)
   4. Complete 4-step onboarding
   5. Should land on dashboard with profile saved
   ```

2. **Existing User**:
   ```
   1. Go to http://localhost:3002/signin
   2. Enter credentials
   3. Should land on dashboard
   ```

3. **Protected Routes**:
   ```
   1. Try accessing http://localhost:3002/ without login
   2. Should redirect to /landing
   ```

## 🔧 Next Steps

### Optional Enhancements:
1. Add profile completion check (redirect to /onboarding if incomplete)
2. Add skip button for optional fields
3. Add profile edit from dashboard
4. Add email verification flow
5. Add social login (Google, GitHub)
6. Add progress persistence (save draft as user fills)
7. Add welcome email after onboarding

## 📂 Files Created/Modified

### New Files:
- `app/landing/page.tsx` - Landing page with wavy background
- `app/onboarding/page.tsx` - 4-step onboarding wizard
- `components/ui/wavy-background.tsx` - Animated background component

### Modified Files:
- `app/signup/page.tsx` - Redirects to /onboarding after signup
- `lib/supabase/middleware.ts` - Added /landing to public routes + auto-redirect logic

