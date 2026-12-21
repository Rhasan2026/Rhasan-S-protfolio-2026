"use client";

import {
  ReactFlow,
  Background,
  BackgroundVariant,
  useNodesState,
  useEdgesState,
  addEdge,
  type Node,
  type Edge,
  type Connection,
  type NodeTypes,
  type OnConnect,
} from "@xyflow/react";
import { useEffect } from "react";
import "@xyflow/react/dist/style.css";

/**
 * RhasanStudio flow canvas — the shared n8n-like graph surface.
 * Nodes are draggable, handles are connectable (drag from a dot to wire
 * nodes together), edges animate. Every page passes its own nodeTypes.
 */
export default function FlowCanvas({
  initialNodes,
  initialEdges,
  nodeTypes,
  direction = "TB",
  className,
  ariaLabel,
}: {
  initialNodes: Node[];
  initialEdges: Edge[];
  nodeTypes: NodeTypes;
  direction?: "TB" | "LR";
  className?: string;
  ariaLabel: string;
}) {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  // Live flows (e.g. the studio pipeline) push new node/edge arrays on
  // every stage tick — sync WITHOUT wiping visitor work: user-dragged
  // positions and user-drawn edges always win over incoming defaults.
  useEffect(() => {
    setNodes((nds) =>
      initialNodes.map((n) => {
        const prev = nds.find((p) => p.id === n.id);
        // Keep the visitor's dragged position; take fresh data/accent styling.
        return prev ? { ...n, position: prev.position, selected: prev.selected } : n;
      })
    );
  }, [initialNodes, setNodes]);
  useEffect(() => {
    setEdges((eds) => {
      // Keep edges the visitor drew themselves; refresh the built-in ones.
      const custom = eds.filter((e) => !initialEdges.some((ie) => ie.id === e.id));
      return [...initialEdges, ...custom];
    });
  }, [initialEdges, setEdges]);

  const onConnect: OnConnect = (connection: Connection) => {
    // n8n-style wiring: the visitor can draw their own connections.
    setEdges((eds) =>
      addEdge(
        {
          ...connection,
          animated: true,
          style: { stroke: "#06b6d4", strokeWidth: 1.5 },
        },
        eds
      )
    );
  };

  return (
    <div
      className={`flow-canvas relative overflow-hidden rounded-3xl border border-border-subtle bg-obsidian/60 ${className ?? ""}`}
      aria-label={ariaLabel}
      role="application"
    >
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        nodeTypes={nodeTypes}
        fitView
        fitViewOptions={{ padding: 0.18 }}
        minZoom={0.55}
        maxZoom={1.4}
        // Don't hijack page scrolling — zoom via pinch/buttons only.
        zoomOnScroll={false}
        panOnScroll={false}
        zoomOnPinch
        zoomOnDoubleClick={false}
        nodesConnectable
        elementsSelectable
        proOptions={{ hideAttribution: false }}
        defaultEdgeOptions={{ animated: true }}
        connectionLineStyle={{ stroke: "#06b6d4", strokeWidth: 1.5 }}
      >
        <Background
          variant={BackgroundVariant.Dots}
          gap={28}
          size={1.4}
          color="rgba(255,255,255,0.09)"
          className={direction === "LR" ? "[&_.react-flow__background]:!bg-none" : undefined}
        />
      </ReactFlow>
    </div>
  );
}
