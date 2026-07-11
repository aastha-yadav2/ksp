import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

const app = express();
app.use(express.json());
const PORT = 3000;

// Lazy initialization of Gemini API Client to prevent crash on startup if key is missing
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is required. Please set it in the Secrets panel.");
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// Pre-seeded Karnataka State Police Investigative Dossier Data (Operation Sandalwood Syndicate)
let database = {
  cases: [
    {
      id: "KSP-2026-089A",
      title: "Operation Sandalwood Syndicate",
      status: "ACTIVE",
      priority: "CRITICAL",
      district: "Bengaluru City & Mysuru",
      summary: "Investigation into an inter-district organized syndicate smuggling premium red sandalwood and laundering proceeds through shell technology firms in JP Nagar, Bengaluru, and maritime conduits in Mangaluru.",
      dateOpened: "2026-05-12",
      leadInvestigator: "DCP M. N. Shanthakumar, IPS",
      evidenceCount: 18,
      suspectsCount: 4,
    },
    {
      id: "KSP-2026-112B",
      title: "Bengaluru Cyber-Bank heist",
      status: "UNDER_REVIEW",
      priority: "HIGH",
      district: "Bengaluru City",
      summary: "Cyber-forensic investigation of ransomware targeting cooperative societies in Kalaburagi and Belagavi, with funds routed through crypto-exchanges based in Bengaluru.",
      dateOpened: "2026-06-01",
      leadInvestigator: "ACP Rajeshwari Patil, KSP",
      evidenceCount: 11,
      suspectsCount: 2,
    },
    {
      id: "KSP-2026-145C",
      title: "Mangaluru Coastal Contraband Ring",
      status: "CLOSED",
      priority: "MEDIUM",
      district: "Mangaluru",
      summary: "Operation seizing contraband arriving via unregistered vessels. Successfully dismantled the coastal warehouse storage network with 8 arrests.",
      dateOpened: "2026-04-10",
      leadInvestigator: "DySP Vinay Kumar, Coastal Security",
      evidenceCount: 34,
      suspectsCount: 8,
    }
  ],
  nodes: [
    { id: "S1", label: "Ramesh 'Sandal' Gowda", type: "suspect", status: "WANTED", district: "Mysuru", details: "Main field coordinator. Coordinates tree felling in Chamarajanagar forests and transport logistics. Spotting history: Hunsur, Gundlupet." },
    { id: "S2", label: "Vijay 'Tech' Shetty", type: "suspect", status: "SURVEILLANCE", district: "Bengaluru City", details: "Financial director. Operates shell company 'Vriksha Exports' in JP Nagar 3rd Phase. Suspected of laundering timber funds through IT contract invoices." },
    { id: "S3", label: "Farhan Al-Habshi", type: "suspect", status: "SURVEILLANCE", district: "Mangaluru", details: "Customs broker at Mangaluru Port. Facilitates container allotment and export declarations for international routes." },
    { id: "S4", label: "Ananya 'Shadow' Hegde", type: "suspect", status: "UNVERIFIED", district: "Belagavi", details: "Broker suspected of facilitating communications using dual-SIM satellite phones. Coordinates transport timing with interstate borders." },
    { id: "V1", label: "KA-09-MC-8821 (Sandalwood Truck)", type: "vehicle", status: "SEIZED", district: "Mysuru", details: "Mahindra Bolero Pickup. Registered to Ramesh Gowda. Seized with 800kg polished sandalwood logs near Maddur Checkpost." },
    { id: "A1", label: "HDFC-992102-MYS (Bank Account)", type: "account", status: "FROZEN", district: "Mysuru", details: "Corporate account for 'Vriksha Exports'. Large cash deposits flagged at Mysuru main branch, followed by instant wire transfers to offshore logistics accounts." },
    { id: "L1", label: "JP Nagar Warehouse (Safehouse)", type: "location", status: "MONITORED", district: "Bengaluru City", details: "Rented under an alias. GPS tracking of truck KA-09-MC-8821 showed frequent nightly stops here between 02:00 AM and 04:00 AM." },
  ],
  links: [
    { id: "e1", source: "S1", target: "S2", relation: "Financial payments & encrypted Signal messages", confidence: 92, type: "communication" },
    { id: "e2", source: "S2", target: "A1", relation: "Owner & Authorised Signatory of HDFC Corporate Account", confidence: 100, type: "financial" },
    { id: "e3", source: "S1", target: "V1", relation: "Registered Owner & Spotted Driver", confidence: 100, type: "operational" },
    { id: "e4", source: "V1", target: "L1", relation: "Frequent nightly GPS logs at safehouse", confidence: 88, type: "movement" },
    { id: "e5", source: "S2", target: "L1", relation: "Warehouse lease co-signatory", confidence: 95, type: "financial" },
    { id: "e6", source: "S3", target: "S2", relation: "Invoiced exports via 'Vriksha Exports'", confidence: 85, type: "financial" },
    { id: "e7", source: "S4", target: "S1", relation: "Call data logs showing short duration midnight calls", confidence: 78, type: "communication" },
  ],
  alerts: [
    { id: "alt-01", type: "CRITICAL", title: "Suspicious Cash Flow", district: "Mysuru", message: "Deposit of ₹24,50,000 in HDFC-992102-MYS at Mysuru Branch, instantly withdrawn via JP Nagar ATMs.", timestamp: "2 hours ago" },
    { id: "alt-02", type: "WARNING", title: "Border Checkpost Spotting", district: "Chamarajanagar", message: "Sandalwood transit truck (KA-09-MC-8821) bypassed standard scanning at Chikkamagaluru border checkpoint.", timestamp: "5 hours ago" },
    { id: "alt-03", type: "INFO", title: "Encrypted Device Ping", district: "Bengaluru City", message: "IMEI matching suspected satellite phone active in JP Nagar 3rd Phase vicinity.", timestamp: "Yesterday" }
  ],
  districtAnalytics: [
    { district: "Bengaluru City", activeCases: 42, intelligenceAlerts: 156, riskIndex: "HIGH", dominantCrime: "Cyber / Money Laundering" },
    { district: "Mysuru", activeCases: 18, intelligenceAlerts: 64, riskIndex: "HIGH", dominantCrime: "Sandalwood / Forest Theft" },
    { district: "Mangaluru", activeCases: 23, intelligenceAlerts: 89, riskIndex: "MEDIUM", dominantCrime: "Maritime Smuggling" },
    { district: "Hubballi-Dharwad", activeCases: 15, intelligenceAlerts: 41, riskIndex: "MEDIUM", dominantCrime: "Transit Narcotics" },
    { district: "Belagavi", activeCases: 11, intelligenceAlerts: 32, riskIndex: "LOW", dominantCrime: "Cross-Border Vehicle Theft" },
    { district: "Kalaburagi", activeCases: 14, intelligenceAlerts: 48, riskIndex: "MEDIUM", dominantCrime: "Illegal Mining Syndicate" },
  ],
  notes: [
    { id: "n1", caseId: "KSP-2026-089A", author: "Inspector Satish Gowda, CCB", content: "Informant confirms that felling in Bandipur-Nagarhole buffer zones has spiked. Logs are polished in situ to remove bark, minimizing smell during highway transit.", date: "2026-07-08T14:32:00Z" },
    { id: "n2", caseId: "KSP-2026-089A", author: "DCP Shanthakumar, IPS", content: "Need to verify correlation between Bangalore safehouse leases and HDFC bank withdrawal timestamps. Vijay Shetty remains under tight electronic surveillance.", date: "2026-07-08T18:15:00Z" }
  ]
};

