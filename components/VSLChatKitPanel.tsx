"use client";

import { useCallback, useState, useEffect } from "react";
import { ChatKit, useChatKit } from "@openai/chatkit-react";
import {
  VSL_PLACEHOLDER,
  VSL_WORKFLOW_ID,
} from "@/lib/vsl-config";
import { CREATE_SESSION_ENDPOINT } from "@/lib/config";
import type { ColorScheme } from "@/hooks/useColorScheme";
import { createClient } from "@/lib/supabase/client";

export type VSLAction = {
  type: "save_script" | "export_script";
  scriptId: string;
  scriptContent: string;
  metadata?: {
    productName?: string;
    targetAudience?: string;
    scriptType?: string;
  };
};

type VSLChatKitPanelProps = {
  theme: ColorScheme;
  onVSLAction: (action: VSLAction) => Promise<void>;
  onResponseEnd: () => void;
  onThemeRequest: (scheme: ColorScheme) => void;
};

const isDev = process.env.NODE_ENV !== "production";
// Removed localStorage fallback to avoid cross-account leakage

export function VSLChatKitPanel({
  theme,
  onVSLAction,
  onResponseEnd,
  onThemeRequest,
}: VSLChatKitPanelProps) {
  const [processedScripts] = useState(new Set<string>());
  const [profileInjected, setProfileInjected] = useState(false);
  const supabase = createClient();

  const getClientSecret = useCallback(
    async (currentSecret: string | null) => {
      if (isDev) {
        console.info("[VSLChatKitPanel] getClientSecret invoked", {
          currentSecretPresent: Boolean(currentSecret),
          workflowId: VSL_WORKFLOW_ID,
          endpoint: CREATE_SESSION_ENDPOINT,
        });
      }

      if (!VSL_WORKFLOW_ID || VSL_WORKFLOW_ID.startsWith("wf_replace")) {
        throw new Error(
          "Set NEXT_PUBLIC_VSL_WORKFLOW_ID or NEXT_PUBLIC_CHATKIT_WORKFLOW_ID in your .env.local file."
        );
      }

      try {
        const { data: { user } } = await supabase.auth.getUser();
        const response = await fetch(CREATE_SESSION_ENDPOINT, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            workflow: { id: VSL_WORKFLOW_ID },
            scope: { user_id: user?.id ?? null },
          }),
        });

        const data = await response.json();

        if (isDev) {
          console.info("[VSLChatKitPanel] createSession response", {
            status: response.status,
            ok: response.ok,
          });
        }

        if (!response.ok) {
          throw new Error(data.error || `Failed to create session: ${response.statusText}`);
        }

        const clientSecret = data?.client_secret as string | undefined;
        if (!clientSecret) {
          throw new Error("Missing client secret in response");
        }

        return clientSecret;
      } catch (error) {
        console.error("Failed to create ChatKit session", error);
        throw error instanceof Error ? error : new Error("Unable to start ChatKit session.");
      }
    },
    [supabase]
  );

  const chatkit = useChatKit({
    api: { getClientSecret },
    theme: {
      colorScheme: theme,
      color: {
        grayscale: {
          hue: 240,
          tint: 3,
          shade: theme === "dark" ? -2 : -2,
        },
        accent: {
          primary: theme === "dark" ? "#8b5cf6" : "#7c3aed",
          level: 1,
        },
      },
      radius: "soft",
    },
    startScreen: {
      greeting: "👋 Hey! I'm loading your business profile...",
      prompts: [],
    },
    composer: {
      placeholder: VSL_PLACEHOLDER,
    },
    threadItemActions: {
      feedback: false,
    },
    onClientTool: async (invocation: {
      name: string;
      params: Record<string, unknown>;
    }) => {
      if (invocation.name === "switch_theme") {
        const requested = invocation.params.theme;
        if (requested === "light" || requested === "dark") {
          if (isDev) {
            console.debug("[VSLChatKitPanel] switch_theme", requested);
          }
          onThemeRequest(requested);
          return { success: true };
        }
        return { success: false };
      }

      if (invocation.name === "save_vsl_script") {
        const id = String(invocation.params.script_id ?? "");
        const content = String(invocation.params.script_content ?? "");
        const metadata = invocation.params.metadata as VSLAction["metadata"];
        
        if (!id || processedScripts.has(id)) {
          return { success: true };
        }
        
        processedScripts.add(id);
        void onVSLAction({
          type: "save_script",
          scriptId: id,
          scriptContent: content,
          metadata,
        });
        return { success: true };
      }

      if (invocation.name === "export_vsl_script") {
        const id = String(invocation.params.script_id ?? "");
        const content = String(invocation.params.script_content ?? "");
        const metadata = invocation.params.metadata as VSLAction["metadata"];
        
        void onVSLAction({
          type: "export_script",
          scriptId: id,
          scriptContent: content,
          metadata,
        });
        return { success: true };
      }

      return { success: false };
    },
    onResponseEnd: () => {
      onResponseEnd();
    },
    onThreadChange: () => {
      processedScripts.clear();
    },
    onError: ({ error }: { error: unknown }) => {
      console.error("ChatKit error", error);
    },
  });

  // Inject business profile when ChatKit is ready
  useEffect(() => {
    if (!chatkit.sendUserMessage || profileInjected) return;

    // Small delay to ensure ChatKit is fully initialized
    const timer = setTimeout(async () => {
      try {
        // Get current user
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) {
          chatkit.sendUserMessage({ 
            text: "Please sign in to use this tool." 
          });
          setProfileInjected(true);
          return;
        }

        // Fetch profile from Supabase
        const { data } = await supabase
          .from('business_profiles')
          .select('*')
          .eq('user_id', user.id)
          .single();

        if (data) {
          // Map database fields to friendly format
          const profile = {
            businessName: data.business_name,
            slogan: data.slogan,
            founded: data.founded,
            headquarters: data.headquarters,
            international: data.international,
            description: data.description,
            mission: data.mission,
            services: data.services,
            idealClients: data.ideal_clients,
          };
          
          // Send profile as initial context message
          const contextMessage = `BUSINESS PROFILE CONTEXT:

${JSON.stringify(profile, null, 2)}

Please acknowledge this profile and confirm the details before we start creating the VSL.`;

          chatkit.sendUserMessage({ text: contextMessage });
          setProfileInjected(true);

          if (isDev) {
            console.info("[VSLChatKitPanel] Business profile injected from Supabase", profile);
          }
        } else {
          // No profile at all
          chatkit.sendUserMessage({ 
            text: "I don't see a business profile set up yet. Please go to Profile Setup first to save your business details, then come back here. This helps me create a much better VSL for you!" 
          });
          if (isDev) {
            console.warn("[VSLChatKitPanel] No business profile found");
          }
          setProfileInjected(true);
        }
      } catch (error) {
        console.error("[VSLChatKitPanel] Failed to inject profile:", error);
        setProfileInjected(true);
      }
    }, 1000); // 1 second delay

    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chatkit.sendUserMessage, profileInjected, supabase]);

  if (isDev) {
    console.debug("[VSLChatKitPanel] render state", {
      hasControl: Boolean(chatkit.control),
      workflowId: VSL_WORKFLOW_ID,
      profileInjected,
    });
  }

  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden rounded-md border border-slate-200/60 bg-white transition-colors dark:border-slate-800/60 dark:bg-slate-950">
      <ChatKit
        control={chatkit.control}
        className="block h-full w-full"
      />
    </div>
  );
}