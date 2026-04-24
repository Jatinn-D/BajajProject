/**
 * lib/treeProcessor.js — Pure logic, zero dependencies.
 * Shared between the Vercel serverless function and local dev server.
 */

function isValidEdge(trimmed) {
  return /^[A-Z]->[A-Z]$/.test(trimmed) && trimmed[0] !== trimmed[3];
}

function detectCycle(component, childrenOf) {
  const WHITE = 0, GRAY = 1, BLACK = 2;
  const color = {};
  for (const n of component) color[n] = WHITE;
  function dfs(node) {
    color[node] = GRAY;
    for (const child of (childrenOf[node] || [])) {
      if (color[child] === GRAY) return true;
      if (color[child] === WHITE && dfs(child)) return true;
    }
    color[node] = BLACK;
    return false;
  }
  for (const node of component) {
    if (color[node] === WHITE && dfs(node)) return true;
  }
  return false;
}

function buildTree(root, childrenOf) {
  function build(node) {
    const kids = (childrenOf[node] || []).slice().sort();
    if (!kids.length) return { subtree: {}, depth: 1 };
    const subtree = {};
    let maxDepth = 0;
    for (const kid of kids) {
      const { subtree: s, depth: d } = build(kid);
      subtree[kid] = s;
      if (d > maxDepth) maxDepth = d;
    }
    return { subtree, depth: 1 + maxDepth };
  }
  const { subtree, depth } = build(root);
  return { tree: { [root]: subtree }, depth };
}

function processData(data, userInfo) {
  const invalid_entries = [], duplicate_edges = [];
  const seenEdges = new Set(), dupSeen = new Set(), validEdges = [];

  for (const item of data) {
    const trimmed = (typeof item === 'string' ? item : String(item)).trim();
    if (!isValidEdge(trimmed)) { invalid_entries.push(trimmed || item); continue; }
    if (seenEdges.has(trimmed)) {
      if (!dupSeen.has(trimmed)) { duplicate_edges.push(trimmed); dupSeen.add(trimmed); }
    } else {
      seenEdges.add(trimmed);
      validEdges.push({ parent: trimmed[0], child: trimmed[3] });
    }
  }

  const parentOf = {}, childrenOf = {}, finalEdges = [];
  for (const { parent, child } of validEdges) {
    if (parentOf[child] !== undefined) continue;
    parentOf[child] = parent;
    if (!childrenOf[parent]) childrenOf[parent] = [];
    childrenOf[parent].push(child);
    finalEdges.push({ parent, child });
  }

  const allNodes = new Set();
  const undirAdj = {};
  for (const { parent, child } of finalEdges) {
    allNodes.add(parent); allNodes.add(child);
    if (!undirAdj[parent]) undirAdj[parent] = [];
    if (!undirAdj[child])  undirAdj[child]  = [];
    undirAdj[parent].push(child); undirAdj[child].push(parent);
  }

  const visited = new Set(), components = [];
  for (const start of [...allNodes].sort()) {
    if (visited.has(start)) continue;
    const comp = []; const q = [start];
    while (q.length) {
      const n = q.shift(); if (visited.has(n)) continue;
      visited.add(n); comp.push(n);
      for (const nb of (undirAdj[n] || [])) if (!visited.has(nb)) q.push(nb);
    }
    components.push(comp.sort());
  }

  const hierarchies = [];
  for (const comp of components) {
    if (detectCycle(comp, childrenOf)) {
      hierarchies.push({ root: comp[0], tree: {}, has_cycle: true });
    } else {
      const root = comp.find(n => parentOf[n] === undefined) || comp[0];
      const { tree, depth } = buildTree(root, childrenOf);
      hierarchies.push({ root, tree, depth });
    }
  }

  const trees = hierarchies.filter(h => !h.has_cycle);
  const cycles = hierarchies.filter(h => h.has_cycle);
  let largest_tree_root = '';
  if (trees.length) {
    largest_tree_root = [...trees].sort((a, b) =>
      b.depth !== a.depth ? b.depth - a.depth : a.root.localeCompare(b.root)
    )[0].root;
  }

  return {
    user_id: userInfo.user_id,
    email_id: userInfo.email_id,
    college_roll_number: userInfo.college_roll_number,
    hierarchies, invalid_entries, duplicate_edges,
    summary: { total_trees: trees.length, total_cycles: cycles.length, largest_tree_root },
  };
}

module.exports = { processData };
