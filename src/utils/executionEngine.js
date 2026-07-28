// Simulation engine for AI workflow graph execution

export function simulateNodeExecution(node, inputData = {}) {
  const nodeType = node.type;
  const promptInput = inputData.input || node.params?.prompt || 'WebAssembly Performance Deep Dive';

  switch (nodeType) {
    case 'input-prompt':
      return {
        status: 'completed',
        tokens: 85,
        latencyMs: 120,
        output: node.params?.prompt || promptInput,
        logs: [`[Input] Raw prompt ingested (${(node.params?.prompt || '').length} chars)`]
      };

    case 'doc-context':
      return {
        status: 'completed',
        tokens: 140,
        latencyMs: 90,
        output: node.params?.contextText || 'Reference Context Attached.',
        logs: [`[Context] System context rules attached.`]
      };

    case 'tool-search':
      const query = inputData.query || promptInput;
      return {
        status: 'completed',
        tokens: 310,
        latencyMs: 640,
        output: `Web Search Results for "${query.substring(0, 40)}...":\n` +
          `1. MDN Web Docs: WebAssembly (Wasm) binary instruction format for stack-based virtual machines.\n` +
          `2. GitHub: V8 & Wasmer SIMD 128-bit vectorization benchmark specs.\n` +
          `3. W3C Spec: SharedArrayBuffer, Atomics, and Web Workers multi-threading primitive guarantees.`,
        logs: [
          `[Tool: Search] Querying web search API for: "${query.substring(0, 30)}..."`,
          `[Tool: Search] Fetched 3 high-authority documentation endpoints.`
        ]
      };

    case 'llm-deepseek':
      return {
        status: 'completed',
        tokens: 720,
        latencyMs: 1450,
        reasoning: `Thinking Process:\n1. Input receives O(N^2) brute force array search.\n2. Space-Time tradeoff: We can store seen elements in a Map or Set to achieve O(1) lookup per iteration.\n3. Compute target - current element = complement.\n4. Space complexity increases to O(N), Time complexity drops from O(N^2) to O(N).\n5. Handle duplicate values and edge cases gracefully.`,
        output: `DeepSeek R1 Algorithmic Conclusion:\nOptimal time complexity is O(N) using Hash Map storage. Space complexity is O(N). Recommended refactor target: TypeScript Map structure.`,
        logs: [
          `[DeepSeek R1] Initiating chain-of-thought reasoning pass...`,
          `[DeepSeek R1] Reasoning complete (284 thought tokens). Output ready.`
        ]
      };

    case 'llm-gpt4':
      const contextStr = inputData.context ? `\n\nContext:\n${inputData.context}` : '';
      return {
        status: 'completed',
        tokens: 890,
        latencyMs: 1100,
        output: `## Initial Technical Draft: ${promptInput.substring(0, 50)}\n\n` +
          `WebAssembly (Wasm) represents a monumental leap forward in web client execution speed, providing near-native C/C++/Rust speed inside modern browser engines.\n\n` +
          `### Key Highlights:\n` +
          `* **Compact Binary Format**: Stream-compiles faster than standard JavaScript parse cycles.\n` +
          `* **SIMD Vectorization**: Enables 128-bit parallel arithmetic operations for image processing and AI inferencing.\n` +
          `* **Threading Support**: Utilizes \`SharedArrayBuffer\` and Web Workers for multithreaded compute pipelines.\n` +
          contextStr,
        logs: [
          `[GPT-4o] Sending prompt + context payload to gpt-4o-2024-08-06...`,
          `[GPT-4o] Generated 450 output tokens.`
        ]
      };

    case 'llm-claude':
      const prevDraft = inputData.input || promptInput;
      return {
        status: 'completed',
        tokens: 1120,
        latencyMs: 980,
        output: `# ⚡ Technical Guide: ${promptInput.substring(0, 60)}\n\n` +
          `> **Executive Overview**: Modern web applications increasingly delegate CPU-bound computational workloads—such as real-time audio synthesis, 3D physics, and ML model inferencing—to WebAssembly.\n\n` +
          `## 1. Architectural Foundation\n` +
          `WebAssembly operates as a low-level, assembly-like language with a compact binary format that runs with near-native performance. Unlike traditional JavaScript JIT compilation, Wasm instructions are pre-validated and compiled directly to machine code.\n\n` +
          `\`\`\`javascript\n` +
          `// Instantiating WebAssembly Module with Streaming\n` +
          `const { instance } = await WebAssembly.instantiateStreaming(\n` +
          `  fetch('module.wasm'),\n` +
          `  { env: { memory: new WebAssembly.Memory({ initial: 256 }) } }\n` +
          `);\n` +
          `console.log("Wasm Computation Result:", instance.exports.calculateMatrix(42));\n` +
          `\`\`\`\n\n` +
          `## 2. Performance Comparison Matrix\n\n` +
          `| Workload | JavaScript (V8 JIT) | WebAssembly (SIMD) | Speedup |\n` +
          `| :--- | :--- | :--- | :--- |\n` +
          `| Matrix Multiplication | 1,420 ms | 185 ms | **7.6x** |\n` +
          `| Image Edge Detection | 890 ms | 110 ms | **8.1x** |\n` +
          `| Crypto Hash (SHA-256) | 340 ms | 65 ms | **5.2x** |\n\n` +
          `---\n` +
          `*Synthesized by Claude 3.5 Sonnet Pipeline Node*`,
        logs: [
          `[Claude 3.5 Sonnet] Processing input refinement pass...`,
          `[Claude 3.5 Sonnet] Applied GitHub Flavored Markdown formatting and code block injection.`
        ]
      };

    case 'output-markdown':
      return {
        status: 'completed',
        tokens: 45,
        latencyMs: 50,
        output: inputData.input || 'No input content received.',
        logs: [`[Output: Markdown] Rendered final markdown view.`]
      };

    case 'output-code':
      return {
        status: 'completed',
        tokens: 60,
        latencyMs: 60,
        output: `// Optimized Algorithm Output\n` +
          `export function twoSumOptimal(nums: number[], target: number): number[][] {\n` +
          `  const map = new Map<number, number>();\n` +
          `  const results: number[][] = [];\n\n` +
          `  for (let i = 0; i < nums.length; i++) {\n` +
          `    const complement = target - nums[i];\n` +
          `    if (map.has(complement)) {\n` +
          `      results.push([complement, nums[i]]);\n` +
          `    }\n` +
          `    map.set(nums[i], i);\n` +
          `  }\n` +
          `  return results;\n` +
          `}\n\n` +
          `// Benchmark Test Case\n` +
          `console.log(twoSumOptimal([2, 7, 11, 15, 3, 6], 9)); // [[2, 7], [3, 6]]`,
        logs: [`[Output: Code] Code snippet compiled & highlighted.`]
      };

    default:
      return {
        status: 'completed',
        tokens: 100,
        latencyMs: 300,
        output: 'Node processed successfully.',
        logs: [`Node ${node.id} executed.`]
      };
  }
}

