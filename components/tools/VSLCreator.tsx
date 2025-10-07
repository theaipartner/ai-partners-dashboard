"use client";

import { useCallback, useState } from "react";
import { VSLChatKitPanel, type VSLAction } from "@/components/VSLChatKitPanel";
import { useColorScheme } from "@/hooks/useColorScheme";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Download, Save } from "lucide-react";

interface VSLCreatorProps {
  onBack?: () => void;
}

export function VSLCreator({ onBack }: VSLCreatorProps) {
  const { scheme, setScheme } = useColorScheme();
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [savedScripts, setSavedScripts] = useState<Map<string, VSLAction>>(new Map());

  const handleVSLAction = useCallback(async (action: VSLAction) => {
    if (process.env.NODE_ENV !== "production") {
      console.info("[VSLCreator] VSL action", action);
    }

    switch (action.type) {
      case "save_script":
        // Save script to local state or database
        setSavedScripts((prev) => new Map(prev).set(action.scriptId, action));
        console.log("Script saved:", action.scriptId);
        // TODO: Implement actual save to database
        break;
      
      case "export_script":
        // Export script as file
        const blob = new Blob([action.scriptContent], { type: "text/plain" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `vsl-script-${action.scriptId}.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        break;
    }
  }, []);

  const handleResponseEnd = useCallback(() => {
    if (process.env.NODE_ENV !== "production") {
      console.debug("[VSLCreator] response end");
    }
  }, []);

  const handleSaveDraft = useCallback(() => {
    // TODO: Implement save draft functionality
    console.log("Saving draft...");
  }, []);

  const handleExportScript = useCallback(() => {
    // TODO: Implement export functionality
    console.log("Exporting script...");
  }, []);

  return (
    <div className="flex h-full flex-col">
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
            <h1 className="text-2xl font-bold text-white">VSL Script Creator</h1>
            <p className="text-sm text-slate-400">Create compelling Video Sales Letter scripts</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleSaveDraft}
            className="border-slate-700 bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white"
          >
            <Save className="mr-2 h-4 w-4" />
            Save Draft
          </Button>
          <Button
            size="sm"
            onClick={handleExportScript}
            className="bg-blue-600 text-white hover:bg-blue-700"
          >
            <Download className="mr-2 h-4 w-4" />
            Export Script
          </Button>
        </div>
      </div>
      
      <div className="flex-1 overflow-hidden bg-slate-950">
        <div className="mx-auto h-full max-w-5xl p-6">
          <div className="h-full rounded-lg border border-slate-800 bg-slate-900 shadow-xl">
            <VSLChatKitPanel
              theme={scheme}
              onVSLAction={handleVSLAction}
              onResponseEnd={handleResponseEnd}
              onThemeRequest={setScheme}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
