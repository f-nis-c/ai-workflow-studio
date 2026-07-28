import React, { useState, useRef, useEffect } from 'react';
import NodeCard from './NodeCard';
import { ZoomIn, ZoomOut, Maximize2 } from 'lucide-react';

export default function Canvas({
  nodes,
  connections,
  selectedNodeId,
  onSelectNode,
  onUpdateNodePosition,
  onUpdateParams,
  onDeleteNode,
  onAddConnection,
  onDeleteConnection,
  nodeExecutions,
  isRunning
}) {
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState(false);
  const [panStart, setPanStart] = useState({ x: 0, y: 0 });

  // Wiring state
  const [wiringFrom, setWiringFrom] = useState(null); // { nodeId, portName }
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const canvasRef = useRef(null);

  // Dragging node state
  const [draggingNode, setDraggingNode] = useState(null); // { id, startX, startY, origX, origY }

  // Canvas Pan Handler
  const handleMouseDown = (e) => {
    // If user clicked background canvas
    if (e.target === canvasRef.current || e.target.classList.contains('canvas-grid')) {
      setIsPanning(true);
      setPanStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
      onSelectNode(null);
    }
  };

  const handleMouseMove = (e) => {
    // Relative mouse position inside canvas for wiring line
    if (canvasRef.current) {
      const rect = canvasRef.current.getBoundingClientRect();
      setMousePos({
        x: (e.clientX - rect.left - pan.x) / zoom,
        y: (e.clientY - rect.top - pan.y) / zoom
      });
    }

    if (isPanning) {
      setPan({
        x: e.clientX - panStart.x,
        y: e.clientY - panStart.y
      });
    }

    if (draggingNode) {
      const dx = (e.clientX - draggingNode.startX) / zoom;
      const dy = (e.clientY - draggingNode.startY) / zoom;
      onUpdateNodePosition(draggingNode.id, {
        x: Math.round(draggingNode.origX + dx),
        y: Math.round(draggingNode.origY + dy)
      });
    }
  };

  const handleMouseUp = () => {
    setIsPanning(false);
    setDraggingNode(null);
  };

  // Node Dragging Start
  const handleNodeHeaderMouseDown = (e, nodeId) => {
    e.stopPropagation();
    const node = nodes.find(n => n.id === nodeId);
    if (!node) return;
    setDraggingNode({
      id: nodeId,
      startX: e.clientX,
      startY: e.clientY,
      origX: node.position.x,
      origY: node.position.y
    });
    onSelectNode(nodeId);
  };

  // Connection Wire Logic
  const handleStartConnection = (nodeId, portName) => {
    setWiringFrom({ nodeId, portName });
  };

  const handleEndConnection = (toNodeId, toPort) => {
    if (wiringFrom && wiringFrom.nodeId !== toNodeId) {
      onAddConnection(wiringFrom.nodeId, wiringFrom.portName, toNodeId, toPort);
    }
    setWiringFrom(null);
  };

  // Helper to compute port coordinates relative to node card
  const getPortCoordinates = (nodeId, portName, isOutput) => {
    const node = nodes.find(n => n.id === nodeId);
    if (!node) return { x: 0, y: 0 };

    // Node card dimensions: width 288px (w-72)
    const cardWidth = 288;
    const x = isOutput ? node.position.x + cardWidth - 6 : node.position.x + 6;
    const y = node.position.y + 46; // Approximate vertical alignment of top port pin
    return { x, y };
  };

  return (
    <div
      ref={canvasRef}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      className="canvas-grid flex-1 relative overflow-hidden cursor-crosshair select-none"
    >
      {/* Zoom Controls */}
      <div className="absolute bottom-6 left-6 glass-panel p-1.5 rounded-xl flex items-center gap-1 z-30 shadow-lg">
        <button
          onClick={() => setZoom(prev => Math.min(prev + 0.15, 2))}
          className="p-2 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
          title="Zoom In"
        >
          <ZoomIn className="w-4 h-4" />
        </button>
        <span className="text-xs font-mono text-cyan-400 px-2 min-w-[50px] text-center">
          {Math.round(zoom * 100)}%
        </span>
        <button
          onClick={() => setZoom(prev => Math.max(prev - 0.15, 0.4))}
          className="p-2 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
          title="Zoom Out"
        >
          <ZoomOut className="w-4 h-4" />
        </button>
        <div className="w-[1px] h-4 bg-white/10 mx-1" />
        <button
          onClick={() => { setZoom(1); setPan({ x: 0, y: 0 }); }}
          className="p-2 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
          title="Reset Canvas View"
        >
          <Maximize2 className="w-4 h-4" />
        </button>
      </div>

      {/* Transform Container for Pan & Zoom */}
      <div
        className="w-full h-full absolute inset-0 origin-top-left"
        style={{
          transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`
        }}
      >
        {/* SVG Bezier Wire Paths Layer */}
        <svg className="w-[8000px] h-[8000px] absolute inset-0 pointer-events-none z-10 overflow-visible">
          <defs>
            <linearGradient id="wireGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#a855f7" />
              <stop offset="100%" stopColor="#06b6d4" />
            </linearGradient>
            <filter id="wireGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Existing Connections */}
          {connections.map((conn) => {
            const start = getPortCoordinates(conn.fromNodeId, conn.fromPort, true);
            const end = getPortCoordinates(conn.toNodeId, conn.toPort, false);
            const dx = Math.max(Math.abs(end.x - start.x) * 0.5, 60);
            const pathD = `M ${start.x} ${start.y} C ${start.x + dx} ${start.y}, ${end.x - dx} ${end.y}, ${end.x} ${end.y}`;

            const isNodeActive = nodeExecutions[conn.fromNodeId]?.status === 'completed' || isRunning;

            return (
              <g key={conn.id} className="group pointer-events-auto cursor-pointer" onClick={() => onDeleteConnection(conn.id)}>
                {/* Invisible wide stroke for easy click selection */}
                <path
                  d={pathD}
                  fill="none"
                  stroke="transparent"
                  strokeWidth="20"
                />
                {/* Glow layer */}
                <path
                  d={pathD}
                  fill="none"
                  stroke={isNodeActive ? 'url(#wireGradient)' : '#475569'}
                  strokeWidth={isNodeActive ? '4' : '2'}
                  filter="url(#wireGlow)"
                  opacity={isNodeActive ? 0.8 : 0.4}
                />
                {/* Core animated wire path */}
                <path
                  d={pathD}
                  fill="none"
                  stroke={isNodeActive ? 'url(#wireGradient)' : '#64748b'}
                  strokeWidth="2.5"
                  className={isRunning ? 'wire-animated' : ''}
                />
              </g>
            );
          })}

          {/* Active Pending Wire Line while dragging connection */}
          {wiringFrom && (() => {
            const start = getPortCoordinates(wiringFrom.nodeId, wiringFrom.portName, true);
            const dx = Math.max(Math.abs(mousePos.x - start.x) * 0.5, 50);
            const pendingD = `M ${start.x} ${start.y} C ${start.x + dx} ${start.y}, ${mousePos.x - dx} ${mousePos.y}, ${mousePos.x} ${mousePos.y}`;
            return (
              <path
                d={pendingD}
                fill="none"
                stroke="#06b6d4"
                strokeWidth="2.5"
                strokeDasharray="6 4"
                className="animate-pulse"
              />
            );
          })()}
        </svg>

        {/* Node Cards Layer */}
        <div className="relative z-20">
          {nodes.map((node) => (
            <div
              key={node.id}
              onMouseDown={(e) => handleNodeHeaderMouseDown(e, node.id)}
            >
              <NodeCard
                node={node}
                isSelected={node.id === selectedNodeId}
                onSelect={onSelectNode}
                onUpdateParams={onUpdateParams}
                onDelete={onDeleteNode}
                onStartConnection={handleStartConnection}
                onEndConnection={handleEndConnection}
                execStatus={nodeExecutions[node.id]?.status}
                execData={nodeExecutions[node.id]}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
