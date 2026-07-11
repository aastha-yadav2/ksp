import React from "react";
import { CaseIntelligenceProvider, useCaseIntelligence } from "./contexts/CaseIntelligenceContext";
import { useClock } from "./hooks/useClock";

import LandingPage from "./components/LandingPage";
import LoginPage from "./components/LoginPage";
import MainSearchConsole from "./components/MainSearchConsole";
import AnalyticsDashboard from "./components/AnalyticsDashboard";
import OffendersList from "./components/OffendersList";
import ReportsGenerator from "./components/ReportsGenerator";

import Header from "./components/layout/Header";
import TacticalSidebar from "./components/layout/TacticalSidebar";

import DashboardHub from "./pages/DashboardHub";
import AICopilotPortal from "./pages/AICopilotPortal";
import CaseDossiers from "./pages/CaseDossiers";
import RelationshipMap from "./pages/RelationshipMap";
import SystemSettingsPage from "./pages/SystemSettingsPage";

import { Activity } from "lucide-react";

function AppContent() {
  const {
    loading,
    currentScreen,
    userSession,
    hasSearched,
    activeTab,
    cases,
    alerts,
    districtAnalytics,
    nodes,
    activeCaseId,
    login,
    setScreen,
    setSearched,
    setActiveTab,
    setLastSearchQuery,
    sendChatMessage,
    setActiveCaseId
  } = useCaseIntelligence();

  const currentTime = useClock();

  // 1. LOADING SCREEN
  if (loading) {
    return (
      <div className="min-h-screen bg-bento-bg text-zinc-400 flex flex-col items-center justify-center font-mono">
        <Activity className="h-10 w-10 text-blue-500 animate-spin mb-4" />
        <div className="text-sm uppercase tracking-wider">KSP IntelliCrime AI Booting...</div>
        <div className="text-xs text-zinc-600 mt-2">Connecting to secure state operations database</div>
      </div>
    );
  }

  // 2. LANDING SCREEN
  if (currentScreen === "landing" && !userSession) {
    return (
      <LandingPage
        onLaunch={() => setScreen("login")}
        onViewDemo={() => {
          login("yadavaastha00@gmail.com");
        }}
      />
    );
  }

  // 3. LOGIN SCREEN
  if (currentScreen === "login" && !userSession) {
    return (
      <LoginPage
        onLoginSuccess={(email) => {
          login(email);
        }}
        onBackToLanding={() => setScreen("landing")}
      />
    );
  }

  // 4. MAIN SEARCH CONSOLE (PRE-SEARCH GREETING)
  if (userSession && !hasSearched) {
    return (
      <MainSearchConsole
        cases={cases}
        alerts={alerts}
        currentUserEmail={userSession.email}
        currentTime={currentTime}
        onLaunchWorkspace={(tab, query, caseId) => {
          setSearched(true);
          setActiveTab(tab);
          if (query) {
            setLastSearchQuery(query);
            sendChatMessage(query);
          }
          if (caseId) {
            setActiveCaseId(caseId);
          }
        }}
      />
    );
  }

  // 5. WORKSPACE HUB (CORE SECURITY CONSOLE)
  return (
    <div className="min-h-screen bg-bento-bg text-zinc-300 font-sans antialiased overflow-x-hidden selection:bg-blue-600 selection:text-white flex flex-col">
      
      {/* Top Decoupled Security Command Header */}
      <Header />

      {/* Main Workspace Frame with Sidebar Navigation */}
      <div className="flex flex-1 min-h-[calc(100vh-3.5rem)]">
        
        {/* Tactical Sidebar Navigation */}
        <TacticalSidebar />

        {/* Dynamic Center Canvas */}
        <div className="flex-1 bg-bento-bg overflow-x-hidden flex flex-col p-4 lg:p-6">
          
          {activeTab === "dashboard" && <DashboardHub />}

          {activeTab === "ai-assistant" && <AICopilotPortal />}

          {activeTab === "cases" && <CaseDossiers />}

          {activeTab === "network" && <RelationshipMap />}

          {activeTab === "analytics" && (
            <div className="space-y-4 animate-fadeIn" id="full-analytics-view">
              <AnalyticsDashboard analytics={districtAnalytics} />
            </div>
          )}

          {activeTab === "offenders" && (
            <div className="space-y-4 animate-fadeIn" id="full-offenders-view">
              <OffendersList nodes={nodes} />
            </div>
          )}

          {activeTab === "reports" && (
            <div className="space-y-4 animate-fadeIn" id="full-reports-view">
              <ReportsGenerator
                cases={cases}
                alerts={alerts}
                analytics={districtAnalytics}
                activeCaseId={activeCaseId}
              />
            </div>
          )}

          {activeTab === "settings" && <SystemSettingsPage />}

        </div>

      </div>

      {/* Corporate watermark footer */}
      <footer className="bg-bento-card border-t border-bento-border py-4 text-center text-[10px] text-slate-500 font-mono uppercase tracking-wider shrink-0">
        <span>Karnataka State Police Intelligence Wing • Internal Security Division © 2026</span>
      </footer>

    </div>
  );
}

export default function App() {
  return (
    <CaseIntelligenceProvider>
      <AppContent />
    </CaseIntelligenceProvider>
  );
}
