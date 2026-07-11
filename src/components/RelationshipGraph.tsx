import React, { useState, useEffect, useRef } from "react";
import { IntelligenceNode, IntelligenceLink, InferredLink, NodeType, NodeStatus } from "../types";
import { 
  Users, Eye, Landmark, AlertTriangle, Plus, MapPin, 
  HelpCircle, Link2, Sparkles, Brain, Lock, CheckCircle
} from "lucide-react";

interface RelationshipGraphProps {
  nodes: IntelligenceNode[];
  links: IntelligenceLink[];
  inferredLinks: InferredLink[];
  onAddNode: (node: Omit<IntelligenceNode, "id">) => void;
  onAddLink: (link: Omit<IntelligenceLink, "id">) => void;
  onTriggerAIDiscovery: () => Promise<void>;
  aiDiscoveryLoading: boolean;
  activeCaseId: string;
}

// Initial node coordinates for pre-seeded nodes to prevent overlay
const initialCoords: { [key: string]: { x: number; y: number } } = {
  S1: { x: 120, y: 150 }, // Ramesh Gowda
  S2: { x: 300, y: 100 }, // Vijay Shetty
  S3: { x: 480, y: 120 }, // Farhan Al-Habshi
  S4: { x: 150, y: 280 }, // Ananya Hegde
  V1: { x: 80, y: 50 },   // KA-09-MC-8821 Truck
  A1: { x: 420, y: 50 },   // HDFC Bank
  L1: { x: 320, y: 250 },  // JP Nagar safehouse
};

