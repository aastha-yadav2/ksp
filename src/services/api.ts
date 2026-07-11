import { 
  Case, IntelligenceNode, IntelligenceLink, IntelligenceAlert, 
  DistrictAnalytic, CaseNote, ChatMessage, DeepAnalysisResult 
} from "../types";

export interface EnrichedCase extends Case {
  actsSections?: string;
  victims?: string[];
  accused?: string[];
  timeline?: { date: string; title: string; detail: string; officer: string }[];
  evidence?: { id: string; name: string; type: string; status: string }[];
  aiSummary?: string;
  suggestedLeads?: string[];
}

export const api = {
  async fetchAllData(): Promise<{
    cases: EnrichedCase[];
    nodes: IntelligenceNode[];
    links: IntelligenceLink[];
    alerts: IntelligenceAlert[];
    districtAnalytics: DistrictAnalytic[];
    notes: CaseNote[];
  }> {
    const res = await fetch("/api/cases");
    if (!res.ok) throw new Error("Failed to contact intelligence database.");
    const data = await res.json();
    
    // Enrich cases data for high-end Case Details
    const enrichedCases = data.cases.map((c: Case): EnrichedCase => {
      if (c.id === "KSP-2026-089A") {
        return {
          ...c,
          actsSections: "Sec 379 IPC (Theft), Sec 80/82 Karnataka Forest Act (Illegal Sandalwood transit), Sec 66D IT Act (Computer-related fraud for invoice manipulation), Sec 3/4 Prevention of Money Laundering Act (PMLA).",
          victims: ["State Forest Reserve Lands", "State Forest Department", "Karnataka Public Treasury"],
          accused: ["Ramesh 'Sandal' Gowda", "Vijay 'Tech' Shetty", "Farhan Al-Habshi"],
          timeline: [
            { date: "2026-05-12", title: "Dossier Opened", detail: "Case registered following physical surveillance reports from Chamarajanagar border checkpoints regarding illicit wood hauling.", officer: "DCP M. N. Shanthakumar, IPS" },
            { date: "2026-05-24", title: "Checkpost Intercept", detail: "Mahindra pickup KA-09-MC-8821 seized near Maddur checkpoint with 800kg polished sandalwood logs.", officer: "Inspector Satish Gowda, CCB" },
            { date: "2026-06-15", title: "Bank Activity Flagged", detail: "Corporate account HDFC-992102-MYS linked to Vriksha Exports flagged by FIU for suspicious cash transactions.", officer: "ACP Rajeshwari Patil, KSP" },
            { date: "2026-07-02", title: "GPS Correlation Map", detail: "GPS log history traces vehicle drops at safehouse warehouse in JP Nagar 3rd Phase vicinities.", officer: "DCP M. N. Shanthakumar, IPS" }
          ],
          evidence: [
            { id: "EVID-01", name: "KA-09-MC-8821 Mahindra Truck", type: "Vehicle Seizure", status: "PHYSICAL CUSTODY" },
            { id: "EVID-02", name: "HDFC-992102-MYS Statement Sheet", type: "Financial Audit Ledger", status: "ACQUIRED" },
            { id: "EVID-03", name: "JP Nagar Warehouse Lease Contract", type: "Legal Lease File", status: "ACQUIRED" }
          ],
          aiSummary: "The Operation Sandalwood syndicate uses systematic logging pipelines to bypass checkpoint checks during dry summer quarters, utilizing front cargo companies to manipulate manifests and launder proceeds instantly via cooperative bank channels.",
          suggestedLeads: [
            "Conduct KYC audits on all newly created corporate bank logs under Vriksha Exports.",
            "Enforce strict vehicle scanning lockdowns near Mysuru state-border checkposts.",
            "Dispatch a search warrant team to secure the JP Nagar safehouse warehouse."
          ]
        };
      } else if (c.id === "KSP-2026-112B") {
        return {
          ...c,
          actsSections: "Sec 66/66C/66D IT Act (Identity theft & computer hacking), Sec 420 IPC (Cheating & dishonesty).",
          victims: ["Kalaburagi Cooperative Credit Society", "Belagavi Farmers Union Fund"],
          accused: ["Vijay 'Tech' Shetty", "Ananya 'Shadow' Hegde"],
          timeline: [
            { date: "2026-06-01", title: "Ransomware Attack", detail: "Database servers of cooperative societies encrypted with lockscreen prompts demanding cryptocurrency.", officer: "ACP Rajeshwari Patil, KSP" },
            { date: "2026-06-10", title: "Bitcoin Transfers Tracked", detail: "Wallet tracing logs outline transfers from victim payment terminals routed directly into Bengaluru exchanges.", officer: "ACP Rajeshwari Patil, KSP" }
          ],
          evidence: [
            { id: "EVID-04", name: "Encrypted Log Dump", type: "Server Log Forensic file", status: "ANALYZED" },
            { id: "EVID-05", name: "Crypto Exchange IP logs", type: "ISP Trace Route", status: "ACQUIRED" }
          ],
          aiSummary: "Slick ransomware vectors target regional farmers credit systems. Cryptographic payments are routed through nested offshore mixers to anonymize cash flow.",
          suggestedLeads: [
            "Coordinate with national exchange control to flag connected withdrawal IPs.",
            "Enforce physical multi-factor backup protocols across cooperative bank servers."
          ]
        };
      } else {
        return {
          ...c,
          actsSections: "Sec 379 IPC (Theft), Sec 12 Passport Act, Sec 4/5 Coastal Security Regulation Code.",
          victims: ["Maritime Border Control", "State Revenue Department"],
          accused: ["Farhan Al-Habshi", "Ramesh 'Sandal' Gowda"],
          timeline: [
            { date: "2026-04-10", title: "Vessel Inspection", detail: "Unregistered diesel vessel intercepted 12 nautical miles off Mangaluru harbor containing undeclared electronics.", officer: "DySP Vinay Kumar" },
            { date: "2026-04-20", title: "Warehouse Raid", detail: "Dismantled coastal storage safehouses, capturing 8 syndicate distributors.", officer: "DySP Vinay Kumar" }
          ],
          evidence: [
            { id: "EVID-06", name: "Undeclared manifest sheets", type: "Vessel Log Documentation", status: "ACQUIRED" },
            { id: "EVID-07", name: "Seized vessel hull transponder", type: "Hardware Transponder", status: "PHYSICAL CUSTODY" }
          ],
          aiSummary: "Coastal smuggling nodes utilize unregistered motorboats during nighttime low-tides, landing packages directly in unpatrolled coves near Mangaluru outer docks.",
          suggestedLeads: [
            "Install radar transponder arrays along unpatrolled Mangaluru coves.",
            "Audit customs broker logs registered under Farhan Al-Habshi's port terminal."
          ]
        };
      }
    });

    return {
      cases: enrichedCases,
      nodes: data.nodes,
      links: data.links,
      alerts: data.alerts,
      districtAnalytics: data.districtAnalytics,
      notes: data.notes
    };
  },

  async addNode(newNode: Omit<IntelligenceNode, "id">): Promise<IntelligenceNode> {
    const res = await fetch("/api/cases/nodes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newNode)
    });
    if (!res.ok) throw new Error("Could not add node.");
    return res.json();
  },

  async addLink(newLink: Omit<IntelligenceLink, "id">): Promise<IntelligenceLink> {
    const res = await fetch("/api/cases/links", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newLink)
    });
    if (!res.ok) throw new Error("Could not add link.");
    return res.json();
  },

  async addNote(caseId: string, author: string, content: string): Promise<CaseNote> {
    const res = await fetch("/api/cases/notes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        caseId,
        author,
        content
      })
    });
    if (!res.ok) throw new Error("Could not add note.");
    return res.json();
  },

  async sendChatMessage(activeCaseId: string, messages: { role: string; content: string }[]): Promise<{ text: string }> {
    const res = await fetch("/api/gemini/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        activeCaseId,
        messages
      })
    });
    if (!res.ok) {
      const errData = await res.json();
      throw new Error(errData.error || "Gemini connection error.");
    }
    return res.json();
  },

  async triggerAIDiscovery(): Promise<DeepAnalysisResult> {
    const res = await fetch("/api/gemini/analyze-links", {
      method: "POST"
    });
    if (!res.ok) {
      const errData = await res.json();
      throw new Error(errData.error || "Failed to run deep link discovery.");
    }
    return res.json();
  }
};
