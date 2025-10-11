"use client";

import { useCallback, useState, useEffect } from "react";
import { ChatKit, useChatKit } from "@openai/chatkit-react";
import { CREATE_SESSION_ENDPOINT } from "@/lib/config";
import type { ColorScheme } from "@/hooks/useColorScheme";
import { createClient } from "@/lib/supabase/client";

type GenericChatKitPanelProps = {
  theme: ColorScheme;
  workflowId: string;
  placeholder: string;
  selectedTemplate: string | null;
  onThemeRequest: (scheme: ColorScheme) => void;
};

const isDev = process.env.NODE_ENV !== "production";

export function GenericChatKitPanel({
  theme,
  workflowId,
  placeholder,
  selectedTemplate,
  onThemeRequest,
}: GenericChatKitPanelProps) {
  const [templateSent, setTemplateSent] = useState(false);
  const supabase = createClient();

  const getClientSecret = useCallback(
    async (currentSecret: string | null) => {
      if (isDev) {
        console.info("[GenericChatKitPanel] getClientSecret invoked", {
          currentSecretPresent: Boolean(currentSecret),
          workflowId,
        });
      }

      if (!workflowId || workflowId.startsWith("wf_replace")) {
        throw new Error("Workflow ID not configured");
      }

      try {
        const { data: { user } = { user: null } } = await supabase.auth.getUser().catch(() => ({ data: { user: null } } as unknown as { data: { user: { id: string } | null } }));
        const response = await fetch(CREATE_SESSION_ENDPOINT, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            workflow: { id: workflowId },
            scope: { user_id: user?.id ?? null },
          }),
        });

        const data = await response.json();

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
    [workflowId, supabase]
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
      greeting: "Loading...",
      prompts: [],
    },
    composer: {
      placeholder,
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
          onThemeRequest(requested);
          return { success: true };
        }
        return { success: false };
      }
      return { success: false };
    },
    onError: ({ error }: { error: unknown }) => {
      console.error("ChatKit error", error);
    },
  });

  // Send template prompt when selected
  useEffect(() => {
    if (!chatkit.sendUserMessage || !selectedTemplate || templateSent) return;

    const timer = setTimeout(() => {
      if (selectedTemplate) {
        chatkit.sendUserMessage({ text: selectedTemplate });
        setTemplateSent(true);
      }
    }, 800);

    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chatkit.sendUserMessage, selectedTemplate, templateSent]);

  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden rounded-lg bg-white shadow-sm transition-colors dark:bg-slate-900">
      <ChatKit control={chatkit.control} className="block h-full w-full" />
    </div>
  );
}

