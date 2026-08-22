"use client";

import { useMemo } from "react";
import {
  ReactFlow,
  Background,
  Controls,
  Handle,
  Position,
  MarkerType,
  type Node,
  type Edge,
  type NodeProps,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { KIND_META } from "@/lib/kinds";
import type { Diagram, NodeKind } from "@/lib/types";

// Grid → pixel geometry (generous horizontal gap so short edge labels sit in the gap, not on a node)
const CW = 172;
const CH = 64;
const GX = 104;
const GY = 56;

type CardData = {
  title: string;
  subtitle?: string;
  kind: NodeKind;
  width: number;
};

const HANDLE_STYLE = { opacity: 0, width: 1, height: 1, border: "none", minWidth: 0, minHeight: 0 };

function CardNode({ data }: NodeProps<Node<CardData>>) {
  const m = KIND_META[data.kind];
  return (
    <div
      style={{
        width: data.width,
        minHeight: CH,
        background: m.fill,
        border: `1.4px solid ${m.stroke}`,
        borderLeft: `5px solid ${m.stroke}`,
        borderRadius: 12,
        padding: "9px 12px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        fontFamily: "var(--font-body)",
        boxSizing: "border-box",
      }}
    >
      {/* target + source handles on all four sides (invisible) */}
      <Handle id="t-top" type="target" position={Position.Top} style={HANDLE_STYLE} isConnectable={false} />
      <Handle id="t-left" type="target" position={Position.Left} style={HANDLE_STYLE} isConnectable={false} />
      <Handle id="t-bottom" type="target" position={Position.Bottom} style={HANDLE_STYLE} isConnectable={false} />
      <Handle id="t-right" type="target" position={Position.Right} style={HANDLE_STYLE} isConnectable={false} />
      <Handle id="s-top" type="source" position={Position.Top} style={HANDLE_STYLE} isConnectable={false} />
      <Handle id="s-left" type="source" position={Position.Left} style={HANDLE_STYLE} isConnectable={false} />
      <Handle id="s-bottom" type="source" position={Position.Bottom} style={HANDLE_STYLE} isConnectable={false} />
      <Handle id="s-right" type="source" position={Position.Right} style={HANDLE_STYLE} isConnectable={false} />

      <div style={{ fontSize: 12.5, fontWeight: 700, lineHeight: 1.15, color: m.text }}>{data.title}</div>
      {data.subtitle && (
        <div style={{ fontSize: 10.5, lineHeight: 1.25, marginTop: 3, color: "var(--color-muted)" }}>
          {data.subtitle}
        </div>
      )}
    </div>
  );
}

const nodeTypes = { card: CardNode };

export function FlowDiagram({
  diagram,
  ariaLabel,
  height = 460,
}: {
  diagram: Diagram;
  ariaLabel: string;
  height?: number;
}) {
  const { nodes, edges } = useMemo(() => {
    const posById = new Map(diagram.nodes.map((n) => [n.id, n]));

    const nodes: Node<CardData>[] = diagram.nodes.map((n) => {
      const span = n.colSpan ?? 1;
      return {
        id: n.id,
        type: "card",
        position: { x: n.col * (CW + GX), y: n.row * (CH + GY) },
        data: {
          title: n.title,
          subtitle: n.subtitle,
          kind: n.kind,
          width: span * CW + (span - 1) * GX,
        },
        draggable: true,
        selectable: false,
      };
    });

    const edges: Edge[] = diagram.edges.map((e, i) => {
      const a = posById.get(e.from);
      const b = posById.get(e.to);
      let sourceHandle = "s-right";
      let targetHandle = "t-left";
      if (a && b) {
        if (b.row > a.row) {
          sourceHandle = "s-bottom";
          targetHandle = "t-top";
        } else if (b.row < a.row) {
          sourceHandle = "s-top";
          targetHandle = "t-bottom";
        } else if (b.col < a.col) {
          sourceHandle = "s-left";
          targetHandle = "t-right";
        }
      }
      return {
        id: `e-${i}`,
        source: e.from,
        target: e.to,
        sourceHandle,
        targetHandle,
        label: e.label,
        type: "smoothstep",
        pathOptions: { borderRadius: 14 },
        animated: false,
        style: { stroke: "#8a8f98", strokeWidth: 1.5, strokeDasharray: e.dashed ? "5 5" : undefined },
        markerEnd: { type: MarkerType.ArrowClosed, width: 16, height: 16, color: "#8a8f98" },
        labelStyle: { fontSize: 11, fontFamily: "var(--font-body)", fill: "#2a2a2a", fontWeight: 600 },
        labelBgStyle: { fill: "#ffffff", fillOpacity: 0.95 },
        labelBgPadding: [7, 4] as [number, number],
        labelBgBorderRadius: 6,
      };
    });

    return { nodes, edges };
  }, [diagram]);

  return (
    <div
      className="rounded-[18px] border border-line bg-card overflow-hidden"
      style={{ height }}
      role="img"
      aria-label={ariaLabel}
    >
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        fitView
        fitViewOptions={{ padding: 0.15 }}
        minZoom={0.3}
        maxZoom={2}
        nodesDraggable={false}
        nodesConnectable={false}
        elementsSelectable={false}
        zoomOnScroll={false}
        panOnScroll={false}
        panOnDrag={false}
        zoomOnDoubleClick={false}
        preventScrolling={false}
        proOptions={{ hideAttribution: false }}
      >
        <Background color="#e6e6e6" gap={22} size={1} />
        <Controls showInteractive={false} />
      </ReactFlow>
    </div>
  );
}
