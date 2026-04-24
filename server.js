const express = require('express');
const cors    = require('cors');
const path    = require('path');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// ── ✏️  FILL IN YOUR DETAILS HERE ─────────────────────────────────────────────
const USER_ID            = 'sarathchandra_29032006';
const EMAIL_ID           = 'sarathchandra_ummadishetty@srmap.edu.in';
const COLLEGE_ROLL_NUMBER = 'AP23110010202';
// ──────────────────────────────────────────────────────────────────────────────

// ── Regex: exactly one uppercase letter, ->, one uppercase letter ─────────────
const VALID_EDGE = /^[A-Z]->[A-Z]$/;

function processData(rawData) {
  const invalidEntries = [];
  const duplicateEdges = [];
  const seen           = new Set();
  const validEdges     = [];

  // ── 1. Validate & de-duplicate ───────────────────────────────────────────
  for (const item of rawData) {
    const s = String(item).trim();

    if (!VALID_EDGE.test(s) || s[0] === s[3] /* self-loop A->A */) {
      invalidEntries.push(s);
      continue;
    }

    if (seen.has(s)) {
      if (!duplicateEdges.includes(s)) duplicateEdges.push(s);
      continue;
    }

    seen.add(s);
    validEdges.push(s);
  }

  // ── 2. Build effective graph (diamond: first parent wins) ─────────────────
  const childToParent    = new Map(); // child -> its one parent
  const parentToChildren = new Map(); // parent -> ordered children
  const effectiveNodes   = new Set();

  for (const edge of validEdges) {
    const [parent, child] = edge.split('->');

    if (childToParent.has(child)) {
      // Subsequent parent — silently discard per spec
      // But the parent node itself still exists
      effectiveNodes.add(parent);
      continue;
    }

    childToParent.set(child, parent);
    if (!parentToChildren.has(parent)) parentToChildren.set(parent, []);
    parentToChildren.get(parent).push(child);
    effectiveNodes.add(parent);
    effectiveNodes.add(child);
  }

  // ── 3. Find connected components via BFS ─────────────────────────────────
  const visited    = new Set();
  const components = [];

  function getComponent(start) {
    const comp  = new Set();
    const queue = [start];
    while (queue.length) {
      const node = queue.shift();
      if (comp.has(node)) continue;
      comp.add(node);
      for (const child of (parentToChildren.get(node) || [])) {
        if (!comp.has(child)) queue.push(child);
      }
      const par = childToParent.get(node);
      if (par && !comp.has(par)) queue.push(par);
    }
    return comp;
  }

  for (const node of effectiveNodes) {
    if (!visited.has(node)) {
      const comp = getComponent(node);
      comp.forEach(n => visited.add(n));
      components.push(comp);
    }
  }

  // ── 4. Process each component ─────────────────────────────────────────────
  const hierarchies = [];

  for (const comp of components) {
    // Roots = nodes whose parent is absent or outside this component
    const roots = [...comp]
      .filter(n => { const p = childToParent.get(n); return !p || !comp.has(p); })
      .sort();

    // Cycle detection (DFS colouring)
    function detectCycle() {
      const WHITE = 0, GRAY = 1, BLACK = 2;
      const color = new Map([...comp].map(n => [n, WHITE]));

      function dfs(node) {
        color.set(node, GRAY);
        for (const child of (parentToChildren.get(node) || [])) {
          if (color.get(child) === GRAY) return true;
          if (color.get(child) === WHITE && dfs(child)) return true;
        }
        color.set(node, BLACK);
        return false;
      }

      for (const n of comp) {
        if (color.get(n) === WHITE && dfs(n)) return true;
      }
      return false;
    }

    if (detectCycle()) {
      const root = roots.length ? roots[0] : [...comp].sort()[0];
      hierarchies.push({ root, tree: {}, has_cycle: true });
    } else {
      function buildTree(node) {
        const obj = {};
        for (const child of (parentToChildren.get(node) || [])) {
          obj[child] = buildTree(child);
        }
        return obj;
      }

      function depth(node) {
        const children = parentToChildren.get(node) || [];
        if (!children.length) return 1;
        return 1 + Math.max(...children.map(depth));
      }

      for (const root of roots) {
        hierarchies.push({
          root,
          tree : { [root]: buildTree(root) },
          depth: depth(root)
        });
      }
    }
  }

  // ── 5. Summary ────────────────────────────────────────────────────────────
  const trees  = hierarchies.filter(h => !h.has_cycle);
  const cycles = hierarchies.filter(h =>  h.has_cycle);

  let largest_tree_root = '';
  if (trees.length) {
    const maxDepth = Math.max(...trees.map(t => t.depth));
    largest_tree_root = trees
      .filter(t => t.depth === maxDepth)
      .sort((a, b) => a.root.localeCompare(b.root))[0].root;
  }

  return {
    user_id              : USER_ID,
    email_id             : EMAIL_ID,
    college_roll_number  : COLLEGE_ROLL_NUMBER,
    hierarchies,
    invalid_entries      : invalidEntries,
    duplicate_edges      : duplicateEdges,
    summary: {
      total_trees       : trees.length,
      total_cycles      : cycles.length,
      largest_tree_root
    }
  };
}

// ── Route ─────────────────────────────────────────────────────────────────────
app.post('/bfhl', (req, res) => {
  const { data } = req.body || {};
  if (!Array.isArray(data)) {
    return res.status(400).json({ error: 'Request body must be { "data": [...] }' });
  }
  res.json(processData(data));
});

// Catch-all: serve frontend for any other GET
app.get('/{*path}', (_req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`BFHL API running on port ${PORT}`));
