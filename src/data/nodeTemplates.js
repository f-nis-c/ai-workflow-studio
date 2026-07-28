export const NODE_TYPES = {
  // Inputs
  'input-prompt': {
    type: 'input-prompt',
    title: 'User Prompt Input',
    category: 'Inputs',
    icon: 'MessageSquare',
    color: '#06b6d4', // Cyan
    inputs: [],
    outputs: ['output'],
    defaultParams: {
      prompt: 'Write an in-depth technical overview of WebAssembly and its performance implications in modern web applications.'
    }
  },
  'doc-context': {
    type: 'doc-context',
    title: 'Document Context',
    category: 'Inputs',
    icon: 'FileText',
    color: '#3b82f6', // Blue
    inputs: [],
    outputs: ['output'],
    defaultParams: {
      contextText: 'System Context: Ensure high technical rigor, include code blocks, compare JS vs Wasm benchmark numbers, and discuss memory management.'
    }
  },

  // AI Engines
  'llm-gpt4': {
    type: 'llm-gpt4',
    title: 'GPT-4o Engine',
    category: 'AI Engines',
    icon: 'Cpu',
    color: '#6366f1', // Indigo
    inputs: ['input', 'context'],
    outputs: ['output'],
    defaultParams: {
      model: 'gpt-4o-2024-08-06',
      temperature: 0.7,
      maxTokens: 2048,
      systemPrompt: 'You are an expert software engineer and technical architect. Provide detailed, well-structured, clear explanations.'
    }
  },
  'llm-claude': {
    type: 'llm-claude',
    title: 'Claude 3.5 Sonnet',
    category: 'AI Engines',
    icon: 'Sparkles',
    color: '#a855f7', // Purple
    inputs: ['input', 'context'],
    outputs: ['output'],
    defaultParams: {
      model: 'claude-3-5-sonnet-20241022',
      temperature: 0.5,
      maxTokens: 2500,
      systemPrompt: 'You are a master technical writer. Polish, structure, and eliminate fluff while preserving exact technical accuracy.'
    }
  },
  'llm-deepseek': {
    type: 'llm-deepseek',
    title: 'DeepSeek R1 Reasoner',
    category: 'AI Engines',
    icon: 'BrainCircuit',
    color: '#ec4899', // Pink
    inputs: ['input'],
    outputs: ['reasoning', 'output'],
    defaultParams: {
      model: 'deepseek-r1-reasoning',
      reasoningEffort: 'high',
      systemPrompt: 'Analyze edge cases, performance trade-offs, and algorithmic efficiency step-by-step.'
    }
  },

  // Tools & Logic
  'tool-search': {
    type: 'tool-search',
    title: 'Web Search API',
    category: 'Tools',
    icon: 'Globe',
    color: '#10b981', // Emerald
    inputs: ['query'],
    outputs: ['results'],
    defaultParams: {
      numResults: 5,
      searchDepth: 'advanced',
      domainsFilter: 'developer.mozilla.org, github.com, arxiv.org'
    }
  },
  'router-intent': {
    type: 'router-intent',
    title: 'Intent Classifier',
    category: 'Logic',
    icon: 'GitBranch',
    color: '#f59e0b', // Amber
    inputs: ['input'],
    outputs: ['routeA', 'routeB'],
    defaultParams: {
      condition: 'Contains Code or Technical Specification'
    }
  },

  // Outputs
  'output-markdown': {
    type: 'output-markdown',
    title: 'Markdown Article',
    category: 'Outputs',
    icon: 'Eye',
    color: '#14b8a6', // Teal
    inputs: ['input'],
    outputs: [],
    defaultParams: {
      renderStyle: 'github-flavored-markdown'
    }
  },
  'output-code': {
    type: 'output-code',
    title: 'Code Snippet Box',
    category: 'Outputs',
    icon: 'Code',
    color: '#8b5cf6', // Violet
    inputs: ['input'],
    outputs: [],
    defaultParams: {
      language: 'javascript'
    }
  }
};

