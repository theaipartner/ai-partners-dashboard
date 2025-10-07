"use client";

import { useState } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { VSLCreator } from "@/components/tools/VSLCreator";
import { OfferCreator } from "@/components/tools/OfferCreator";
import { ProfileSetup } from "@/components/tools/ProfileSetup";

type CurrentView = "dashboard" | "vsl-creator" | "offer-creation" | "profile-setup" | string;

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
      case "vsl-creator":
        return <VSLCreator onBack={handleBackToDashboard} />;
      case "offer-creation":
        return <OfferCreator onBack={handleBackToDashboard} />;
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
