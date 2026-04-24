/**
 * TreeDiagram.jsx — square theme
 */

function TreeNode({ nodeKey, subtree, isRoot = false }) {
  const children = Object.entries(subtree);
  const hasChildren = children.length > 0;

  return (
    <div className="flex flex-col items-center">
      <div className={`node-badge ${isRoot ? 'root-badge' : ''}`} title={`Node ${nodeKey}`}>
        {nodeKey}
      </div>

      {hasChildren && (
        <>
          {/* Vertical line down */}
          <div style={{ width: 1, height: 16, background: '#ddd6fe' }} />

          <div className="relative flex flex-row gap-4 items-start justify-center">
            {/* Horizontal bridge */}
            {children.length > 1 && (
              <div 
                className="absolute top-0 h-px bg-[#ddd6fe]" 
                style={{ left: '12.5%', right: '12.5%' }} 
              />
            )}
            
            {children.map(([key, sub]) => (
              <div key={key} className="flex flex-col items-center">
                <div style={{ width: 1, height: 16, background: '#ddd6fe' }} />
                <TreeNode nodeKey={key} subtree={sub} />
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default function TreeDiagram({ tree }) {
  if (!tree || Object.keys(tree).length === 0) return null;
  const [[rootKey, rootSubtree]] = Object.entries(tree);
  return (
    <div className="py-6 overflow-x-auto">
      <div className="flex justify-center min-w-max px-6">
        <TreeNode nodeKey={rootKey} subtree={rootSubtree} isRoot />
      </div>
    </div>
  );
}