export default function RelationshipGraph({
  nodes,
  links,
  inferredLinks,
  onAddNode,
  onAddLink,
  onTriggerAIDiscovery,
  aiDiscoveryLoading,
  activeCaseId
}: RelationshipGraphProps) {
  // Graph rendering coordinates state
  const [coords, setCoords] = useState<{ [key: string]: { x: number; y: number } }>({});
  const [activeDragId, setActiveDragId] = useState<string | null>(null);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [selectedInferredLink, setSelectedInferredLink] = useState<InferredLink | null>(null);

  // Forms state
  const [showAddNodeModal, setShowAddNodeModal] = useState(false);
  const [showAddLinkModal, setShowAddLinkModal] = useState(false);

  const [newNodeForm, setNewNodeForm] = useState({
    label: "",
    type: "suspect" as NodeType,
    status: "UNVERIFIED" as NodeStatus,
    district: "Bengaluru City",
    details: ""
  });

  const [newLinkForm, setNewLinkForm] = useState({
    source: "",
    target: "",
    relation: "",
    confidence: 85,
    type: "operational" as any
  });

  const svgRef = useRef<SVGSVGElement>(null);

  // Initialize and update positions
  useEffect(() => {
    const updatedCoords = { ...coords };
    let changed = false;

    nodes.forEach((node, idx) => {
      if (!updatedCoords[node.id]) {
        if (initialCoords[node.id]) {
          updatedCoords[node.id] = { ...initialCoords[node.id] };
        } else {
          // Place newly created nodes in a circle in the center
          const angle = (idx * 2 * Math.PI) / (nodes.length || 1);
          updatedCoords[node.id] = {
            x: 250 + 120 * Math.cos(angle),
            y: 160 + 100 * Math.sin(angle)
          };
        }
        changed = true;
      }
    });

    if (changed || Object.keys(coords).length === 0) {
      setCoords(updatedCoords);
    }
  }, [nodes]);

  // Drag handlers
  const handleMouseDown = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveDragId(id);
    setSelectedNodeId(id);
    setSelectedInferredLink(null);
  };

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!activeDragId || !svgRef.current) return;
    
    const rect = svgRef.current.getBoundingClientRect();
    // Constrain within bounds
    const x = Math.max(20, Math.min(rect.width - 20, e.clientX - rect.left));
    const y = Math.max(20, Math.min(rect.height - 20, e.clientY - rect.top));

    setCoords(prev => ({
      ...prev,
      [activeDragId]: { x, y }
    }));
  };

  const handleMouseUp = () => {
    setActiveDragId(null);
  };

  // Helper to determine node rendering colors and symbols
  const getNodeStyles = (type: NodeType, status: NodeStatus) => {
    switch (type) {
      case "suspect":
        return {
          bg: "fill-zinc-950",
          stroke: status === "WANTED" ? "stroke-red-500" : "stroke-amber-400",
          icon: <Users className="h-4 w-4" />,
          colorClass: status === "WANTED" ? "text-red-400" : "text-amber-400"
        };
      case "vehicle":
        return {
          bg: "fill-zinc-950",
          stroke: "stroke-orange-400",
          icon: <Eye className="h-4 w-4" />,
          colorClass: "text-orange-400"
        };
      case "account":
        return {
          bg: "fill-zinc-950",
          stroke: status === "FROZEN" ? "stroke-red-400" : "stroke-emerald-400",
          icon: <Landmark className="h-4 w-4" />,
          colorClass: status === "FROZEN" ? "text-red-400" : "text-emerald-400"
        };
      case "location":
        return {
          bg: "fill-zinc-950",
          stroke: "stroke-cyan-400",
          icon: <MapPin className="h-4 w-4" />,
          colorClass: "text-cyan-400"
        };
    }
  };

  // Node details lookup
  const activeNode = nodes.find(n => n.id === selectedNodeId);

  return (
    <div className="bg-bento-card border border-bento-border rounded-xl p-4 shadow-2xl flex flex-col h-full relative overflow-hidden" id="relationship-graph-container">
      {/* Header operations bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-2 border-b border-bento-border">
        <div className="flex items-center gap-2">
          <Brain className="h-5 w-5 text-amber-500" />
          <h2 className="text-sm font-semibold tracking-wider text-zinc-100 uppercase">
            Criminal Link Analysis & Relationship discovery
          </h2>
        </div>
        <div className="flex items-center gap-2">
          {/* AI Discovery Trigger */}
          <button
            onClick={onTriggerAIDiscovery}
            disabled={aiDiscoveryLoading}
            className="flex items-center gap-1.5 text-xs bg-amber-500 hover:bg-amber-600 disabled:bg-zinc-800 disabled:text-zinc-600 text-zinc-950 font-semibold px-3 py-1.5 rounded-lg transition-all shadow-[0_0_15px_rgba(245,158,11,0.2)]"
            id="ai-link-discovery-btn"
          >
            <Sparkles className="h-3.5 w-3.5" />
            {aiDiscoveryLoading ? "Processing Networks..." : "AI Deep Link Discovery"}
          </button>

          {/* Manual Add Node */}
          <button
            onClick={() => setShowAddNodeModal(true)}
            className="flex items-center gap-1 text-xs bg-bento-bg border border-bento-border hover:bg-bento-bg/80 text-zinc-300 px-2.5 py-1.5 rounded-lg transition-colors"
            id="add-node-btn"
          >
            <Plus className="h-3 w-3" /> Node
          </button>

          {/* Manual Add Link */}
          <button
            onClick={() => setShowAddLinkModal(true)}
            className="flex items-center gap-1 text-xs bg-bento-bg border border-bento-border hover:bg-bento-bg/80 text-zinc-300 px-2.5 py-1.5 rounded-lg transition-colors"
            id="add-link-btn"
          >
            <Plus className="h-3 w-3" /> Link
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 flex-1 min-h-0">
        {/* SVG Network Canvas */}
        <div className="xl:col-span-8 flex flex-col border border-bento-border bg-bento-bg rounded-lg relative overflow-hidden min-h-[350px]">
          {/* Legend and Overlay */}
          <div className="absolute top-2 left-2 z-10 pointer-events-none text-[10px] font-mono text-zinc-500 bg-bento-card/95 border border-bento-border p-2.5 rounded-lg flex flex-col gap-1">
            <span className="font-semibold text-zinc-400">OPERATIONAL VIEW</span>
            <div className="flex items-center gap-2 mt-1">
              <span className="w-2.5 h-0.5 bg-cyan-400 inline-block"></span> Comm
              <span className="w-2.5 h-0.5 bg-emerald-500 inline-block"></span> Fin
              <span className="w-2.5 h-0.5 bg-rose-500 inline-block"></span> Ops
            </div>
            {inferredLinks.length > 0 && (
              <div className="flex items-center gap-2 text-amber-400 font-semibold">
                <span className="w-2.5 h-0.5 border-t border-dashed border-amber-400 inline-block"></span> AI Suggested Hidden Link
              </div>
            )}
            <span className="text-[9px] text-zinc-600 mt-1">💡 Drag nodes to rearrange the network.</span>
          </div>

          <svg
            ref={svgRef}
            className="w-full h-full flex-1 select-none cursor-crosshair bg-zinc-950/50"
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
          >
            {/* Markers for arrows */}
            <defs>
              <marker id="arrow-comm" viewBox="0 0 10 10" refX="18" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 0 L 10 5 L 0 10 z" className="fill-cyan-500" />
              </marker>
              <marker id="arrow-financial" viewBox="0 0 10 10" refX="18" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 0 L 10 5 L 0 10 z" className="fill-emerald-500" />
              </marker>
              <marker id="arrow-ops" viewBox="0 0 10 10" refX="18" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 0 L 10 5 L 0 10 z" className="fill-rose-500" />
              </marker>
              <marker id="arrow-inferred" viewBox="0 0 10 10" refX="18" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 0 L 10 5 L 0 10 z" className="fill-amber-500" />
              </marker>
            </defs>

            {/* Static Grid Pattern */}
            <rect width="100%" height="100%" fill="url(#grid)" />

            {/* 1. Draw Physical Link lines */}
            {links.map((link) => {
              const start = coords[link.source];
              const end = coords[link.target];
              if (!start || !end) return null;

              let strokeColor = "stroke-rose-500/50";
              let marker = "url(#arrow-ops)";
              if (link.type === "communication") {
                strokeColor = "stroke-cyan-500/50";
                marker = "url(#arrow-comm)";
              } else if (link.type === "financial") {
                strokeColor = "stroke-emerald-500/50";
                marker = "url(#arrow-financial)";
              } else if (link.type === "movement") {
                strokeColor = "stroke-orange-500/50";
              }

              return (
                <g key={link.id}>
                  <line
                    x1={start.x}
                    y1={start.y}
                    x2={end.x}
                    y2={end.y}
                    className={`${strokeColor} stroke-[2px] transition-all`}
                    markerEnd={marker}
                  />
                  {/* Subtle link details on hover / middle point */}
                  <circle
                    cx={(start.x + end.x) / 2}
                    cy={(start.y + end.y) / 2}
                    r="4"
                    className="fill-zinc-900 stroke-zinc-700 cursor-pointer hover:r-6 transition-all"
                    onClick={(e) => {
                      e.stopPropagation();
                      // Find nodes
                      const s = nodes.find(n => n.id === link.source);
                      const t = nodes.find(n => n.id === link.target);
                      alert(`Direct Connection Log:\nFrom: ${s?.label}\nTo: ${t?.label}\nLog: ${link.relation}\nConfidence: ${link.confidence}%`);
                    }}
                  />
                </g>
              );
            })}

            {/* 2. Draw AI Discovered Inferred link lines */}
            {inferredLinks.map((link, idx) => {
              const start = coords[link.sourceId];
              const end = coords[link.targetId];
              if (!start || !end) return null;

              return (
                <g key={`inf-${idx}`} className="cursor-pointer" onClick={() => { setSelectedInferredLink(link); setSelectedNodeId(null); }}>
                  <line
                    x1={start.x}
                    y1={start.y}
                    x2={end.x}
                    y2={end.y}
                    className="stroke-amber-400 stroke-[2.5px] stroke-dashed animate-pulse"
                    markerEnd="url(#arrow-inferred)"
                  />
                  {/* Pulsing indicator core */}
                  <circle
                    cx={(start.x + end.x) / 2}
                    cy={(start.y + end.y) / 2}
                    r="6"
                    className="fill-amber-500 stroke-zinc-950 animate-bounce"
                  />
                </g>
              );
            })}

            {/* 3. Draw Nodes */}
            {nodes.map((node) => {
              const pos = coords[node.id];
              if (!pos) return null;

              const isSelected = selectedNodeId === node.id;
              const styles = getNodeStyles(node.type, node.status);

              return (
                <g
                  key={node.id}
                  transform={`translate(${pos.x}, ${pos.y})`}
                  className="cursor-grab active:cursor-grabbing"
                  onMouseDown={(e) => handleMouseDown(node.id, e)}
                >
                  {/* Outer glowing halo on selection */}
                  {isSelected && (
                    <circle
                      r="20"
                      className="fill-none stroke-amber-400/50 stroke-[3px] animate-ping"
                    />
                  )}

                  {/* Node central shape */}
                  <circle
                    r="14"
                    className={`${styles.bg} ${styles.stroke} stroke-[2px] shadow-lg`}
                  />

                  {/* Icon */}
                  <g transform="translate(-8, -8)" className={styles.colorClass}>
                    {styles.icon}
                  </g>

                  {/* Text Label */}
                  <text
                    y="26"
                    textAnchor="middle"
                    className={`font-sans text-[10px] tracking-tight pointer-events-none drop-shadow-[0_2px_2px_rgba(0,0,0,1)] ${
                      isSelected ? "fill-amber-400 font-bold" : "fill-zinc-300"
                    }`}
                  >
                    {node.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Node & Inferred Link Inspector Section */}
        <div className="xl:col-span-4 flex flex-col bg-bento-bg border border-bento-border rounded-lg p-4 overflow-y-auto">
          {/* Default view */}
          {!activeNode && !selectedInferredLink && (
            <div className="flex flex-col items-center justify-center text-center h-full py-8 text-zinc-500 font-mono">
              <HelpCircle className="h-10 w-10 text-zinc-700 mb-2" />
              <div className="text-xs uppercase tracking-wider">Operational Intel</div>
              <p className="text-[11px] text-zinc-600 mt-1 max-w-[200px]">
                Select any network node or gold pulsing AI link on the canvas to inspect evidence, records, and suspect files.
              </p>
            </div>
          )}

          {/* 1. Node Inspector */}
          {activeNode && (
            <div className="flex flex-col h-full animate-fadeIn">
              <div className="flex items-center gap-1.5 text-xs text-zinc-500 font-mono uppercase">
                <span>Entity File</span>
                <span>/</span>
                <span className="text-zinc-400">{activeNode.id}</span>
              </div>
              
              <h3 className="text-base font-semibold text-zinc-100 tracking-tight mt-1.5 flex items-center gap-2">
                {activeNode.label}
              </h3>

              {/* Status Badge */}
              <div className="flex items-center gap-2 mt-2">
                <span className={`text-[10px] px-2 py-0.5 rounded font-bold font-mono tracking-wider ${
                  ["WANTED", "FROZEN", "SEIZED"].includes(activeNode.status)
                    ? "bg-red-500/10 border border-red-500/30 text-red-400"
                    : activeNode.status === "SURVEILLANCE"
                    ? "bg-amber-500/10 border border-amber-500/30 text-amber-400"
                    : "bg-cyan-500/10 border border-cyan-500/30 text-cyan-400"
                }`}>
                  {activeNode.status}
                </span>
                <span className="text-xs text-zinc-400 font-mono flex items-center gap-1">
                  <MapPin className="h-3 w-3 text-zinc-500" /> {activeNode.district}
                </span>
              </div>

              {/* Details and History */}
              <div className="mt-4 border-t border-bento-border pt-3 flex-1">
                <h4 className="text-xs font-semibold text-zinc-400 font-mono uppercase tracking-wider">Intelligence Dossier</h4>
                <p className="text-xs text-zinc-300 mt-2 leading-relaxed bg-bento-card/50 p-2.5 rounded-lg border border-bento-border/50">
                  {activeNode.details}
                </p>

                <div className="mt-4">
                  <h4 className="text-xs font-semibold text-zinc-400 font-mono uppercase tracking-wider">Direct Network Links</h4>
                  <div className="mt-1.5 flex flex-col gap-1.5">
                    {links.filter(l => l.source === activeNode.id || l.target === activeNode.id).map(l => {
                      const oppositeId = l.source === activeNode.id ? l.target : l.source;
                      const oppositeNode = nodes.find(n => n.id === oppositeId);
                      return (
                        <div key={l.id} className="text-[11px] bg-bento-card/50 border border-bento-border/50 p-2.5 rounded-lg flex items-start gap-1.5">
                          <Link2 className="h-3.5 w-3.5 text-zinc-500 mt-0.5 shrink-0" />
                          <div>
                            <div className="font-semibold text-zinc-300">Connected to {oppositeNode?.label}</div>
                            <div className="text-zinc-500 mt-0.5">{l.relation}</div>
                            <div className="text-xs text-emerald-400 font-mono mt-1">Confidence: {l.confidence}%</div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 2. Inferred / AI Suggested Link Inspector */}
          {selectedInferredLink && (
            <div className="flex flex-col h-full animate-fadeIn" id="ai-link-inspector">
              <div className="flex items-center gap-1.5 text-xs text-amber-500 font-mono uppercase font-bold">
                <Sparkles className="h-3.5 w-3.5 shrink-0" />
                <span>AI Deep Link recommendation</span>
              </div>

              <h3 className="text-sm font-semibold text-zinc-200 tracking-tight mt-2 leading-tight">
                Suggested hidden connection detected between:
              </h3>

              <div className="mt-3 bg-zinc-900/80 border border-zinc-800 rounded p-2.5 flex flex-col gap-2">
                <div className="text-xs">
                  <span className="text-zinc-500 font-mono uppercase text-[9px] block">Source</span>
                  <span className="text-zinc-200 font-bold">{selectedInferredLink.sourceLabel}</span>
                </div>
                <div className="text-zinc-600 font-mono text-center text-xs">▼</div>
                <div className="text-xs">
                  <span className="text-zinc-500 font-mono uppercase text-[9px] block">Target</span>
                  <span className="text-zinc-200 font-bold">{selectedInferredLink.targetLabel}</span>
                </div>
              </div>

              {/* Confidence Meter */}
              <div className="mt-4">
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-zinc-400 font-mono uppercase">Inference Confidence</span>
                  <span className="text-amber-400 font-mono font-bold">{selectedInferredLink.confidence}%</span>
                </div>
                <div className="w-full bg-zinc-900 h-2 rounded-full overflow-hidden border border-zinc-800">
                  <div 
                    className="bg-gradient-to-r from-amber-600 to-amber-400 h-full rounded-full" 
                    style={{ width: `${selectedInferredLink.confidence}%` }}
                  ></div>
                </div>
              </div>

              {/* Explainable Reasoning */}
              <div className="mt-4">
                <h4 className="text-xs font-semibold text-zinc-300 font-mono uppercase tracking-wider flex items-center gap-1">
                  <Brain className="h-3.5 w-3.5 text-amber-500" /> Explainable AI Logic
                </h4>
                <p className="text-xs text-zinc-400 mt-2 leading-relaxed bg-zinc-900/50 p-2.5 rounded border border-zinc-900">
                  {selectedInferredLink.explanation}
                </p>
              </div>

              {/* Recommended Police Action */}
              <div className="mt-4 bg-amber-500/5 border border-amber-500/20 p-2.5 rounded flex items-start gap-2">
                <Lock className="h-4 w-4 text-amber-500 mt-0.5 shrink-0" />
                <div className="text-xs">
                  <div className="font-semibold text-amber-400 font-mono uppercase tracking-wider">Recommended Action</div>
                  <div className="text-zinc-300 mt-1 font-sans">{selectedInferredLink.recommendedAction}</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Add Suspect Node Modal */}
      {showAddNodeModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-zinc-950 border border-zinc-800 rounded-lg max-w-md w-full p-6 shadow-2xl animate-scaleIn">
            <h3 className="text-sm font-semibold tracking-wider text-zinc-100 uppercase mb-4 font-mono">
              Log New Suspect / Asset Node
            </h3>
            
            <div className="space-y-4 text-xs">
              <div>
                <label className="block text-zinc-400 font-mono uppercase mb-1">Name / Label</label>
                <input
                  type="text"
                  placeholder="e.g. Ramesh 'Sandal' Gowda"
                  value={newNodeForm.label}
                  onChange={(e) => setNewNodeForm({ ...newNodeForm, label: e.target.value })}
                  className="w-full bg-zinc-900 border border-zinc-800 p-2.5 rounded text-zinc-200 outline-none focus:border-zinc-700"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-zinc-400 font-mono uppercase mb-1">Type</label>
                  <select
                    value={newNodeForm.type}
                    onChange={(e) => setNewNodeForm({ ...newNodeForm, type: e.target.value as NodeType })}
                    className="w-full bg-zinc-900 border border-zinc-800 p-2.5 rounded text-zinc-200 outline-none focus:border-zinc-700"
                  >
                    <option value="suspect">Suspect / Person</option>
                    <option value="vehicle">Transit Vehicle</option>
                    <option value="account">Bank / Financial Account</option>
                    <option value="location">Safehouse / Physical Location</option>
                  </select>
                </div>
                <div>
                  <label className="block text-zinc-400 font-mono uppercase mb-1">Operational Status</label>
                  <select
                    value={newNodeForm.status}
                    onChange={(e) => setNewNodeForm({ ...newNodeForm, status: e.target.value as NodeStatus })}
                    className="w-full bg-zinc-900 border border-zinc-800 p-2.5 rounded text-zinc-200 outline-none focus:border-zinc-700"
                  >
                    <option value="UNVERIFIED">Unverified / Lead</option>
                    <option value="WANTED">Wanted / Red Corner</option>
                    <option value="SURVEILLANCE">Active Electronic Surveillance</option>
                    <option value="SEIZED">Seized / Impounded</option>
                    <option value="FROZEN">Frozen / Financial Block</option>
                    <option value="MONITORED">Monitored / Guarded</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-zinc-400 font-mono uppercase mb-1">Situs District</label>
                <select
                  value={newNodeForm.district}
                  onChange={(e) => setNewNodeForm({ ...newNodeForm, district: e.target.value })}
                  className="w-full bg-zinc-900 border border-zinc-800 p-2.5 rounded text-zinc-200 outline-none focus:border-zinc-700"
                >
                  <option value="Bengaluru City">Bengaluru City</option>
                  <option value="Mysuru">Mysuru</option>
                  <option value="Mangaluru">Mangaluru</option>
                  <option value="Hubballi-Dharwad">Hubballi-Dharwad</option>
                  <option value="Belagavi">Belagavi</option>
                  <option value="Kalaburagi">Kalaburagi</option>
                </select>
              </div>

              <div>
                <label className="block text-zinc-400 font-mono uppercase mb-1">Details & Evidence logs</label>
                <textarea
                  placeholder="Enter wiretap logs, checkpost sightings, or bank records..."
                  rows={3}
                  value={newNodeForm.details}
                  onChange={(e) => setNewNodeForm({ ...newNodeForm, details: e.target.value })}
                  className="w-full bg-zinc-900 border border-zinc-800 p-2.5 rounded text-zinc-200 outline-none focus:border-zinc-700 font-mono"
                ></textarea>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 mt-6">
              <button
                onClick={() => setShowAddNodeModal(false)}
                className="bg-zinc-900 hover:bg-zinc-800 text-zinc-400 px-3 py-1.5 rounded text-xs border border-zinc-800"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  if (!newNodeForm.label) return alert("Label is required");
                  onAddNode(newNodeForm);
                  setShowAddNodeModal(false);
                  setNewNodeForm({ label: "", type: "suspect", status: "UNVERIFIED", district: "Bengaluru City", details: "" });
                }}
                className="bg-amber-500 hover:bg-amber-600 text-zinc-950 font-bold px-4 py-1.5 rounded text-xs"
              >
                Log Node
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Relationship Link Modal */}
      {showAddLinkModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-zinc-950 border border-zinc-800 rounded-lg max-w-md w-full p-6 shadow-2xl animate-scaleIn">
            <h3 className="text-sm font-semibold tracking-wider text-zinc-100 uppercase mb-4 font-mono">
              Link Two Intelligence Nodes
            </h3>
            
            <div className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-zinc-400 font-mono uppercase mb-1">Source Node</label>
                  <select
                    value={newLinkForm.source}
                    onChange={(e) => setNewLinkForm({ ...newLinkForm, source: e.target.value })}
                    className="w-full bg-zinc-900 border border-zinc-800 p-2.5 rounded text-zinc-200 outline-none focus:border-zinc-700"
                  >
                    <option value="">Select source...</option>
                    {nodes.map(n => (
                      <option key={n.id} value={n.id}>[{n.type.toUpperCase()}] {n.label}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-zinc-400 font-mono uppercase mb-1">Target Node</label>
                  <select
                    value={newLinkForm.target}
                    onChange={(e) => setNewLinkForm({ ...newLinkForm, target: e.target.value })}
                    className="w-full bg-zinc-900 border border-zinc-800 p-2.5 rounded text-zinc-200 outline-none focus:border-zinc-700"
                  >
                    <option value="">Select target...</option>
                    {nodes.map(n => (
                      <option key={n.id} value={n.id}>[{n.type.toUpperCase()}] {n.label}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-zinc-400 font-mono uppercase mb-1">Connection Class</label>
                <select
                  value={newLinkForm.type}
                  onChange={(e) => setNewLinkForm({ ...newLinkForm, type: e.target.value as any })}
                  className="w-full bg-zinc-900 border border-zinc-800 p-2.5 rounded text-zinc-200 outline-none focus:border-zinc-700"
                >
                  <option value="communication">Encrypted / Voice Communication</option>
                  <option value="financial">Financial Wire / Wiretap</option>
                  <option value="operational">Operational Sighting / Logistics</option>
                  <option value="movement">Physical Movement / GPS logs</option>
                </select>
              </div>

              <div>
                <label className="block text-zinc-400 font-mono uppercase mb-1">Relationship details</label>
                <input
                  type="text"
                  placeholder="e.g. ₹4,50,000 cash transfer co-signed"
                  value={newLinkForm.relation}
                  onChange={(e) => setNewLinkForm({ ...newLinkForm, relation: e.target.value })}
                  className="w-full bg-zinc-900 border border-zinc-800 p-2.5 rounded text-zinc-200 outline-none focus:border-zinc-700"
                />
              </div>

              <div>
                <label className="block text-zinc-400 font-mono uppercase mb-1">Link Confidence Score ({newLinkForm.confidence}%)</label>
                <input
                  type="range"
                  min="30"
                  max="100"
                  value={newLinkForm.confidence}
                  onChange={(e) => setNewLinkForm({ ...newLinkForm, confidence: Number(e.target.value) })}
                  className="w-full accent-amber-500 bg-zinc-900 h-2 rounded-lg cursor-pointer"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 mt-6">
              <button
                onClick={() => setShowAddLinkModal(false)}
                className="bg-zinc-900 hover:bg-zinc-800 text-zinc-400 px-3 py-1.5 rounded text-xs border border-zinc-800"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  if (!newLinkForm.source || !newLinkForm.target || !newLinkForm.relation) {
                    return alert("Source, Target, and Relationship are required fields");
                  }
                  if (newLinkForm.source === newLinkForm.target) {
                    return alert("Source and Target cannot be the same node");
                  }
                  onAddLink(newLinkForm);
                  setShowAddLinkModal(false);
                  setNewLinkForm({ source: "", target: "", relation: "", confidence: 85, type: "operational" });
                }}
                className="bg-amber-500 hover:bg-amber-600 text-zinc-950 font-bold px-4 py-1.5 rounded text-xs"
              >
                Link Nodes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
