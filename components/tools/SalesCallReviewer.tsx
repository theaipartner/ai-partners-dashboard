"use client";

import { useState } from "react";
import { GenericChatKitPanel } from "@/components/GenericChatKitPanel";
import { useColorScheme } from "@/hooks/useColorScheme";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Phone, TrendingUp, AlertCircle, FileText } from "lucide-react";
import { SALES_CALL_WORKFLOW_ID, SALES_CALL_PLACEHOLDER } from "@/lib/sales-call-config";

interface SalesCallReviewerProps {
  onBack?: () => void;
}

const TEMPLATES = [
  {
    id: "discovery-call",
    title: "Discovery Call",
    icon: Phone,
    prompt: "I want feedback on a discovery/qualification call transcript.",
  },
  {
    id: "demo-call",
    title: "Demo/Pitch Call",
    icon: TrendingUp,
    prompt: "I want feedback on a product demo or pitch call.",
  },
  {
    id: "objection-handling",
    title: "Objection Analysis",
    icon: AlertCircle,
    prompt: "I want analysis on how I handled objections in a sales call.",
  },
  {
    id: "custom",
    title: "General Review",
    icon: FileText,
    prompt: "I want general feedback on a sales call transcript.",
  },
];

export function SalesCallReviewer({ onBack }: SalesCallReviewerProps) {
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
            <h1 className="text-2xl font-bold text-white">Sales Call Reviewer</h1>
            <p className="text-sm text-slate-400">Get expert feedback on sales call transcripts</p>
          </div>
        </div>
      </div>
      
      <div className="flex-1 overflow-hidden bg-slate-950">
        {!showChat ? (
          <div className="flex h-full items-center justify-center p-6">
            <div className="w-full max-w-4xl space-y-8">
              <div className="text-center">
                <h2 className="text-4xl font-bold text-white mb-3">Welcome to Sales Call Reviewer</h2>
                <p className="text-lg text-slate-400">
                  I&apos;m here to help you analyze and improve your sales conversations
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
                workflowId={SALES_CALL_WORKFLOW_ID}
                placeholder={SALES_CALL_PLACEHOLDER}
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

