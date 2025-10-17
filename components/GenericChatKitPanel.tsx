"use client";

import { useCallback, useState, useEffect, useRef } from "react";
import { ChatKit, useChatKit } from "@openai/chatkit-react";
import { CREATE_SESSION_ENDPOINT } from "@/lib/config";
import type { ColorScheme } from "@/hooks/useColorScheme";
import { createClient } from "@/lib/supabase/client";
import { ErrorOverlay } from "./ErrorOverlay";

type GenericChatKitPanelProps = {
  theme: ColorScheme;
  workflowId: string;
  placeholder: string;
  selectedTemplate: string | null;
  onThemeRequest: (scheme: ColorScheme) => void;
};

type ErrorState = {
  script: string | null;
  session: string | null;
  integration: string | null;
  retryable: boolean;
};

const isDev = process.env.NODE_ENV !== "production";
const isBrowser = typeof window !== "undefined";

const createInitialErrors = (): ErrorState => ({
  script: null,
  session: null,
  integration: null,
  retryable: false,
});

export function GenericChatKitPanel({
  theme,
  workflowId,
  placeholder,
  selectedTemplate,
  onThemeRequest,
}: GenericChatKitPanelProps) {
  const [templateSent, setTemplateSent] = useState(false);
  const supabase = createClient();
  const [errors, setErrors] = useState<ErrorState>(() => createInitialErrors());
  const [isInitializingSession, setIsInitializingSession] = useState(true);
  const isMountedRef = useRef(true);
  const [scriptStatus, setScriptStatus] = useState<
    "pending" | "ready" | "error"
  >(() =>
    isBrowser && window.customElements?.get("openai-chatkit")
      ? "ready"
      : "pending"
  );
  const [widgetInstanceKey, setWidgetInstanceKey] = useState(0);

  const setErrorState = useCallback((updates: Partial<ErrorState>) => {
    setErrors((current) => ({ ...current, ...updates }));
  }, []);

  useEffect(() => {
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  useEffect(() => {
    if (!isBrowser) {
      return;
    }

    let timeoutId: number | undefined;

    const handleLoaded = () => {
      if (!isMountedRef.current) {
        return;
      }
      setScriptStatus("ready");
      setErrorState({ script: null });
    };

    const handleError = (event: Event) => {
      console.error("Failed to load chatkit.js", event);
      if (!isMountedRef.current) {
        return;
      }
      setScriptStatus("error");
      const detail = (event as CustomEvent<unknown>)?.detail ?? "unknown error";
      setErrorState({ script: `Error: ${detail}`, retryable: false });
      setIsInitializingSession(false);
    };

    window.addEventListener("chatkit-script-loaded", handleLoaded);
    window.addEventListener(
      "chatkit-script-error",
      handleError as EventListener
    );

    if (window.customElements?.get("openai-chatkit")) {
      handleLoaded();
    } else if (scriptStatus === "pending") {
      timeoutId = window.setTimeout(() => {
        if (!window.customElements?.get("openai-chatkit")) {
          handleError(
            new CustomEvent("chatkit-script-error", {
              detail:
                "ChatKit web component is unavailable. Verify that the script URL is reachable.",
            })
          );
        }
      }, 5000);
    }

    return () => {
      window.removeEventListener("chatkit-script-loaded", handleLoaded);
      window.removeEventListener(
        "chatkit-script-error",
        handleError as EventListener
      );
      if (timeoutId) {
        window.clearTimeout(timeoutId);
      }
    };
  }, [scriptStatus, setErrorState]);

  const isWorkflowConfigured = Boolean(
    workflowId && !workflowId.startsWith("wf_replace")
  );

  useEffect(() => {
    if (!isWorkflowConfigured && isMountedRef.current) {
      setErrorState({
        session: "Workflow ID not configured for this tool.",
        retryable: false,
      });
      setIsInitializingSession(false);
    }
  }, [isWorkflowConfigured, setErrorState]);

  const handleResetChat = useCallback(() => {
    setTemplateSent(false);
    if (isBrowser) {
      setScriptStatus(
        window.customElements?.get("openai-chatkit") ? "ready" : "pending"
      );
    }
    setIsInitializingSession(true);
    setErrors(createInitialErrors());
    setWidgetInstanceKey((prev) => prev + 1);
  }, []);

  const getClientSecret = useCallback(
    async (currentSecret: string | null) => {
      console.info("[GenericChatKitPanel] getClientSecret invoked", {
        currentSecretPresent: Boolean(currentSecret),
        workflowId,
        endpoint: CREATE_SESSION_ENDPOINT,
        environment: process.env.NODE_ENV,
      });

      if (!isWorkflowConfigured) {
        const detail = "Workflow ID not configured for this tool.";
        if (isMountedRef.current) {
          setErrorState({ session: detail, retryable: false });
          setIsInitializingSession(false);
        }
        throw new Error(detail);
      }

      if (isMountedRef.current) {
        if (!currentSecret) {
          setIsInitializingSession(true);
        }
        setErrorState({ session: null, integration: null, retryable: false });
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

        const raw = await response.text();

        console.info("[GenericChatKitPanel] createSession response", {
          status: response.status,
          ok: response.ok,
          bodyPreview: raw.slice(0, 200),
        });

        let data: Record<string, unknown> = {};
        if (raw) {
          try {
            data = JSON.parse(raw) as Record<string, unknown>;
          } catch (parseError) {
            console.error(
              "Failed to parse create-session response",
              parseError
            );
          }
        }

        if (!response.ok) {
          const detail = extractErrorDetail(data, response.statusText);
          console.error("Create session request failed", {
            status: response.status,
            body: data,
          });
          throw new Error(detail);
        }

        const clientSecret = data?.client_secret as string | undefined;
        if (!clientSecret) {
          throw new Error("Missing client secret in response");
        }

        if (isMountedRef.current) {
          setErrorState({ session: null, integration: null });
        }

        return clientSecret;
      } catch (error) {
        console.error("Failed to create ChatKit session", error);
        const detail =
          error instanceof Error
            ? error.message
            : "Unable to start ChatKit session.";
        if (isMountedRef.current) {
          setErrorState({ session: detail, retryable: true });
        }
        throw error instanceof Error ? error : new Error(detail);
      } finally {
        if (isMountedRef.current && !currentSecret) {
          setIsInitializingSession(false);
        }
      }
    },
    [isWorkflowConfigured, workflowId, setErrorState, supabase]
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
          if (isDev) {
            console.debug("[GenericChatKitPanel] switch_theme", requested);
          }
          onThemeRequest(requested);
          return { success: true };
        }
        return { success: false };
      }
      return { success: false };
    },
    onResponseStart: () => {
      setErrorState({ integration: null, retryable: false });
    },
    onError: ({ error }: { error: unknown }) => {
      console.error("ChatKit error", error);
      const errorMessage = error instanceof Error ? error.message : "ChatKit encountered an error";
      setErrorState({ 
        integration: `Chat error: ${errorMessage}`, 
        retryable: true 
      });
    },
  });

  // Hide loading once control is available or after 3s timeout
  useEffect(() => {
    if (!isInitializingSession) return;

    if (chatkit.control) {
      console.info("[GenericChatKitPanel] ChatKit control ready");
      setIsInitializingSession(false);
      return;
    }

    const safetyTimeout = setTimeout(() => {
      console.warn("[GenericChatKitPanel] Safety timeout - forcing initialization complete");
      if (isMountedRef.current) {
        setIsInitializingSession(false);
      }
    }, 3000);

    return () => clearTimeout(safetyTimeout);
  }, [chatkit.control, isInitializingSession]);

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

  const activeError = errors.session ?? errors.integration;
  const blockingError = errors.script ?? activeError;

  console.debug("[GenericChatKitPanel] render state", {
    isInitializingSession,
    hasControl: Boolean(chatkit.control),
    scriptStatus,
    hasError: Boolean(blockingError),
    errors,
    workflowId,
  });

  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden rounded-lg bg-white shadow-sm transition-colors dark:bg-slate-900">
      <ChatKit
        key={widgetInstanceKey}
        control={chatkit.control}
        className={
          blockingError || isInitializingSession
            ? "pointer-events-none opacity-0"
            : "block h-full w-full"
        }
      />
      <ErrorOverlay
        error={blockingError}
        fallbackMessage={
          blockingError || !isInitializingSession
            ? null
            : "Loading assistant session..."
        }
        onRetry={blockingError && errors.retryable ? handleResetChat : null}
        retryLabel="Restart chat"
      />
    </div>
  );
}

function extractErrorDetail(
  payload: Record<string, unknown> | undefined,
  fallback: string
): string {
  if (!payload) {
    return fallback;
  }

  const error = payload.error;
  if (typeof error === "string") {
    return error;
  }

  if (
    error &&
    typeof error === "object" &&
    "message" in error &&
    typeof (error as { message?: unknown }).message === "string"
  ) {
    return (error as { message: string }).message;
  }

  const details = payload.details;
  if (typeof details === "string") {
    return details;
  }

  if (details && typeof details === "object" && "error" in details) {
    const nestedError = (details as { error?: unknown }).error;
    if (typeof nestedError === "string") {
      return nestedError;
    }
    if (
      nestedError &&
      typeof nestedError === "object" &&
      "message" in nestedError &&
      typeof (nestedError as { message?: unknown }).message === "string"
    ) {
      return (nestedError as { message: string }).message;
    }
  }

  if (typeof payload.message === "string") {
    return payload.message;
  }

  return fallback;
}

