"use client";

import { useState } from "react";
import { GenericChatKitPanel } from "@/components/GenericChatKitPanel";
import { useColorScheme } from "@/hooks/useColorScheme";
import { Button } from "@/components/ui/button";
import { ArrowLeft, CheckCircle, DollarSign, Shield, FileText } from "lucide-react";
import { OFFER_REVIEW_WORKFLOW_ID, OFFER_REVIEW_PLACEHOLDER } from "@/lib/offer-review-config";

interface OfferReviewProps {
  onBack?: () => void;
}

const TEMPLATES = [
  {
    id: "conversion-audit",
    title: "Conversion Audit",
    icon: CheckCircle,
    prompt: "I want you to audit my offer for conversion optimization.",
  },
  {
    id: "pricing-review",
    title: "Pricing Review",
    icon: DollarSign,
    prompt: "I want feedback on my offer pricing and positioning.",
  },
  {
    id: "risk-reversal",
    title: "Risk Reversal",
    icon: Shield,
    prompt: "I want help improving my guarantee and risk reversal strategy.",
  },
  {
    id: "custom",
    title: "General Review",
    icon: FileText,
    prompt: "I want general feedback on my offer structure and messaging.",
  },
];

export function OfferReview({ onBack }: OfferReviewProps) {
  const { scheme, setScheme } = useColorScheme();
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);
  const [showChat, setShowChat] = useState(false);

  const handleTemplateSelect = (templateId: string, prompt: string) => {
    setSelectedTemplate(prompt);
    setShowChat(true);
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
            <Button variant="ghost" size="sm" onClick={onBack} className="text-slate-400 hover:bg-slate-800 hover:text-white">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Dashboard
            </Button>
          )}
          {showChat && (
            <Button variant="ghost" size="sm" onClick={handleBackToTemplates} className="text-slate-400 hover:bg-slate-800 hover:text-white">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Templates
            </Button>
          )}
          <div>
            <h1 className="text-2xl font-bold text-white">Offer Review</h1>
            <p className="text-sm text-slate-400">Get expert feedback on your offers</p>
          </div>
        </div>
      </div>
      
      <div className="flex-1 overflow-hidden bg-slate-950">
        {!showChat ? (
          <div className="flex h-full items-center justify-center p-6">
            <div className="w-full max-w-4xl space-y-8">
              <div className="text-center">
                <h2 className="text-4xl font-bold text-white mb-3">Welcome to Offer Review</h2>
                <p className="text-lg text-slate-400">
                  I&apos;m here to help you optimize your offer for maximum conversions
                </p>
              </div>

              <div className="flex items-center justify-center gap-4">
                {TEMPLATES.map((template) => {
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
          <div className="mx-auto h-full max-w-5xl p-6">
            <div className="h-full rounded-lg border border-slate-800 bg-slate-900 shadow-xl">
              <GenericChatKitPanel
                theme={scheme}
                workflowId={OFFER_REVIEW_WORKFLOW_ID}
                placeholder={OFFER_REVIEW_PLACEHOLDER}
                selectedTemplate={selectedTemplate}
                onThemeRequest={setScheme}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

