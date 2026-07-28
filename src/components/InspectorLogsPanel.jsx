import React, { useState } from 'react';
import { Terminal, Settings, FileText, Copy, Check, Sparkles, Code } from 'lucide-react';

export default function InspectorLogsPanel({
  selectedNode,
  onUpdateParams,
  logs,
  finalOutput,
  isRunning
}) {
  const [activeTab, setActiveTab] = useState('output'); // 'inspector' | 'logs' | 'output'
  const [copied, setCopied] = useState(false);

  const handleCopyOutput = () => {
    if (!finalOutput) return;
    navigator.clipboard.writeText(finalOutput);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <aside className="w-96 glass-panel border-l border-white/10 flex flex-col h-[calc(100vh-61px)] select-none z-20">
      {/* Tab Navigation */}
      <div className="flex border-b border-white/10 bg-slate-950/60 p-1">
        <button
          onClick={() => setActiveTab('output')}
          className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
            activeTab === 'output'
              ? 'bg-indigo-600 text-white shadow-sm'
              : 'text-slate-400 hover:text-white hover:bg-slate-900'
          }`}
        >
          <FileText className="w-3.5 h-3.5" />
          <span>Output & Result</span>
        </button>

        <button
          onClick={() => setActiveTab('logs')}
          className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-all relative ${
            activeTab === 'logs'
              ? 'bg-indigo-600 text-white shadow-sm'
              : 'text-slate-400 hover:text-white hover:bg-slate-900'
          }`}
        >
          <Terminal className="w-3.5 h-3.5" />
          <span>Logs ({logs.length})</span>
          {isRunning && (
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping absolute top-2 right-2" />
          )}
        </button>

        <button
          onClick={() => setActiveTab('inspector')}
          className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
            activeTab === 'inspector'
              ? 'bg-indigo-600 text-white shadow-sm'
              : 'text-slate-400 hover:text-white hover:bg-slate-900'
          }`}
        >
          <Settings className="w-3.5 h-3.5" />
          <span>Inspector</span>
        </button>
      </div>

      {/* Tab Content Body */}
      <div className="flex-1 overflow-y-auto p-4 font-sans">
        {/* TAB 1: OUTPUT & RESULT */}
        {activeTab === 'output' && (
          <div className="space-y-4 h-full flex flex-col">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider font-mono flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                Pipeline Output
              </h3>
              {finalOutput && (
                <button
                  onClick={handleCopyOutput}
                  className="btn btn-secondary text-[11px] py-1 px-2.5"
                >
                  {copied ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-400" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>Copy Output</span>
                    </>
                  )}
                </button>
              )}
            </div>

            {finalOutput ? (
              <div className="flex-1 bg-slate-950/90 rounded-xl border border-white/10 p-4 font-mono text-xs text-slate-200 overflow-y-auto leading-relaxed whitespace-pre-wrap selection:bg-cyan-500/30">
                {finalOutput}
              </div>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-center p-6 text-slate-500 space-y-3">
                <div className="p-4 rounded-2xl bg-slate-900/60 border border-white/5">
                  <Code className="w-8 h-8 text-slate-600" />
                </div>
                <p className="text-xs">No execution output generated yet.</p>
                <p className="text-[11px] text-slate-600 max-w-xs">
                  Click <strong className="text-slate-400">Run Pipeline</strong> in the header toolbar to trigger execution across connected nodes.
                </p>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: EXECUTION LOGS */}
        {activeTab === 'logs' && (
          <div className="space-y-3 font-mono text-xs h-full flex flex-col">
            <div className="flex items-center justify-between pb-2 border-b border-white/10">
              <span className="text-[11px] text-slate-400 uppercase tracking-wider font-bold">
                Console Event Log
              </span>
              <span className="text-[10px] text-cyan-400">
                {isRunning ? '● Streaming live...' : 'Idle'}
              </span>
            </div>

            <div className="flex-1 bg-slate-950/90 rounded-xl border border-white/10 p-3 space-y-2 overflow-y-auto">
              {logs.length > 0 ? (
                logs.map((log, index) => (
                  <div key={index} className="flex gap-2 text-[11px] text-slate-300 leading-snug">
                    <span className="text-slate-600 select-none">{String(index + 1).padStart(2, '0')}</span>
                    <span className={log.includes('Reasoning') ? 'text-pink-300' : log.includes('Claude') ? 'text-purple-300' : log.includes('GPT') ? 'text-indigo-300' : 'text-cyan-300'}>
                      {log}
                    </span>
                  </div>
                ))
              ) : (
                <div className="text-slate-600 text-[11px] italic p-2">
                  Console logs will stream here during graph execution.
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 3: NODE INSPECTOR */}
        {activeTab === 'inspector' && (
          <div className="space-y-4">
            {selectedNode ? (
              <div className="space-y-4">
                <div className="p-3 rounded-xl bg-slate-900/80 border border-white/10">
                  <span className="text-[10px] uppercase font-mono text-slate-400">Selected Node</span>
                  <h3 className="text-sm font-bold text-white mt-0.5">{selectedNode.title}</h3>
                  <p className="text-[11px] text-slate-400 font-mono">ID: {selectedNode.id}</p>
                </div>

                {/* Detailed Parameters Editor */}
                <div className="space-y-3">
                  <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider font-mono">
                    Parameters & Settings
                  </h4>

                  <div>
                    <label className="text-[11px] text-slate-400 block mb-1">Node Title Label</label>
                    <input
                      type="text"
                      value={selectedNode.title || ''}
                      onChange={(e) => onUpdateParams(selectedNode.id, { title: e.target.value })}
                      className="w-full text-xs"
                    />
                  </div>

                  {selectedNode.type.startsWith('llm-') && (
                    <>
                      <div>
                        <label className="text-[11px] text-slate-400 block mb-1">Model String</label>
                        <input
                          type="text"
                          value={selectedNode.params?.model || 'default-model'}
                          onChange={(e) => onUpdateParams(selectedNode.id, { model: e.target.value })}
                          className="w-full text-xs font-mono text-cyan-300"
                        />
                      </div>

                      <div>
                        <label className="text-[11px] text-slate-400 block mb-1">System Instructions</label>
                        <textarea
                          rows={4}
                          value={selectedNode.params?.systemPrompt || ''}
                          onChange={(e) => onUpdateParams(selectedNode.id, { systemPrompt: e.target.value })}
                          className="w-full text-xs font-mono resize-none"
                        />
                      </div>
                    </>
                  )}
                </div>
              </div>
            ) : (
              <div className="text-center text-slate-500 text-xs py-12">
                Click any node card on the canvas to inspect and edit its full parameter payload.
              </div>
            )}
          </div>
        )}
      </div>
    </aside>
  );
}
