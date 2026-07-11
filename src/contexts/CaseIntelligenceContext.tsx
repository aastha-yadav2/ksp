import React, { createContext, useContext, useState, useEffect } from "react";
import { 
  IntelligenceNode, IntelligenceLink, IntelligenceAlert, 
  DistrictAnalytic, CaseNote, ChatMessage, InferredLink 
} from "../types";
import { api, EnrichedCase } from "../services/api";

interface CaseIntelligenceContextType {
  // Session & Routing
  userSession: { email: string } | null;
  currentScreen: "landing" | "login" | "workspace";
  hasSearched: boolean;
  activeTab: string;
  isSidebarCollapsed: boolean;
  lastSearchQuery: string;
  copilotLanguage: "en" | "kn";
  
  // Database States
  cases: EnrichedCase[];
  nodes: IntelligenceNode[];
  links: IntelligenceLink[];
  alerts: IntelligenceAlert[];
  districtAnalytics: DistrictAnalytic[];
  notes: CaseNote[];
  
  // Selection
  activeCaseId: string;
  selectedDistrict: string | null;
  
  // AI States
  inferredLinks: InferredLink[];
  aiAssessment: string | null;
  
  // Loading flags
  loading: boolean;
  aiDiscoveryLoading: boolean;
  chatLoading: boolean;
  chatHistory: ChatMessage[];
  
  // Actions
  login: (email: string) => void;
  logout: () => void;
  setScreen: (screen: "landing" | "login" | "workspace") => void;
  setSearched: (searched: boolean) => void;
  setActiveTab: (tab: string) => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
  setActiveCaseId: (caseId: string) => void;
  setSelectedDistrict: (district: string | null) => void;
  setCopilotLanguage: (lang: "en" | "kn") => void;
  setLastSearchQuery: (query: string) => void;
  
  // Database Actions
  refreshAllData: () => Promise<void>;
  addNode: (node: Omit<IntelligenceNode, "id">) => Promise<void>;
  addLink: (link: Omit<IntelligenceLink, "id">) => Promise<void>;
  addNote: (content: string) => Promise<void>;
  sendChatMessage: (content: string) => Promise<void>;
  triggerAIDiscovery: () => Promise<void>;
}

const CaseIntelligenceContext = createContext<CaseIntelligenceContextType | undefined>(undefined);

export const useCaseIntelligence = () => {
  const context = useContext(CaseIntelligenceContext);
  if (!context) {
    throw new Error("useCaseIntelligence must be used within a CaseIntelligenceProvider");
  }
  return context;
};

