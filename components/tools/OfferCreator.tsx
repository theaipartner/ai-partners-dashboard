"use client";

import { useCallback, useState } from "react";
import { OfferCreatorChatKitPanel, type OfferAction } from "@/components/OfferCreatorChatKitPanel";
import { useColorScheme } from "@/hooks/useColorScheme";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Download, Save } from "lucide-react";

interface OfferCreatorProps {
  onBack?: () => void;
}

export function OfferCreator({ onBack }: OfferCreatorProps) {
  const { scheme, setScheme } = useColorScheme();
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [savedOffers, setSavedOffers] = useState<Map<string, OfferAction>>(new Map());

  const handleOfferAction = useCallback(async (action: OfferAction) => {
    if (process.env.NODE_ENV !== "production") {
      console.info("[OfferCreator] Offer action", action);
    }

    switch (action.type) {
      case "save_offer":
        // Save offer to local state or database
        setSavedOffers((prev) => new Map(prev).set(action.offerId, action));
        console.log("Offer saved:", action.offerId);
        // TODO: Implement actual save to database
        break;
      
      case "export_offer":
        // Export offer as file
        const blob = new Blob([action.offerContent], { type: "text/plain" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `offer-${action.offerId}.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        break;
    }
  }, []);

  const handleResponseEnd = useCallback(() => {
    if (process.env.NODE_ENV !== "production") {
      console.debug("[OfferCreator] response end");
    }
  }, []);

  const handleSaveDraft = useCallback(() => {
    // TODO: Implement save draft functionality
    console.log("Saving draft...");
  }, []);

  const handleExportOffer = useCallback(() => {
    // TODO: Implement export functionality
    console.log("Exporting offer...");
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
            <h1 className="text-2xl font-bold text-white">Offer Creator</h1>
            <p className="text-sm text-slate-400">Create irresistible offers that convert</p>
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
            onClick={handleExportOffer}
            className="bg-blue-600 text-white hover:bg-blue-700"
          >
            <Download className="mr-2 h-4 w-4" />
            Export Offer
          </Button>
        </div>
      </div>
      
      <div className="flex-1 overflow-hidden bg-slate-950">
        <div className="mx-auto h-full max-w-5xl p-6">
          <div className="h-full rounded-lg border border-slate-800 bg-slate-900 shadow-xl">
            <OfferCreatorChatKitPanel
              theme={scheme}
              onOfferAction={handleOfferAction}
              onResponseEnd={handleResponseEnd}
              onThemeRequest={setScheme}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

