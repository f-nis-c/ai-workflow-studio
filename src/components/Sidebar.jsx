import React, { useState } from 'react';
import { NODE_TYPES } from '../data/nodeTemplates';
import * as Icons from 'lucide-react';

export default function Sidebar({ onAddNode }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const categories = ['All', 'Inputs', 'AI Engines', 'Tools', 'Logic', 'Outputs'];

  const getIconComponent = (iconName) => {
    const Icon = Icons[iconName] || Icons.Box;
    return <Icon className="w-4 h-4" />;
  };

  const filteredNodes = Object.values(NODE_TYPES).filter(node => 
    activeCategory === 'All' || node.category === activeCategory
  );

  return (
    <aside className="w-64 glass-panel border-r border-white/10 flex flex-col h-[calc(100vh-61px)] select-none z-20">
      <div className="p-4 border-b border-white/10">
        <h2 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-2 font-mono">
          Node Palette
        </h2>
        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-1">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-2 py-1 rounded text-[11px] font-medium transition-all ${
                activeCategory === cat
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-slate-900/60 text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Nodes List */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        {filteredNodes.map((nodeTemplate) => (
          <div
            key={nodeTemplate.type}
            onClick={() => onAddNode(nodeTemplate.type)}
            className="group p-3 rounded-xl bg-slate-900/60 border border-white/5 hover:border-indigo-500/40 hover:bg-slate-800/80 transition-all cursor-pointer shadow-sm relative overflow-hidden"
          >
            <div
              className="absolute left-0 top-0 bottom-0 w-1 transition-all group-hover:w-1.5"
              style={{ backgroundColor: nodeTemplate.color }}
            />
            <div className="flex items-center justify-between pl-2">
              <div className="flex items-center gap-2.5">
                <div 
                  className="p-1.5 rounded-lg bg-slate-950/80 border border-white/5"
                  style={{ color: nodeTemplate.color }}
                >
                  {getIconComponent(nodeTemplate.icon)}
                </div>
                <div>
                  <h3 className="text-xs font-semibold text-white group-hover:text-cyan-300 transition-colors">
                    {nodeTemplate.title}
                  </h3>
                  <span className="text-[10px] text-slate-400">
                    {nodeTemplate.category}
                  </span>
                </div>
              </div>
              <Icons.Plus className="w-3.5 h-3.5 text-slate-500 group-hover:text-white transition-colors" />
            </div>
          </div>
        ))}
      </div>

      {/* Workflow Stats / Tips Footer */}
      <div className="p-3 border-t border-white/10 bg-slate-950/40 text-[11px] text-slate-400 font-mono">
        <div className="flex items-center justify-between text-slate-300 mb-1">
          <span>💡 Pro Tip:</span>
        </div>
        <p className="text-[10px] leading-relaxed text-slate-400">
          Click or drag nodes into the canvas. Connect output ports (right) to input ports (left) to form your pipeline.
        </p>
      </div>
    </aside>
  );
}
