import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Canvas from './components/Canvas';
import InspectorLogsPanel from './components/InspectorLogsPanel';
import ImportExportModal from './components/ImportExportModal';

import { NODE_TYPES, PRESET_WORKFLOWS } from './data/nodeTemplates';
import { getExecutionOrder, simulateNodeExecution } from './utils/executionEngine';
import confetti from 'canvas-confetti';

export default function App() {
  const [activePreset, setActivePreset] = useState('seo-article');
  const [nodes, setNodes] = useState([]);
  const [connections, setConnections] = useState([]);
  const [selectedNodeId, setSelectedNodeId] = useState(null);

  // Execution State
  const [isRunning, setIsRunning] = useState(false);
  const [executionStatus, setExecutionStatus] = useState('idle'); // 'idle' | 'running' | 'completed'
  const [nodeExecutions, setNodeExecutions] = useState({});
  const [logs, setLogs] = useState([]);
  const [finalOutput, setFinalOutput] = useState('');
  const [totalTokens, setTotalTokens] = useState(0);
  const [totalCost, setTotalCost] = useState(0);

  // Modal State
  const [modalConfig, setModalConfig] = useState({ isOpen: false, mode: 'export' });

  // Load Preset on Mount or Change
  useEffect(() => {
    if (activePreset && PRESET_WORKFLOWS[activePreset]) {
      const preset = PRESET_WORKFLOWS[activePreset];
      setNodes(preset.nodes);
      setConnections(preset.connections);
      setSelectedNodeId(null);
      resetOutputs();
    }
  }, [activePreset]);

  const resetOutputs = () => {
    setNodeExecutions({});
    setLogs([]);
    setFinalOutput('');
    setTotalTokens(0);
    setTotalCost(0);
    setExecutionStatus('idle');
  };

  // Node Actions
  const handleAddNode = (type) => {
    const template = NODE_TYPES[type];
    if (!template) return;

    const newId = `node-${Date.now().toString().slice(-4)}`;
    const newNode = {
      id: newId,
      type,
      title: template.title,
      position: {
        x: Math.round(200 + Math.random() * 200),
        y: Math.round(150 + Math.random() * 150)
      },
      params: { ...template.defaultParams }
    };

    setNodes((prev) => [...prev, newNode]);
    setSelectedNodeId(newId);
  };

  const handleUpdateNodePosition = (nodeId, position) => {
    setNodes((prev) =>
      prev.map((n) => (n.id === nodeId ? { ...n, position } : n))
    );
  };

  const handleUpdateParams = (nodeId, newParams) => {
    setNodes((prev) =>
      prev.map((n) =>
        n.id === nodeId ? { ...n, params: { ...n.params, ...newParams } } : n
      )
    );
  };

  const handleDeleteNode = (nodeId) => {
    setNodes((prev) => prev.filter((n) => n.id !== nodeId));
    setConnections((prev) =>
      prev.filter((c) => c.fromNodeId !== nodeId && c.toNodeId !== nodeId)
    );
    if (selectedNodeId === nodeId) setSelectedNodeId(null);
  };

  // Connection Actions
  const handleAddConnection = (fromNodeId, fromPort, toNodeId, toPort) => {
    // Check if connection already exists
    const exists = connections.some(
      (c) =>
        c.fromNodeId === fromNodeId &&
        c.fromPort === fromPort &&
        c.toNodeId === toNodeId &&
        c.toPort === toPort
    );
    if (exists) return;

    const newConnection = {
      id: `conn-${Date.now().toString().slice(-4)}`,
      fromNodeId,
      fromPort,
      toNodeId,
      toPort
    };

    setConnections((prev) => [...prev, newConnection]);
  };

  const handleDeleteConnection = (connId) => {
    setConnections((prev) => prev.filter((c) => c.id !== connId));
  };

  // EXECUTION ENGINE RUNNER
  const handleRunPipeline = async () => {
    if (isRunning || nodes.length === 0) return;

    setIsRunning(true);
    setExecutionStatus('running');
    resetOutputs();

    const orderedNodes = getExecutionOrder(nodes, connections);
    let accumulatedLogs = [`🚀 Pipeline execution started. Total nodes: ${orderedNodes.length}`];
    setLogs([...accumulatedLogs]);

    const execResults = {};
    let runningTokens = 0;
    let lastOutput = '';

    for (let i = 0; i < orderedNodes.length; i++) {
      const node = orderedNodes[i];

      // Mark node as running
      setNodeExecutions((prev) => ({
        ...prev,
        [node.id]: { status: 'running' }
      }));

      // Gather input data from upstream connections
      const incomingConns = connections.filter((c) => c.toNodeId === node.id);
      const inputData = {};
      incomingConns.forEach((c) => {
        const sourceResult = execResults[c.fromNodeId];
        if (sourceResult?.output) {
          inputData[c.toPort] = sourceResult.output;
        }
      });

      // Simulate network & LLM inference delay
      await new Promise((res) => setTimeout(res, 800));

      const result = simulateNodeExecution(node, inputData);
      execResults[node.id] = result;

      // Update node status
      setNodeExecutions((prev) => ({
        ...prev,
        [node.id]: result
      }));

      // Log updates
      if (result.logs) {
        accumulatedLogs = [...accumulatedLogs, ...result.logs];
        setLogs([...accumulatedLogs]);
      }

      runningTokens += result.tokens || 0;
      setTotalTokens(runningTokens);
      setTotalCost(runningTokens * 0.0000025);

      if (result.output) {
        lastOutput = result.output;
      }
    }

    setFinalOutput(lastOutput);
    setIsRunning(false);
    setExecutionStatus('completed');
    setLogs((prev) => [...prev, `✅ Execution complete! Total tokens: ${runningTokens}`]);

    // Celebrate completion
    try {
      confetti({
        particleCount: 60,
        spread: 70,
        origin: { y: 0.7 }
      });
    } catch (e) {
      // Fallback
    }
  };

  // Import / Export Json
  const handleImportJson = (jsonPayload) => {
    if (jsonPayload.nodes) setNodes(jsonPayload.nodes);
    if (jsonPayload.connections) setConnections(jsonPayload.connections);
    setActivePreset('');
    resetOutputs();
  };

  const selectedNode = nodes.find((n) => n.id === selectedNodeId);

  return (
    <div className="w-screen h-screen flex flex-col bg-slate-950 text-slate-100 overflow-hidden font-sans">
      {/* Top Header Bar */}
      <Header
        activePreset={activePreset}
        onSelectPreset={setActivePreset}
        isRunning={isRunning}
        onRunPipeline={handleRunPipeline}
        onReset={resetOutputs}
        onAddNodeClick={() => handleAddNode('llm-gpt4')}
        onExport={() => setModalConfig({ isOpen: true, mode: 'export' })}
        onImport={() => setModalConfig({ isOpen: true, mode: 'import' })}
        totalTokens={totalTokens}
        totalCost={totalCost}
        executionStatus={executionStatus}
      />

      {/* Main Workspace Area */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* Left Sidebar: Node Palette */}
        <Sidebar onAddNode={handleAddNode} />

        {/* Center: Graph Canvas */}
        <Canvas
          nodes={nodes}
          connections={connections}
          selectedNodeId={selectedNodeId}
          onSelectNode={setSelectedNodeId}
          onUpdateNodePosition={handleUpdateNodePosition}
          onUpdateParams={handleUpdateParams}
          onDeleteNode={handleDeleteNode}
          onAddConnection={handleAddConnection}
          onDeleteConnection={handleDeleteConnection}
          nodeExecutions={nodeExecutions}
          isRunning={isRunning}
        />

        {/* Right Panel: Inspector & Logs */}
        <InspectorLogsPanel
          selectedNode={selectedNode}
          onUpdateParams={handleUpdateParams}
          logs={logs}
          finalOutput={finalOutput}
          isRunning={isRunning}
        />
      </div>

      {/* Import / Export JSON Modal */}
      <ImportExportModal
        isOpen={modalConfig.isOpen}
        mode={modalConfig.mode}
        onClose={() => setModalConfig({ isOpen: false, mode: 'export' })}
        currentWorkflowJson={{ nodes, connections }}
        onImportJson={handleImportJson}
      />
    </div>
  );
}
