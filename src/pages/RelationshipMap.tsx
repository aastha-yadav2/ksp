import React from "react";
import { useCaseIntelligence } from "../contexts/CaseIntelligenceContext";
import RelationshipGraph from "../components/RelationshipGraph";

export const RelationshipMap: React.FC = () => {
  const {
    nodes,
    links,
    inferredLinks,
    addNode,
    addLink,
    triggerAIDiscovery,
    aiDiscoveryLoading,
    activeCaseId
  } = useCaseIntelligence();

  return (
    <div className="flex flex-col h-full gap-4 animate-fadeIn" id="full-network-graph-view">
      <div className="bg-bento-card border border-bento-border rounded-xl p-4 shadow-2xl relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-bold text-zinc-100 uppercase font-mono tracking-wider">Syndicate Link Discovery Network</h2>
          <p className="text-xs text-zinc-500 mt-1">
            Trace links between suspects, vehicles, bank routing codes, and physical warehouses. Toggle Gemini overlays for latent correlations.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className="bg-blue-500/10 text-blue-400 border border-blue-500/20 text-[10px] font-mono px-3 py-1 rounded-lg">
            TOTAL SYNDICATE NODES: {nodes.length}
          </span>
        </div>
      </div>

      <div className="flex-1 min-h-[550px]" id="network-canvas-container">
        <RelationshipGraph
          nodes={nodes}
          links={links}
          inferredLinks={inferredLinks}
          onAddNode={addNode}
          onAddLink={addLink}
          onTriggerAIDiscovery={triggerAIDiscovery}
          aiDiscoveryLoading={aiDiscoveryLoading}
          activeCaseId={activeCaseId}
        />
      </div>
    </div>
  );
};
export default RelationshipMap;
