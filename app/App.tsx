"use client";

import { useState } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { VSLCreator } from "@/components/tools/VSLCreator";

type CurrentView = "dashboard" | "vsl-creator" | string;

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
      case "vsl-creator":
        return <VSLCreator onBack={handleBackToDashboard} />;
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
