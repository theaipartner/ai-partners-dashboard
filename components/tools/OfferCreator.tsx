"use client";

import { useCallback, useState } from "react";
import { OfferCreatorChatKitPanel, type OfferAction } from "@/components/OfferCreatorChatKitPanel";
import { useColorScheme } from "@/hooks/useColorScheme";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Download, Save, Sparkles, GraduationCap, Users, FileText } from "lucide-react";

interface OfferCreatorProps {
  onBack?: () => void;
}

const OFFER_TEMPLATES = [
  {
    id: "high-ticket-service",
    title: "High-Ticket Service",
    icon: Sparkles,
    prompt: "I want to create a high-ticket service offer (coaching, consulting, or done-for-you service).",
  },
  {
    id: "course-program",
    title: "Course/Program",
    icon: GraduationCap,
    prompt: "I want to create an offer for an online course or training program.",
  },
  {
    id: "done-with-you",
    title: "Done-With-You",
    icon: Users,
    prompt: "I want to create a done-with-you offer where I guide clients through implementation.",
  },
  {
    id: "custom",
    title: "Start from Scratch",
    icon: FileText,
    prompt: "I want to create a custom offer from scratch. Let's start with the basics.",
  },
];

export function OfferCreator({ onBack }: OfferCreatorProps) {
  const { scheme, setScheme } = useColorScheme();
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [savedOffers, setSavedOffers] = useState<Map<string, OfferAction>>(new Map());
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);
  const [showChat, setShowChat] = useState(false);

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

  const handleTemplateSelect = (templateId: string, prompt: string) => {
    setSelectedTemplate(templateId);
    setShowChat(true);
    // The chat will open and we'll send the template prompt
  };

  const handleBackToTemplates = () => {
    setShowChat(false);
    setSelectedTemplate(null);
  };

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900 px-6 py-4">
        <div className="flex items-center gap-4">
          {onBack && !showChat && (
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
          {showChat && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleBackToTemplates}
              className="text-slate-400 hover:bg-slate-800 hover:text-white"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Templates
            </Button>
          )}
          <div>
            <h1 className="text-2xl font-bold text-white">Offer Creator</h1>
            <p className="text-sm text-slate-400">Create irresistible offers that convert</p>
          </div>
        </div>
        
        {showChat && (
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
        )}
      </div>
      
      <div className="flex-1 overflow-hidden bg-slate-950">
        {!showChat ? (
          /* Template Selection Screen */
          <div className="flex h-full items-center justify-center p-6">
            <div className="w-full max-w-4xl space-y-8">
              {/* Centered Welcome Text */}
              <div className="text-center">
                <h2 className="text-4xl font-bold text-white mb-3">Welcome to Offer Creator</h2>
                <p className="text-lg text-slate-400">
                  I'm here to help you create an offer that your prospects can't refuse
                </p>
              </div>

              {/* Template Buttons - Horizontally Stacked */}
              <div className="flex items-center justify-center gap-4">
                {OFFER_TEMPLATES.map((template) => {
                  const Icon = template.icon;
                  return (
                    <button
                      key={template.id}
                      onClick={() => handleTemplateSelect(template.id, template.prompt)}
                      className="group flex flex-col items-center gap-3 rounded-lg border-2 border-slate-700 bg-slate-800 px-6 py-8 transition-all hover:border-blue-500 hover:bg-slate-750"
                    >
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-600/10 text-blue-500 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                        <Icon className="h-6 w-6" />
                      </div>
                      <span className="text-sm font-medium text-white">{template.title}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        ) : (
          /* Chat Interface */
          <div className="mx-auto h-full max-w-5xl p-6">
            <div className="h-full rounded-lg border border-slate-800 bg-slate-900 shadow-xl">
              <OfferCreatorChatKitPanel
                theme={scheme}
                onOfferAction={handleOfferAction}
                onResponseEnd={handleResponseEnd}
                onThemeRequest={setScheme}
                selectedTemplate={selectedTemplate}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