// GET Case Data
app.get("/api/cases", (req, res) => {
  res.json(database);
});

// POST Suspect / Node
app.post("/api/cases/nodes", (req, res) => {
  const { label, type, status, district, details } = req.body;
  if (!label || !type) {
    return res.status(400).json({ error: "Label and Type are required fields" });
  }
  const newId = `${type[0].toUpperCase()}${database.nodes.length + 1}`;
  const newNode = {
    id: newId,
    label,
    type,
    status: status || "UNVERIFIED",
    district: district || "Bengaluru City",
    details: details || "No details provided yet."
  };
  database.nodes.push(newNode);
  res.status(201).json(newNode);
});

// POST Link / Connection
app.post("/api/cases/links", (req, res) => {
  const { source, target, relation, confidence, type } = req.body;
  if (!source || !target || !relation) {
    return res.status(400).json({ error: "Source, Target, and Relation are required fields" });
  }
  const newId = `e${database.links.length + 1}`;
  const newLink = {
    id: newId,
    source,
    target,
    relation,
    confidence: Number(confidence) || 75,
    type: type || "operational"
  };
  database.links.push(newLink);
  res.status(201).json(newLink);
});

// POST Notes
app.post("/api/cases/notes", (req, res) => {
  const { caseId, author, content } = req.body;
  if (!content) {
    return res.status(400).json({ error: "Content is required" });
  }
  const newNote = {
    id: `n${database.notes.length + 1}`,
    caseId: caseId || "KSP-2026-089A",
    author: author || "Investigator",
    content,
    date: new Date().toISOString()
  };
  database.notes.push(newNote);
  res.status(201).json(newNote);
});