export const CaseIntelligenceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Navigation and Auth states
  const [userSession, setUserSession] = useState<{ email: string } | null>(null);
  const [currentScreen, setCurrentScreen] = useState<"landing" | "login" | "workspace">("landing");
  const [hasSearched, setHasSearched] = useState(false);
  const [activeTab, setActiveTab] = useState<string>("dashboard");
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [lastSearchQuery, setLastSearchQuery] = useState("");

  // Core Database States
  const [cases, setCases] = useState<EnrichedCase[]>([]);
  const [nodes, setNodes] = useState<IntelligenceNode[]>([]);
  const [links, setLinks] = useState<IntelligenceLink[]>([]);
  const [alerts, setAlerts] = useState<IntelligenceAlert[]>([]);
  const [districtAnalytics, setDistrictAnalytics] = useState<DistrictAnalytic[]>([]);
  const [notes, setNotes] = useState<CaseNote[]>([]);

  // Selection states
  const [activeCaseId, setActiveCaseId] = useState<string>("KSP-2026-089A");
  const [selectedDistrict, setSelectedDistrict] = useState<string | null>(null);

  // AI-Inferred link overlays
  const [inferredLinks, setInferredLinks] = useState<InferredLink[]>([]);
  const [aiAssessment, setAiAssessment] = useState<string | null>(null);

  // Loading & interactive states
  const [loading, setLoading] = useState(true);
  const [aiDiscoveryLoading, setAiDiscoveryLoading] = useState(false);
  const [chatLoading, setChatLoading] = useState(false);
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);

  // Language state for AI Copilot Tab
  const [copilotLanguage, setCopilotLanguage] = useState<"en" | "kn">("en");

  const refreshAllData = async () => {
    try {
      setLoading(true);
      const data = await api.fetchAllData();
      setCases(data.cases);
      setNodes(data.nodes);
      setLinks(data.links);
      setAlerts(data.alerts);
      setDistrictAnalytics(data.districtAnalytics);
      setNotes(data.notes);
    } catch (err) {
      console.error("Data Fetch Error:", err);
      // Inline offline seed fallback
      const fallbackCases: EnrichedCase[] = [
        {
          id: "KSP-2026-089A",
          title: "Operation Sandalwood Syndicate",
          status: "ACTIVE",
          priority: "CRITICAL",
          district: "Bengaluru City & Mysuru",
          summary: "Investigation into an inter-district organized syndicate smuggling premium red sandalwood and laundering proceeds through shell technology firms in JP Nagar, Bengaluru.",
          dateOpened: "2026-05-12",
          leadInvestigator: "DCP M. N. Shanthakumar, IPS",
          evidenceCount: 18,
          suspectsCount: 4,
          actsSections: "Sec 379 IPC, Sec 80/82 Karnataka Forest Act, Sec 66D IT Act.",
          victims: ["Forest Lands", "Public Exchequer"],
          accused: ["Ramesh 'Sandal' Gowda", "Vijay 'Tech' Shetty", "Farhan Al-Habshi"],
          timeline: [
            { date: "2026-05-12", title: "Dossier Opened", detail: "Case registered following checkpoint felling alerts.", officer: "DCP M. N. Shanthakumar" }
          ],
          evidence: [
            { id: "EVID-01", name: "KA-09-MC-8821 truck", type: "Vehicle", status: "SEIZED" }
          ],
          aiSummary: "Organized pipeline smuggling logs across Mysuru boundaries and using corporate bank wires to clean revenue streams.",
          suggestedLeads: ["Enforce checkpost scanning", "Audit JP Nagar leases"]
        }
      ];
      setCases(fallbackCases);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshAllData();
  }, []);

  const login = (email: string) => {
    setUserSession({ email });
    setCurrentScreen("workspace");
    setHasSearched(false);
  };

  const logout = () => {
    setUserSession(null);
    setCurrentScreen("landing");
    setHasSearched(false);
  };

  const addNode = async (newNode: Omit<IntelligenceNode, "id">) => {
    try {
      const addedNode = await api.addNode(newNode);
      setNodes(prev => [...prev, addedNode]);
      
      const logAlert: IntelligenceAlert = {
        id: `alt-${Date.now()}`,
        type: "INFO",
        title: "New Asset Registered",
        district: newNode.district,
        message: `Registered ${newNode.type.toUpperCase()}: ${newNode.label} under surveillance registry.`,
        timestamp: "Just now"
      };
      setAlerts(prev => [logAlert, ...prev]);
    } catch (err) {
      console.error(err);
    }
  };

  const addLink = async (newLink: Omit<IntelligenceLink, "id">) => {
    try {
      const addedLink = await api.addLink(newLink);
      setLinks(prev => [...prev, addedLink]);

      const linkAlert: IntelligenceAlert = {
        id: `alt-${Date.now()}`,
        type: "WARNING",
        title: "Relationship Indexed",
        district: "Bengaluru City",
        message: `Cross-correlation linked: ${newLink.source} ↔ ${newLink.target}`,
        timestamp: "Just now"
      };
      setAlerts(prev => [linkAlert, ...prev]);
    } catch (err) {
      console.error(err);
    }
  };

  const addNote = async (content: string) => {
    try {
      const addedNote = await api.addNote(activeCaseId, "DCP Operations", content);
      setNotes(prev => [...prev, addedNote]);
    } catch (err) {
      console.error(err);
    }
  };

  const sendChatMessage = async (content: string) => {
    try {
      setChatLoading(true);
      const userMsg: ChatMessage = {
        id: `msg-${Date.now()}`,
        role: "user",
        content,
        timestamp: new Date()
      };
      
      // Update chat history local state first
      let currentChatHistory: ChatMessage[] = [];
      setChatHistory(prev => {
        currentChatHistory = [...prev, userMsg];
        return currentChatHistory;
      });

      // Request API with correct up-to-date messages
      const data = await api.sendChatMessage(
        activeCaseId,
        [...chatHistory, userMsg].map(m => ({ role: m.role, content: m.content }))
      );

      const assistantMsg: ChatMessage = {
        id: `msg-${Date.now() + 1}`,
        role: "assistant",
        content: data.text,
        timestamp: new Date()
      };
      setChatHistory(prev => [...prev, assistantMsg]);
    } catch (err: any) {
      console.error(err);
      setChatHistory(prev => [
        ...prev,
        {
          id: `msg-err-${Date.now()}`,
          role: "assistant",
          content: `⚠️ **Intelligence Connection Failure**: ${err.message || "Failed to reach security servers. Ensure your Gemini Secrets key is configured."}`,
          timestamp: new Date()
        }
      ]);
    } finally {
      setChatLoading(false);
    }
  };

  const triggerAIDiscovery = async () => {
    try {
      setAiDiscoveryLoading(true);
      const data = await api.triggerAIDiscovery();
      setInferredLinks(data.inferredLinks || []);
      setAiAssessment(data.caseAssessment || null);

      const aiNoteText = `[AI System Insight] Completed Deep Link Discovery. Detected ${data.inferredLinks?.length || 0} potential hidden links. Key Threat Assessment: ${data.caseAssessment?.substring(0, 100)}...`;
      await addNote(aiNoteText);
    } catch (err: any) {
      console.error(err);
      alert(`AI Deep Link Discovery Failed: ${err.message || "Ensure server is configured with a valid GEMINI_API_KEY."}`);
    } finally {
      setAiDiscoveryLoading(false);
    }
  };

  return (
    <CaseIntelligenceContext.Provider value={{
      userSession,
      currentScreen,
      hasSearched,
      activeTab,
      isSidebarCollapsed,
      lastSearchQuery,
      copilotLanguage,
      cases,
      nodes,
      links,
      alerts,
      districtAnalytics,
      notes,
      activeCaseId,
      selectedDistrict,
      inferredLinks,
      aiAssessment,
      loading,
      aiDiscoveryLoading,
      chatLoading,
      chatHistory,
      
      login,
      logout,
      setScreen: setCurrentScreen,
      setSearched: setHasSearched,
      setActiveTab,
      setSidebarCollapsed: setIsSidebarCollapsed,
      setActiveCaseId: (caseId) => {
        setActiveCaseId(caseId);
        setInferredLinks([]);
        setAiAssessment(null);
      },
      setSelectedDistrict,
      setCopilotLanguage,
      setLastSearchQuery,
      
      refreshAllData,
      addNode,
      addLink,
      addNote,
      sendChatMessage,
      triggerAIDiscovery
    }}>
      {children}
    </CaseIntelligenceContext.Provider>
  );
};
