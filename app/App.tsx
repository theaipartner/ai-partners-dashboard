"use client";

import { useState } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { ProfileSetup } from "@/components/tools/ProfileSetup";
import { VSLCreator } from "@/components/tools/VSLCreator";
import { OfferCreator } from "@/components/tools/OfferCreator";
import { OfferReview } from "@/components/tools/OfferReview";
import { LandingPageCopywriter } from "@/components/tools/LandingPageCopywriter";
import { ColdEmailReviewer } from "@/components/tools/ColdEmailReviewer";
import { EmailMarketing } from "@/components/tools/EmailMarketing";
import { SalesCallReviewer } from "@/components/tools/SalesCallReviewer";
import { SalesScriptCreation } from "@/components/tools/SalesScriptCreation";

type CurrentView = "dashboard" | "profile-setup" | "offer-creation" | "offer-review" | "landing-page" | "vsl-creator" | "cold-email" | "email-marketing" | "sales-call" | "sales-script" | string;

export default function App() {
  const [currentView, setCurrentView] = useState<CurrentView>("dashboard");

  const handleToolSelect = (toolId: string) => {
    setCurrentView(toolId);
  };

  const handleBackToDashboard = () => {
    setCurrentView("dashboard");
  };

  const renderContent = () => {
    switch (currentView) {
      case "profile-setup":
        return <ProfileSetup onBack={handleBackToDashboard} />;
      case "offer-creation":
        return <OfferCreator onBack={handleBackToDashboard} />;
      case "offer-review":
        return <OfferReview onBack={handleBackToDashboard} />;
      case "landing-page":
        return <LandingPageCopywriter onBack={handleBackToDashboard} />;
      case "vsl-creator":
        return <VSLCreator onBack={handleBackToDashboard} />;
      case "cold-email":
        return <ColdEmailReviewer onBack={handleBackToDashboard} />;
      case "email-marketing":
        return <EmailMarketing onBack={handleBackToDashboard} />;
      case "sales-call":
        return <SalesCallReviewer onBack={handleBackToDashboard} />;
      case "sales-script":
        return <SalesScriptCreation onBack={handleBackToDashboard} />;
      default:
        return null;
    }
  };

  return (
    <div className="h-screen w-full">
      <DashboardLayout onToolSelect={handleToolSelect}>
        {renderContent()}
      </DashboardLayout>
    </div>
  );
}