// POST Chat with Copilot
app.post("/api/gemini/chat", async (req, res) => {
  try {
    const { messages, activeCaseId } = req.body;
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Messages array is required." });
    }

    const ai = getGeminiClient();

    // Prepare context to send to Gemini
    const caseContext = JSON.stringify(database);
    const activeCase = database.cases.find(c => c.id === activeCaseId) || database.cases[0];

    const systemInstruction = `You are the Karnataka State Police (KSP) Intelligence Copilot, an elite AI tactical advisor running on KSP's secure server.
Your task is to assist senior investigators, IGPs, and IPS officers in rapid situational awareness, link discovery, and decision support.
You have access to the complete current operational dataset:
${caseContext}

Currently active case file under inspection: "${activeCase.title}" (${activeCase.id}, Lead Investigator: ${activeCase.leadInvestigator}, District: ${activeCase.district}).

GUIDELINES FOR YOUR CONVERSATION:
1. Always maintain a highly technical, objective, and authoritative security intelligence tone (resembling Palantir Gotham, Microsoft Copilot, or IBM QRadar analysis).
2. You must support both ENGLISH and KANNADA. If the user asks in Kannada, reply in professional Kannada. If the user asks in English, reply in English. You can also mix them gracefully if the user uses Kannada-English.
3. Be EXPLAINABLE: When making links or explaining connections, cite the confidence scores (e.g., 92% confidence score based on bank transfers or GPS correlation).
4. Provide concrete operational advice: advise on border lockdowns, HDFC bank account freezes, or JP Nagar safehouse search warrants.
5. Reference specific suspects (e.g., Ramesh Gowda, Vijay Shetty, Farhan Al-Habshi) and checkpost logs.
6. Keep your responses concise, structured, and focused. Avoid corporate fluff or generic AI preambles. Use Markdown headers, tables, and lists.`;

    // Map messages array to Gemini format
    const contents = messages.map(msg => ({
      role: msg.role === "user" ? "user" : "model",
      parts: [{ text: msg.content }]
    }));

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents,
      config: {
        systemInstruction,
        temperature: 0.2, // Lower temperature for more factual and precise intelligence report style
      }
    });

    res.json({ text: response.text });
  } catch (err: any) {
    console.error("Gemini Chat Error:", err);
    res.status(500).json({ error: err.message || "An error occurred with the Gemini API. Please make sure the API key is configured." });
  }
});

// POST Explainable AI Link Discovery / Recommendation
app.post("/api/gemini/analyze-links", async (req, res) => {
  try {
    const ai = getGeminiClient();

    const schema = {
      type: Type.OBJECT,
      properties: {
        inferredLinks: {
          type: Type.ARRAY,
          description: "List of new hidden links discovered or inferred between entities",
          items: {
            type: Type.OBJECT,
            properties: {
              sourceId: { type: Type.STRING, description: "ID of the source entity (e.g., S3, S4, A1)" },
              targetId: { type: Type.STRING, description: "ID of the target entity (e.g., S2, L1)" },
              sourceLabel: { type: Type.STRING, description: "Name/Label of the source" },
              targetLabel: { type: Type.STRING, description: "Name/Label of the target" },
              relation: { type: Type.STRING, description: "The nature of the inferred hidden relationship" },
              confidence: { type: Type.INTEGER, description: "Confidence score (0-100) based on indirect evidence" },
              explanation: { type: Type.STRING, description: "Step-by-step explainable logic of how this link is inferred from financial logs, spatial checkpost logs, or call patterns" },
              recommendedAction: { type: Type.STRING, description: "Specific legal or tactical action recommended for Karnataka Police (e.g., search warrant, physical surveillance, KYC audit)" }
            },
            required: ["sourceId", "targetId", "sourceLabel", "targetLabel", "relation", "confidence", "explanation", "recommendedAction"]
          }
        },
        caseAssessment: {
          type: Type.STRING,
          description: "High-level strategic and tactical threat assessment for Operation Sandalwood Syndicate"
        }
      },
      required: ["inferredLinks", "caseAssessment"]
    };

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: "Analyze the current Sandalwood Syndicate network. Identify potential hidden/indirect relationships that aren't explicitly declared, especially involving Farhan Al-Habshi (Mangaluru Customs), Ananya Hegde (Belagavi Broker), and the shell assets like HDFC account or JP Nagar safehouse. Provide explainable AI link recommendations in JSON.",
      config: {
        systemInstruction: `You are the KSP Deep Link Analysis Engine. You look at the given intelligence dataset and calculate hidden networks.
Given dataset:
${JSON.stringify(database)}`,
        responseMimeType: "application/json",
        responseSchema: schema,
        temperature: 0.1
      }
    });

    const parsedData = JSON.parse(response.text || "{}");
    res.json(parsedData);
  } catch (err: any) {
    console.error("Gemini Deep Link Error:", err);
    res.status(500).json({ error: err.message || "An error occurred during link prediction. Verify Gemini credentials." });
  }
});


// Vite middleware or production static files serving
async function setupServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Karnataka Police AI Investigation Platform Server booted on port ${PORT}`);
  });
}

setupServer();
