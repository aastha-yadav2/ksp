export interface Case {
  id: string;
  title: string;
  status: "ACTIVE" | "UNDER_REVIEW" | "CLOSED";
  priority: "CRITICAL" | "HIGH" | "MEDIUM" | "LOW";
  district: string;
  summary: string;
  dateOpened: string;
  leadInvestigator: string;
  evidenceCount: number;
  suspectsCount: number;
}

export type NodeType = "suspect" | "vehicle" | "account" | "location";
export type NodeStatus = "WANTED" | "SURVEILLANCE" | "UNVERIFIED" | "SEIZED" | "FROZEN" | "MONITORED" | "NORMAL";

export interface IntelligenceNode {
  id: string;
  label: string;
  type: NodeType;
  status: NodeStatus;
  district: string;
  details: string;
}

export interface IntelligenceLink {
  id: string;
  source: string; // Node ID
  target: string; // Node ID
  relation: string;
  confidence: number; // 0 - 100
  type: "communication" | "financial" | "movement" | "operational";
}

export interface IntelligenceAlert {
  id: string;
  type: "CRITICAL" | "WARNING" | "INFO";
  title: string;
  district: string;
  message: string;
  timestamp: string;
}

export interface DistrictAnalytic {
  district: string;
  activeCases: number;
  intelligenceAlerts: number;
  riskIndex: "HIGH" | "MEDIUM" | "LOW";
  dominantCrime: string;
}

export interface CaseNote {
  id: string;
  caseId: string;
  author: string;
  content: string;
  date: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export interface InferredLink {
  sourceId: string;
  targetId: string;
  sourceLabel: string;
  targetLabel: string;
  relation: string;
  confidence: number;
  explanation: string;
  recommendedAction: string;
}

export interface DeepAnalysisResult {
  inferredLinks: InferredLink[];
  caseAssessment: string;
}
