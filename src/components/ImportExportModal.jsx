import React, { useState } from 'react';
import { X, Copy, Check, Upload } from 'lucide-react';

export default function ImportExportModal({
  isOpen,
  mode, // 'export' | 'import'
  onClose,
  currentWorkflowJson,
  onImportJson
}) {
  const [jsonText, setJsonText] = useState(
    mode === 'export' ? JSON.stringify(currentWorkflowJson, null, 2) : ''
  );
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(jsonText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleImportSubmit = () => {
    try {
      const parsed = JSON.parse(jsonText);
      if (!parsed.nodes || !Array.isArray(parsed.nodes)) {
        throw new Error('Invalid schema: Missing "nodes" array.');
      }
      onImportJson(parsed);
      onClose();
    } catch (err) {
      setError(err.message || 'Invalid JSON format');
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md flex items-center justify-center z-50 p-4 select-none">
      <div className="glass-panel w-full max-w-2xl rounded-2xl border border-white/10 shadow-2xl flex flex-col overflow-hidden">
        {/* Modal Header */}
        <div className="flex items-center justify-between p-4 border-b border-white/10 bg-slate-900/80">
          <h3 className="text-sm font-bold text-white font-mono flex items-center gap-2">
            {mode === 'export' ? '📤 Export Workflow JSON' : '📥 Import Workflow JSON'}
          </h3>
          <button
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-4 space-y-3 font-mono text-xs">
          <p className="text-slate-400 text-[11px]">
            {mode === 'export'
              ? 'Copy this JSON schema to save or transfer your AI pipeline structure.'
              : 'Paste a valid NEXUS AI workflow JSON payload below to reconstruct the node graph.'}
          </p>

          <textarea
            value={jsonText}
            onChange={(e) => {
              setJsonText(e.target.value);
              setError('');
            }}
            rows={12}
            className="w-full bg-slate-950 text-cyan-300 p-3 rounded-xl border border-white/10 resize-none font-mono text-xs focus:ring-1 focus:ring-cyan-400"
            placeholder={mode === 'import' ? '{\n  "nodes": [...],\n  "connections": [...]\n}' : ''}
          />

          {error && (
            <p className="text-rose-400 text-xs font-semibold">
              ⚠️ {error}
            </p>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-white/10 bg-slate-900/80 flex items-center justify-end gap-2">
          <button onClick={onClose} className="btn btn-secondary text-xs">
            Cancel
          </button>

          {mode === 'export' ? (
            <button onClick={handleCopy} className="btn btn-primary text-xs">
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied to Clipboard' : 'Copy JSON'}</span>
            </button>
          ) : (
            <button onClick={handleImportSubmit} className="btn btn-accent text-xs">
              <Upload className="w-3.5 h-3.5" />
              <span>Load Pipeline</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