export const PRESET_WORKFLOWS = {
  'seo-article': {
    id: 'seo-article',
    name: '🚀 Technical Article Synthesizer',
    description: 'Pipeline: Input Query ➔ Web Search ➔ GPT-4o Initial Draft ➔ Claude 3.5 Sonnet Polisher ➔ Markdown Output',
    nodes: [
      {
        id: 'node-1',
        type: 'input-prompt',
        position: { x: 50, y: 150 },
        params: {
          prompt: 'Explain WebAssembly SIMD operations and multithreading in modern web browsers.'
        }
      },
      {
        id: 'node-2',
        type: 'tool-search',
        position: { x: 380, y: 80 },
        params: {
          numResults: 5,
          searchDepth: 'advanced'
        }
      },
      {
        id: 'node-3',
        type: 'llm-gpt4',
        position: { x: 720, y: 120 },
        params: {
          temperature: 0.7,
          systemPrompt: 'Draft an extensive technical deep-dive incorporating the web search results.'
        }
      },
      {
        id: 'node-4',
        type: 'llm-claude',
        position: { x: 1060, y: 140 },
        params: {
          temperature: 0.3,
          systemPrompt: 'Refine into crisp, published-ready GitHub Markdown with headings, code examples, and clear summaries.'
        }
      },
      {
        id: 'node-5',
        type: 'output-markdown',
        position: { x: 1400, y: 150 },
        params: {
          renderStyle: 'github-flavored-markdown'
        }
      }
    ],
    connections: [
      { id: 'conn-1', fromNodeId: 'node-1', fromPort: 'output', toNodeId: 'node-2', toPort: 'query' },
      { id: 'conn-2', fromNodeId: 'node-1', fromPort: 'output', toNodeId: 'node-3', toPort: 'input' },
      { id: 'conn-3', fromNodeId: 'node-2', fromPort: 'results', toNodeId: 'node-3', toPort: 'context' },
      { id: 'conn-4', fromNodeId: 'node-3', fromPort: 'output', toNodeId: 'node-4', toPort: 'input' },
      { id: 'conn-5', fromNodeId: 'node-4', fromPort: 'output', toNodeId: 'node-5', toPort: 'input' }
    ]
  },
  'code-optimizer': {
    id: 'code-optimizer',
    name: '⚡ Code Refactor & DeepSeek Reasoning',
    description: 'Pipeline: Code Input ➔ DeepSeek R1 Algorithmic Analysis ➔ Claude 3.5 Code Generator ➔ Formatted Code Snippet',
    nodes: [
      {
        id: 'node-1',
        type: 'input-prompt',
        position: { x: 50, y: 180 },
        params: {
          prompt: 'function findPairs(arr, target) {\n  let res = [];\n  for(let i=0; i<arr.length; i++) {\n    for(let j=i+1; j<arr.length; j++) {\n      if(arr[i] + arr[j] === target) res.push([arr[i], arr[j]]);\n    }\n  }\n  return res;\n}'
        }
      },
      {
        id: 'node-2',
        type: 'llm-deepseek',
        position: { x: 420, y: 150 },
        params: {
          reasoningEffort: 'high'
        }
      },
      {
        id: 'node-3',
        type: 'llm-claude',
        position: { x: 800, y: 170 },
        params: {
          systemPrompt: 'Refactor the O(N^2) double loop into an optimal O(N) Hash Map solution in TypeScript with clean unit test cases.'
        }
      },
      {
        id: 'node-4',
        type: 'output-code',
        position: { x: 1180, y: 180 },
        params: {
          language: 'typescript'
        }
      }
    ],
    connections: [
      { id: 'conn-1', fromNodeId: 'node-1', fromPort: 'output', toNodeId: 'node-2', toPort: 'input' },
      { id: 'conn-2', fromNodeId: 'node-2', fromPort: 'output', toNodeId: 'node-3', toPort: 'input' },
      { id: 'conn-3', fromNodeId: 'node-3', fromPort: 'output', toNodeId: 'node-4', toPort: 'input' }
    ]
  }
};
