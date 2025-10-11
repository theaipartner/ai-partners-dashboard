"use client";

import { useCallback, useState, useEffect } from "react";
import { ChatKit, useChatKit } from "@openai/chatkit-react";
import {
  OFFER_CREATOR_STARTER_PROMPTS,
  OFFER_CREATOR_PLACEHOLDER,
  OFFER_CREATOR_GREETING,
  OFFER_CREATOR_WORKFLOW_ID,
} from "@/lib/offer-creator-config";
import { CREATE_SESSION_ENDPOINT } from "@/lib/config";
import type { ColorScheme } from "@/hooks/useColorScheme";

export type OfferAction = {
  type: "save_offer" | "export_offer";
  offerId: string;
  offerContent: string;
  metadata?: {
    productName?: string;
    targetAudience?: string;
    pricePoint?: string;
  };
};

type OfferCreatorChatKitPanelProps = {
  theme: ColorScheme;
  onOfferAction: (action: OfferAction) => Promise<void>;
  onResponseEnd: () => void;
  onThemeRequest: (scheme: ColorScheme) => void;
  selectedTemplate: string | null;
};

const isDev = process.env.NODE_ENV !== "production";

export function OfferCreatorChatKitPanel({
  theme,
  onOfferAction,
  onResponseEnd,
  onThemeRequest,
  selectedTemplate,
}: OfferCreatorChatKitPanelProps) {
  const [processedOffers] = useState(new Set<string>());
  const [templateSent, setTemplateSent] = useState(false);

  const getClientSecret = useCallback(
    async (currentSecret: string | null) => {
      if (isDev) {
        console.info("[OfferCreatorChatKitPanel] getClientSecret invoked", {
          currentSecretPresent: Boolean(currentSecret),
          workflowId: OFFER_CREATOR_WORKFLOW_ID,
          endpoint: CREATE_SESSION_ENDPOINT,
        });
      }

      if (!OFFER_CREATOR_WORKFLOW_ID || OFFER_CREATOR_WORKFLOW_ID.startsWith("wf_replace")) {
        throw new Error(
          "Set NEXT_PUBLIC_OFFER_CREATOR_WORKFLOW_ID in your .env.local file."
        );
      }

      try {
        const response = await fetch(CREATE_SESSION_ENDPOINT, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            workflow: { id: OFFER_CREATOR_WORKFLOW_ID },
          }),
        });

        const data = await response.json();

        if (isDev) {
          console.info("[OfferCreatorChatKitPanel] createSession response", {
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
      greeting: OFFER_CREATOR_GREETING,
      prompts: OFFER_CREATOR_STARTER_PROMPTS,
    },
    composer: {
      placeholder: OFFER_CREATOR_PLACEHOLDER,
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
            console.debug("[OfferCreatorChatKitPanel] switch_theme", requested);
          }
          onThemeRequest(requested);
          return { success: true };
        }
        return { success: false };
      }

      if (invocation.name === "save_offer") {
        const id = String(invocation.params.offer_id ?? "");
        const content = String(invocation.params.offer_content ?? "");
        const metadata = invocation.params.metadata as OfferAction["metadata"];
        
        if (!id || processedOffers.has(id)) {
          return { success: true };
        }
        
        processedOffers.add(id);
        void onOfferAction({
          type: "save_offer",
          offerId: id,
          offerContent: content,
          metadata,
        });
        return { success: true };
      }

      if (invocation.name === "export_offer") {
        const id = String(invocation.params.offer_id ?? "");
        const content = String(invocation.params.offer_content ?? "");
        const metadata = invocation.params.metadata as OfferAction["metadata"];
        
        void onOfferAction({
          type: "export_offer",
          offerId: id,
          offerContent: content,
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
      processedOffers.clear();
    },
    onError: ({ error }: { error: unknown }) => {
      console.error("ChatKit error", error);
    },
  });

  // Send template prompt when selected
  useEffect(() => {
    if (!chatkit.sendUserMessage || !selectedTemplate || templateSent) return;

    const timer = setTimeout(() => {
      const templatePrompts: Record<string, string> = {
        "high-ticket-service": "I want to create a high-ticket service offer (coaching, consulting, or done-for-you service).",
        "course-program": "I want to create an offer for an online course or training program.",
        "done-with-you": "I want to create a done-with-you offer where I guide clients through implementation.",
        "custom": "I want to create a custom offer from scratch. Let's start with the basics.",
      };

      const prompt = templatePrompts[selectedTemplate];
      if (prompt) {
        chatkit.sendUserMessage({ text: prompt });
        setTemplateSent(true);
        if (isDev) {
          console.info("[OfferCreatorChatKitPanel] Template prompt sent:", selectedTemplate);
        }
      }
    }, 800);

    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chatkit.sendUserMessage, selectedTemplate, templateSent]);

  if (isDev) {
    console.debug("[OfferCreatorChatKitPanel] render state", {
      hasControl: Boolean(chatkit.control),
      workflowId: OFFER_CREATOR_WORKFLOW_ID,
      selectedTemplate,
      templateSent,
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