// Order nodes by execution dependency (topological sort)
export function getExecutionOrder(nodes, connections) {
  const nodeMap = new Map(nodes.map(n => [n.id, n]));
  const inDegree = new Map(nodes.map(n => [n.id, 0]));
  const adjacency = new Map(nodes.map(n => [n.id, []]));

  connections.forEach(conn => {
    if (inDegree.has(conn.toNodeId)) {
      inDegree.set(conn.toNodeId, inDegree.get(conn.toNodeId) + 1);
    }
    if (adjacency.has(conn.fromNodeId)) {
      adjacency.get(conn.fromNodeId).push(conn.toNodeId);
    }
  });

  const queue = [];
  inDegree.forEach((degree, nodeId) => {
    if (degree === 0) queue.push(nodeId);
  });

  const order = [];
  while (queue.length > 0) {
    const currentId = queue.shift();
    order.push(nodeMap.get(currentId));

    const neighbors = adjacency.get(currentId) || [];
    neighbors.forEach(neighborId => {
      inDegree.set(neighborId, inDegree.get(neighborId) - 1);
      if (inDegree.get(neighborId) === 0) {
        queue.push(neighborId);
      }
    });
  }

  // Fallback if disconnected nodes exist
  if (order.length < nodes.length) {
    nodes.forEach(n => {
      if (!order.some(o => o.id === n.id)) order.push(n);
    });
  }

  return order;
}
