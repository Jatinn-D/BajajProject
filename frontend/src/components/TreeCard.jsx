/**
 * TreeCard.jsx — minimal square theme
 */
import TreeDiagram from './TreeDiagram';
import TreeIcon    from './icons/TreeIcon';
import CycleIcon   from './icons/CycleIcon';

export default function TreeCard({ hierarchy, index }) {
  const { root, tree, depth, has_cycle } = hierarchy;

  if (has_cycle) {
    return (
      <div
        id={`hierarchy-cycle-${root}`}
        className="bg-[#fffbeb] border border-[#fde68a] p-4 animate-slide-up"
      >
        <div className="flex items-center gap-3">
          <CycleIcon style={{ color: '#d97706' }} size={14} />
          <div>
            <p className="text-xs font-normal uppercase tracking-widest" style={{ color: '#92400e' }}>
              Cyclic Dependency detected at <span className="font-mono">{root}</span>
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      id={`hierarchy-tree-${root}`}
      className="bg-white border border-border p-4 animate-slide-up"
    >
      <div className="flex items-center justify-between mb-4 pb-2 border-b border-gray-50">
        <div className="flex items-center gap-2">
          <TreeIcon style={{ color: '#6d28d9' }} size={12} />
          <span className="text-[10px] tracking-widest text-muted uppercase">Root Node {root}</span>
        </div>
        <span className="text-[10px] font-mono uppercase text-violet bg-[#ede9fe] px-2 py-0.5 border border-[#ddd6fe]">
          Depth {depth}
        </span>
      </div>

      <div className="bg-[#faf9ff] border border-[#ede9fe] overflow-x-auto">
        <TreeDiagram tree={tree} />
      </div>
    </div>
  );
}
