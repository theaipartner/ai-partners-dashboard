"use client";

import { useCallback, useState } from "react";
import { ChatKit, useChatKit } from "@openai/chatkit-react";
import {
  VSL_STARTER_PROMPTS,
  VSL_PLACEHOLDER,
  VSL_GREETING,
  VSL_WORKFLOW_ID,
} from "@/lib/vsl-config";
import { CREATE_SESSION_ENDPOINT } from "@/lib/config";
import type { ColorScheme } from "@/hooks/useColorScheme";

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

export function VSLChatKitPanel({
  theme,
  onVSLAction,
  onResponseEnd,
  onThemeRequest,
}: VSLChatKitPanelProps) {
  const [processedScripts] = useState(new Set<string>());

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
        const response = await fetch(CREATE_SESSION_ENDPOINT, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            workflow: { id: VSL_WORKFLOW_ID },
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
    []
  );

  const chatkit = useChatKit({
    api: { getClientSecret },
    theme: {
      colorScheme: theme,
      color: {
        grayscale: {
          hue: 220,
          tint: 6,
          shade: theme === "dark" ? -1 : -4,
        },
        accent: {
          primary: theme === "dark" ? "#3b82f6" : "#2563eb",
          level: 1,
        },
      },
      radius: "round",
    },
    startScreen: {
      greeting: VSL_GREETING,
      prompts: VSL_STARTER_PROMPTS,
    },
    composer: {
      placeholder: VSL_PLACEHOLDER,
    },
    threadItemActions: {
      feedback: true,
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

  if (isDev) {
    console.debug("[VSLChatKitPanel] render state", {
      hasControl: Boolean(chatkit.control),
      workflowId: VSL_WORKFLOW_ID,
    });
  }

  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden rounded-lg bg-white shadow-sm transition-colors dark:bg-slate-900">
      <ChatKit
        control={chatkit.control}
        className="block h-full w-full"
      />
    </div>
  );
}