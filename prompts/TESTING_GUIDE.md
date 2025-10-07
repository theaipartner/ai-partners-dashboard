# Testing Guide: Business Profile Context Injection

## ✅ What We Built

A system that automatically injects your business profile into AI tools, so you don't have to re-answer basic questions every time.

---

## 🧪 How to Test

### **Step 1: Set Up Your Business Profile**

1. Go to http://localhost:3000
2. Sign in with your account
3. Click **"Profile Setup"** in the sidebar
4. Fill out all fields:
   - Business Name: `theaipartner`
   - Slogan: `Launch AI-powered client acquisition, minus the guesswork.`
   - Founded: `2023`
   - Headquarters: `New York, NY`
   - International: `ON`
   - Description: Your business description
   - Mission: Your mission
   - Services: Your services
   - Ideal Clients: Your target audience
5. Click **"Update Profile"**
6. You should see "Profile saved and active" ✅

---

### **Step 2: Test VSL Creator with Profile Injection**

1. Click **"VSL Script Creation"** in the sidebar
2. **WAIT 1-2 SECONDS** for the profile to load
3. You should see the AI send an automatic message like:

```
Hey! 👋

I see from your profile that you're theaipartner — We help service businesses spin up profitable AI marketing systems...

You work with B2B agencies, coaches/consultants, and SaaS doing $25k–$250k/mo...

Is this still accurate for the VSL we're creating today? Or are we focusing on a different product/service?
```

4. **Respond** with something like:
   ```
   Yes, that's accurate! I want to create a VSL for our Done-With-You Offer Creation service.
   ```

5. The AI should then:
   - ✅ Skip asking "what's your business?"
   - ✅ Skip asking "who's your target audience?"
   - ✅ Jump straight to VSL-specific questions about the product/offer

---

### **Step 3: Verify the Flow**

The AI should follow this pattern:

1. **Acknowledge Profile** → Reads back your business info
2. **Confirm** → Asks if it's accurate
3. **VSL Discovery** → Asks VSL-specific questions:
   - What specific product/service?
   - What's the transformation?
   - Pain points?
   - Proof/results?
   - Offer details?
4. **Create VSL** → Writes the complete script

---

## 📝 Update Agent Builder Prompt

**IMPORTANT:** Go to OpenAI Agent Builder and update your VSL Creator workflow prompt:

1. Open: https://platform.openai.com/playground/assistants
2. Find your VSL Creator workflow (ID: `wf_68e48d51e9148190aed1e57d0845bb2b0f045601c6094bf9`)
3. **Copy the ENTIRE contents** of `/prompts/vsl-creator-prompt.md`
4. **Paste it** into the system instructions
5. **Save** the workflow

---

## 🐛 Troubleshooting

### "No profile found" message
- Go back to Profile Setup and save your profile
- Make sure localStorage is enabled in your browser
- Check browser console for errors

### Profile doesn't auto-inject
- Wait 1-2 seconds after opening VSL Creator
- Refresh the page
- Check browser console for `[VSLChatKitPanel] Business profile injected` log

### AI doesn't acknowledge the profile
- Make sure you updated the Agent Builder prompt
- The profile is sent as a user message, so the AI should see it
- Check the chat history - you should see your profile JSON message

---

## 🎯 Next Steps

1. **Test the full VSL creation flow** end-to-end
2. **Apply the same pattern to Offer Creator** (same code, different tool)
3. **Add Supabase** to save profiles to database instead of localStorage
4. **Build remaining tools** with the same profile injection pattern

---

## 💡 How It Works

```
1. User fills Profile Setup → Saves to localStorage
2. User opens VSL Creator → VSLChatKitPanel component loads
3. useEffect hook triggers after 1 second delay
4. Reads profile from localStorage
5. Sends profile as first message via chatkit.sendUserMessage()
6. AI receives JSON, acknowledges, and starts interview
```

**Key Files:**
- `/components/VSLChatKitPanel.tsx` - Profile injection logic
- `/prompts/vsl-creator-prompt.md` - Updated prompt with context handling
- `/components/tools/ProfileSetup.tsx` - Profile form that saves to localStorage

