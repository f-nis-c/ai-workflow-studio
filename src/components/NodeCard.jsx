import React from 'react';
import * as Icons from 'lucide-react';
import { NODE_TYPES } from '../data/nodeTemplates';

export default function NodeCard({
  node,
  isSelected,
  onSelect,
  onUpdateParams,
  onDelete,
  onStartConnection,
  onEndConnection,
  execStatus,
  execData
}) {
  const template = NODE_TYPES[node.type] || {
    title: 'Custom Node',
    icon: 'Box',
    color: '#6366f1',
    inputs: ['input'],
    outputs: ['output']
  };

  const IconComponent = Icons[template.icon] || Icons.Box;

  return (
    <div
      onClick={(e) => {
        e.stopPropagation();
        onSelect(node.id);
      }}
      className={`absolute rounded-xl glass-panel w-72 transition-shadow select-none ${
        isSelected ? 'border-cyan-400/80 shadow-2xl ring-1 ring-cyan-400/30' : 'border-white/10 hover:border-white/20'
      } ${execStatus === 'running' ? 'node-running' : ''}`}
      style={{
        left: node.position.x,
        top: node.position.y,
        boxShadow: isSelected ? '0 0 25px rgba(6, 182, 212, 0.25)' : undefined
      }}
    >
      {/* Node Header */}
      <div 
        className="node-header flex items-center justify-between p-3 border-b border-white/10 rounded-t-xl cursor-grab active:cursor-grabbing bg-slate-900/60"
        style={{ borderTop: `3px solid ${template.color}` }}
      >
        <div className="flex items-center gap-2">
          <div 
            className="p-1.5 rounded-lg bg-slate-950/80"
            style={{ color: template.color }}
          >
            <IconComponent className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-white tracking-wide">
              {node.title || template.title}
            </h4>
            <span className="text-[10px] font-mono text-slate-400">
              {node.id}
            </span>
          </div>
        </div>

        {/* Execution Status or Delete */}
        <div className="flex items-center gap-1">
          {execStatus === 'running' && (
            <div className="w-4 h-4 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin" />
          )}
          {execStatus === 'completed' && (
            <Icons.CheckCircle2 className="w-4 h-4 text-emerald-400" />
          )}
          
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete(node.id);
            }}
            className="p-1 text-slate-500 hover:text-rose-400 hover:bg-slate-800 rounded transition-colors"
            title="Delete Node"
          >
            <Icons.Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Input Ports (Left) */}
      <div className="relative">
        <div className="absolute -left-3 top-2 flex flex-col gap-3">
          {template.inputs.map((portName) => (
            <div
              key={portName}
              onClick={(e) => {
                e.stopPropagation();
                onEndConnection(node.id, portName);
              }}
              className="group flex items-center gap-1.5 cursor-pointer"
              title={`Input Port: ${portName}`}
            >
              <div className="w-3.5 h-3.5 rounded-full bg-slate-900 border-2 border-cyan-400 group-hover:scale-125 group-hover:bg-cyan-400 transition-all shadow-sm shadow-cyan-500/50" />
              <span className="text-[10px] font-mono text-slate-400 group-hover:text-cyan-300">
                {portName}
              </span>
            </div>
          ))}
        </div>

        {/* Output Ports (Right) */}
        <div className="absolute -right-3 top-2 flex flex-col gap-3 items-end">
          {template.outputs.map((portName) => (
            <div
              key={portName}
              onClick={(e) => {
                e.stopPropagation();
                onStartConnection(node.id, portName);
              }}
              className="group flex items-center gap-1.5 cursor-pointer"
              title={`Output Port: ${portName} (Click to wire)`}
            >
              <span className="text-[10px] font-mono text-slate-400 group-hover:text-purple-300">
                {portName}
              </span>
              <div className="w-3.5 h-3.5 rounded-full bg-slate-900 border-2 border-purple-500 group-hover:scale-125 group-hover:bg-purple-500 transition-all shadow-sm shadow-purple-500/50" />
            </div>
          ))}
        </div>

        {/* Node Body / Inline Parameters */}
        <div className="p-3 text-xs space-y-2 bg-slate-950/40 rounded-b-xl">
          {node.type === 'input-prompt' && (
            <div>
              <label className="text-[10px] font-medium text-slate-400 uppercase tracking-wider block mb-1">
                Prompt Template
              </label>
              <textarea
                value={node.params?.prompt || ''}
                onChange={(e) => onUpdateParams(node.id, { prompt: e.target.value })}
                rows={3}
                className="w-full text-xs bg-slate-900/90 text-white resize-none"
                placeholder="Enter prompt text..."
              />
            </div>
          )}

          {node.type === 'doc-context' && (
            <div>
              <label className="text-[10px] font-medium text-slate-400 uppercase tracking-wider block mb-1">
                System Context
              </label>
              <textarea
                value={node.params?.contextText || ''}
                onChange={(e) => onUpdateParams(node.id, { contextText: e.target.value })}
                rows={3}
                className="w-full text-xs bg-slate-900/90 text-white resize-none"
                placeholder="Enter rules or context..."
              />
            </div>
          )}

          {(node.type === 'llm-gpt4' || node.type === 'llm-claude') && (
            <div className="space-y-2">
              <div>
                <label className="text-[10px] font-medium text-slate-400 uppercase tracking-wider block mb-1">
                  System Instructions
                </label>
                <input
                  type="text"
                  value={node.params?.systemPrompt || ''}
                  onChange={(e) => onUpdateParams(node.id, { systemPrompt: e.target.value })}
                  className="w-full text-xs bg-slate-900/90 text-white"
                  placeholder="You are an AI assistant..."
                />
              </div>
              <div className="flex items-center justify-between text-[10px] text-slate-400 font-mono">
                <span>Temp: {node.params?.temperature ?? 0.7}</span>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.1"
                  value={node.params?.temperature ?? 0.7}
                  onChange={(e) => onUpdateParams(node.id, { temperature: parseFloat(e.target.value) })}
                  className="w-24 accent-indigo-500 cursor-pointer"
                />
              </div>
            </div>
          )}

          {node.type === 'llm-deepseek' && (
            <div>
              <label className="text-[10px] font-medium text-slate-400 uppercase tracking-wider block mb-1">
                Reasoning Effort
              </label>
              <select
                value={node.params?.reasoningEffort || 'high'}
                onChange={(e) => onUpdateParams(node.id, { reasoningEffort: e.target.value })}
                className="w-full text-xs bg-slate-900/90 text-white"
              >
                <option value="low">Low (Fast)</option>
                <option value="medium">Medium</option>
                <option value="high">High (Deep R1 Chain)</option>
              </select>
            </div>
          )}

          {node.type === 'tool-search' && (
            <div>
              <label className="text-[10px] font-medium text-slate-400 uppercase tracking-wider block mb-1">
                Max Search Results
              </label>
              <input
                type="number"
                min="1"
                max="10"
                value={node.params?.numResults || 5}
                onChange={(e) => onUpdateParams(node.id, { numResults: parseInt(e.target.value) || 5 })}
                className="w-full text-xs bg-slate-900/90 text-white"
              />
            </div>
          )}

          {node.type === 'output-code' && (
            <div>
              <label className="text-[10px] font-medium text-slate-400 uppercase tracking-wider block mb-1">
                Language Highlight
              </label>
              <select
                value={node.params?.language || 'typescript'}
                onChange={(e) => onUpdateParams(node.id, { language: e.target.value })}
                className="w-full text-xs bg-slate-900/90 text-white"
              >
                <option value="typescript">TypeScript</option>
                <option value="javascript">JavaScript</option>
                <option value="python">Python</option>
                <option value="rust">Rust</option>
              </select>
            </div>
          )}

          {/* Node Output Preview snippet if available */}
          {execData?.output && (
            <div className="mt-2 pt-2 border-t border-white/5 font-mono text-[10px] text-cyan-300 truncate">
              ✓ Output ({execData.tokens} tokens)
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
