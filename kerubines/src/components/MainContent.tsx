import React from "react";
import { StatsGrid } from "./StatsGrid";
import { ActivitySection } from "./ActivitySection";

interface MainContentProps {
  section: string;
}

export const MainContent: React.FC<MainContentProps> = ({ section }) => {
  return (
    <main className="main-content">
      <div className="content-wrapper">
        <div className="welcome-section">
          <h1 className="page-title">Bienvenido a Kerubines</h1>
          <p className="page-subtitle">
            Gestiona tu negocio de manera eficiente y moderna
          </p>
        </div>

        <StatsGrid />
        <ActivitySection />
      </div>
    </main>
  );
};
