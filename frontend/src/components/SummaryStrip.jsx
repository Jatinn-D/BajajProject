/**
 * SummaryStrip.jsx — minimal square theme
 */
import TreeIcon  from './icons/TreeIcon';
import CycleIcon from './icons/CycleIcon';
import CheckIcon from './icons/CheckIcon';

function StatTile({ id, icon: Icon, iconColor, label, value }) {
  return (
    <div id={id} className="bg-white border border-border p-4 flex items-center gap-4 flex-1 min-w-[150px] animate-slide-up">
      <div className="w-10 h-10 flex items-center justify-center bg-gray-50 border border-border">
        <Icon style={{ color: iconColor }} size={16} />
      </div>
      <div>
        <p className="text-xl font-normal text-ink leading-none mb-1">{value}</p>
        <p className="text-[10px] tracking-widest text-muted uppercase leading-none">{label}</p>
      </div>
    </div>
  );
}

export default function SummaryStrip({ summary }) {
  const stats = summary || { total_trees: 0, total_cycles: 0, largest_tree_root: '—' };
  
  return (
    <div id="summary-strip" className="flex flex-wrap gap-4">
      <StatTile id="stat-total-trees"  icon={TreeIcon}  iconColor="#6d28d9" label="Active Trees"  value={stats.total_trees} />
      <StatTile id="stat-total-cycles" icon={CycleIcon} iconColor="#d97706" label="Detected Cycles" value={stats.total_cycles} />
      <StatTile id="stat-largest-root" icon={CheckIcon} iconColor="#059669" label="Largest Root"    value={stats.largest_tree_root || '—'} />
    </div>
  );
}
