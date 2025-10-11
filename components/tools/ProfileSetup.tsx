"use client";

import { useCallback, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeft, Save, CheckCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";

interface ProfileSetupProps {
  onBack?: () => void;
}

interface BusinessProfile {
  businessName: string;
  slogan: string;
  founded: string;
  headquarters: string;
  international: boolean;
  description: string;
  mission: string;
  services: string;
  idealClients: string;
}

// Removed localStorage usage to avoid cross-account leakage

export function ProfileSetup({ onBack }: ProfileSetupProps) {
  const [profile, setProfile] = useState<BusinessProfile>({
    businessName: "",
    slogan: "",
    founded: "",
    headquarters: "",
    international: false,
    description: "",
    mission: "",
    services: "",
    idealClients: "",
  });
  const [isSaved, setIsSaved] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [userId, setUserId] = useState<string | null>(null);
  const supabase = createClient();

  // Load profile from Supabase on mount
  useEffect(() => {
    async function loadProfile() {
      try {
        // Get current user
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) {
          console.log("No authenticated user");
          setIsLoading(false);
          return;
        }
        
        setUserId(user.id);

        // Fetch profile from Supabase
        const { data, error } = await supabase
          .from('business_profiles')
          .select('*')
          .eq('user_id', user.id)
          .single();

        if (error && error.code !== 'PGRST116') { // PGRST116 = no rows
          console.error("Failed to load profile:", error);
        } else if (data) {
          // Map database fields to component state
          setProfile({
            businessName: data.business_name || "",
            slogan: data.slogan || "",
            founded: data.founded || "",
            headquarters: data.headquarters || "",
            international: data.international || false,
            description: data.description || "",
            mission: data.mission || "",
            services: data.services || "",
            idealClients: data.ideal_clients || "",
          });
        }
      } catch (error) {
        console.error("Failed to load profile:", error);
      } finally {
        setIsLoading(false);
      }
    }

    loadProfile();
  }, [supabase]);

  const handleUpdate = (field: keyof BusinessProfile, value: string | boolean) => {
    setProfile((prev) => ({ ...prev, [field]: value }));
    setIsSaved(false);
  };

  const handleSaveProfile = useCallback(async () => {
    if (!userId) {
      setSaveError("You must be signed in to save your profile.");
      return;
    }

    setIsLoading(true);
    setIsSaved(false);
    setSaveError(null);

    try {
      // Map component state to database fields
      const profileData = {
        user_id: userId,
        business_name: profile.businessName,
        slogan: profile.slogan,
        founded: profile.founded,
        headquarters: profile.headquarters,
        international: profile.international,
        description: profile.description,
        mission: profile.mission,
        services: profile.services,
        ideal_clients: profile.idealClients,
      };

      // Upsert to Supabase (insert or update if exists)
      const { error } = await supabase
        .from('business_profiles')
        .upsert(profileData, { 
          onConflict: 'user_id',
          ignoreDuplicates: false 
        });

      if (error) {
        console.error("Failed to save profile to Supabase:", error);
        throw new Error(error.message || "Failed to save profile");
      }

      console.log("Profile saved to Supabase:", profileData);
      
      setIsSaved(true);
      
      // Hide success message after 3 seconds
      setTimeout(() => setIsSaved(false), 3000);
    } catch (error) {
      console.error("Failed to save profile:", error);
      const errorMessage = error instanceof Error ? error.message : "Failed to save profile. Please try again.";
      setSaveError(errorMessage);
      // Clear error after 5 seconds
      setTimeout(() => setSaveError(null), 5000);
    } finally {
      setIsLoading(false);
    }
  }, [profile, userId, supabase]);

  return (
    <div className="flex h-full flex-col bg-slate-950">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900 px-6 py-4">
        <div className="flex items-center gap-4">
          {onBack && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onBack}
              className="text-slate-400 hover:bg-slate-800 hover:text-white"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Dashboard
            </Button>
          )}
          <div>
            <h1 className="text-2xl font-bold text-white">Business Profile</h1>
            <p className="text-sm text-slate-400">Set up your business context for personalized AI outputs</p>
          </div>
        </div>
      </div>

      {/* Form Content */}
      <div className="flex-1 overflow-y-auto p-8">
        <div className="mx-auto max-w-4xl">
          {/* Business Information Card */}
          <div className="rounded-lg border border-slate-800 bg-slate-900 p-6">
            <h2 className="mb-2 text-xl font-semibold text-white">Business Information</h2>
            <p className="mb-6 text-sm text-slate-400">
              This profile helps AI understand your business for better results
            </p>

            {/* Business Name */}
            <div className="mb-6">
              <label htmlFor="businessName" className="mb-2 block text-sm font-medium text-slate-200">
                Business Name
              </label>
              <Input
                id="businessName"
                value={profile.businessName}
                onChange={(e) => handleUpdate("businessName", e.target.value)}
                placeholder="theaipartner"
                className="border-slate-700 bg-slate-800 text-white placeholder:text-slate-500 focus:border-blue-500 focus:ring-blue-500"
              />
            </div>

            {/* Slogan or Tagline */}
            <div className="mb-6">
              <label htmlFor="slogan" className="mb-2 block text-sm font-medium text-slate-200">
                Slogan or Tagline
              </label>
              <Input
                id="slogan"
                value={profile.slogan}
                onChange={(e) => handleUpdate("slogan", e.target.value)}
                placeholder="Launch AI-powered client acquisition, minus the guesswork."
                className="border-slate-700 bg-slate-800 text-white placeholder:text-slate-500 focus:border-blue-500 focus:ring-blue-500"
              />
            </div>

            {/* Founded & Headquarters - Side by Side */}
            <div className="mb-6 grid grid-cols-1 gap-6 md:grid-cols-2">
              <div>
                <label htmlFor="founded" className="mb-2 block text-sm font-medium text-slate-200">
                  When was it founded?
                </label>
                <Input
                  id="founded"
                  value={profile.founded}
                  onChange={(e) => handleUpdate("founded", e.target.value)}
                  placeholder="2023"
                  className="border-slate-700 bg-slate-800 text-white placeholder:text-slate-500 focus:border-blue-500 focus:ring-blue-500"
                />
              </div>
              <div>
                <label htmlFor="headquarters" className="mb-2 block text-sm font-medium text-slate-200">
                  Headquarters Location
                </label>
                <Input
                  id="headquarters"
                  value={profile.headquarters}
                  onChange={(e) => handleUpdate("headquarters", e.target.value)}
                  placeholder="New York, NY"
                  className="border-slate-700 bg-slate-800 text-white placeholder:text-slate-500 focus:border-blue-500 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* International Toggle */}
            <div className="mb-6 flex items-center justify-between rounded-lg border border-slate-700 bg-slate-800 p-4">
              <label htmlFor="international" className="text-sm font-medium text-slate-200">
                Do you serve clients internationally?
              </label>
              <button
                id="international"
                type="button"
                role="switch"
                aria-checked={profile.international}
                onClick={() => handleUpdate("international", !profile.international)}
                className={cn(
                  "relative inline-flex h-7 w-12 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-slate-900",
                  profile.international ? "bg-blue-600" : "bg-slate-600"
                )}
              >
                <span
                  className={cn(
                    "pointer-events-none inline-block h-6 w-6 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out",
                    profile.international ? "translate-x-5" : "translate-x-0"
                  )}
                />
              </button>
            </div>

            {/* What does your business do */}
            <div className="mb-6">
              <label htmlFor="description" className="mb-2 block text-sm font-medium text-slate-200">
                What does your business do? (1-2 sentences)
              </label>
              <textarea
                id="description"
                value={profile.description}
                onChange={(e) => handleUpdate("description", e.target.value)}
                rows={4}
                placeholder="We help service businesses spin up profitable AI marketing systems—lead gen, sales enablement, and content, within 30 days. Our playbooks replace random experiments with proven, repeatable funnels."
                className="w-full rounded-md border border-slate-700 bg-slate-800 px-3 py-2 text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Mission or Big Picture Goal */}
            <div className="mb-6">
              <label htmlFor="mission" className="mb-2 block text-sm font-medium text-slate-200">
                Mission or Big Picture Goal
              </label>
              <textarea
                id="mission"
                value={profile.mission}
                onChange={(e) => handleUpdate("mission", e.target.value)}
                rows={4}
                placeholder="Put elite, measurable AI marketing in reach for small teams so they scale revenue without bloated headcount."
                className="w-full rounded-md border border-slate-700 bg-slate-800 px-3 py-2 text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Services or Products */}
            <div className="mb-6">
              <label htmlFor="services" className="mb-2 block text-sm font-medium text-slate-200">
                Services or Products (include deliverables and value)
              </label>
              <textarea
                id="services"
                value={profile.services}
                onChange={(e) => handleUpdate("services", e.target.value)}
                rows={5}
                placeholder='"AI Funnel Setup (VSL + landing page + email/SMS), Done-With-You Offer Creation, Sales Script & Checklist, Cold Email Engine (data + copy + sending), Weekly Optimization Sprints. Clients get faster pipeline growth, clearer positioning, and consistent booked calls."'
                className="w-full rounded-md border border-slate-700 bg-slate-800 px-3 py-2 text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Ideal Clients */}
            <div className="mb-6">
              <label htmlFor="idealClients" className="mb-2 block text-sm font-medium text-slate-200">
                Ideal Clients (industry, monthly revenue & problems)
              </label>
              <textarea
                id="idealClients"
                value={profile.idealClients}
                onChange={(e) => handleUpdate("idealClients", e.target.value)}
                rows={5}
                placeholder='"B2B agencies, coaches/consultants, and SaaS doing $25k–$250k/mo who suffer from inconsistent inbound, weak differentiation, and reps winging sales calls. They want a predictable system and tighter messaging—now."'
                className="w-full rounded-md border border-slate-700 bg-slate-800 px-3 py-2 text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Update Button */}
            <Button
              onClick={handleSaveProfile}
              disabled={isLoading}
              className="w-full bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50"
            >
              <Save className="mr-2 h-4 w-4" />
              {isLoading ? "Saving..." : "Update Profile"}
            </Button>

            {/* Success Message */}
            {isSaved && (
              <div className="mt-4 flex items-center justify-center gap-2 rounded-lg bg-green-500/10 border border-green-500/20 p-3 text-sm text-green-400">
                <CheckCircle className="h-4 w-4" />
                Profile saved successfully!
              </div>
            )}

            {/* Error Message */}
            {saveError && (
              <div className="mt-4 rounded-lg bg-red-500/10 border border-red-500/20 p-3 text-sm text-red-400">
                {saveError}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

