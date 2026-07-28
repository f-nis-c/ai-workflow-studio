import React from 'react';
import { Play, RotateCcw, Plus, Download, Upload, Zap, Sparkles, CheckCircle2, AlertCircle } from 'lucide-react';
import { PRESET_WORKFLOWS } from '../data/nodeTemplates';

export default function Header({
  activePreset,
  onSelectPreset,
  isRunning,
  onRunPipeline,
  onReset,
  onAddNodeClick,
  onExport,
  onImport,
  totalTokens,
  totalCost,
  executionStatus
}) {
  return (
    <header className="glass-panel flex items-center justify-between px-6 py-3 border-b border-white/10 z-30 relative select-none">
      {/* Brand & Logo */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-cyan-400 p-[1px] shadow-lg shadow-indigo-500/20">
          <div className="w-full h-full bg-slate-950 rounded-[11px] flex items-center justify-center">
            <Zap className="w-5 h-5 text-cyan-400 fill-cyan-400/20" />
          </div>
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-base font-bold tracking-tight text-white font-mono">
              NEXUS<span className="text-cyan-400">.AI</span>
            </h1>
            <span className="badge badge-purple text-[10px]">Pipeline Studio</span>
          </div>
          <p className="text-[11px] text-slate-400">Visual LLM Prompt & Workflow Graph</p>
        </div>
      </div>

      {/* Preset Selector */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 bg-slate-900/80 px-3 py-1.5 rounded-lg border border-white/10 text-xs">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span className="text-slate-400 font-medium">Preset:</span>
          <select
            value={activePreset}
            onChange={(e) => onSelectPreset(e.target.value)}
            className="bg-transparent text-white font-medium border-none p-0 focus:ring-0 cursor-pointer text-xs"
          >
            <option value="" className="bg-slate-900">Custom Canvas Workflow</option>
            {Object.entries(PRESET_WORKFLOWS).map(([key, preset]) => (
              <option key={key} value={key} className="bg-slate-900">
                {preset.name}
              </option>
            ))}
          </select>
        </div>

        {/* Add Node Button */}
        <button
          onClick={onAddNodeClick}
          className="btn btn-secondary text-xs"
          title="Add Node to Canvas"
        >
          <Plus className="w-4 h-4 text-cyan-400" />
          <span>Add Node</span>
        </button>

        {/* Run Pipeline Button */}
        <button
          onClick={onRunPipeline}
          disabled={isRunning}
          className={`btn ${isRunning ? 'btn-secondary' : 'btn-primary'} text-xs px-5`}
        >
          {isRunning ? (
            <>
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              <span>Executing Flow...</span>
            </>
          ) : (
            <>
              <Play className="w-4 h-4 fill-white" />
              <span>Run Pipeline</span>
            </>
          )}
        </button>

        <button
          onClick={onReset}
          className="btn btn-secondary text-xs p-2"
          title="Reset Outputs & Execution State"
        >
          <RotateCcw className="w-4 h-4 text-slate-400" />
        </button>
      </div>

      {/* Stats & Tools */}
      <div className="flex items-center gap-4">
        {/* Token & Cost Meter */}
        <div className="flex items-center gap-3 bg-slate-900/60 px-3 py-1.5 rounded-lg border border-white/5 font-mono text-[11px]">
          <div>
            <span className="text-slate-500">Tokens: </span>
            <span className="text-cyan-400 font-semibold">{totalTokens.toLocaleString()}</span>
          </div>
          <div className="w-[1px] h-3 bg-white/10" />
          <div>
            <span className="text-slate-500">Est. Cost: </span>
            <span className="text-emerald-400 font-semibold">${totalCost.toFixed(4)}</span>
          </div>
        </div>

        {/* Status Pill */}
        {executionStatus === 'running' && (
          <div className="badge badge-cyan animate-pulse">
            ● Running
          </div>
        )}
        {executionStatus === 'completed' && (
          <div className="badge badge-emerald gap-1">
            <CheckCircle2 className="w-3 h-3" /> Done
          </div>
        )}

        {/* Import / Export */}
        <div className="flex items-center gap-1">
          <button
            onClick={onExport}
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-md transition-colors"
            title="Export Workflow JSON"
          >
            <Download className="w-4 h-4" />
          </button>
          <button
            onClick={onImport}
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-md transition-colors"
            title="Import Workflow JSON"
          >
            <Upload className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
