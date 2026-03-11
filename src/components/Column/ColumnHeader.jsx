const headerStyles = {
  'todo':        { dot: 'bg-blue-500',   text: 'text-blue-700',   badge: 'bg-blue-100 text-blue-700' },
  'in-progress': { dot: 'bg-amber-500',  text: 'text-amber-700',  badge: 'bg-amber-100 text-amber-700' },
  'done':        { dot: 'bg-green-500',  text: 'text-green-700',  badge: 'bg-green-100 text-green-700' },
};

export default function ColumnHeader({ column, count }) {
  const s = headerStyles[column.id];
  return (
    <div className="flex items-center justify-between mb-4">
      <div className="flex items-center gap-2">
        <span className={`w-2.5 h-2.5 rounded-full ${s.dot}`} />
        <h2 className={`font-bold text-sm uppercase tracking-wider ${s.text}`}>
          {column.label}
        </h2>
      </div>
      <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${s.badge}`}>
        {count}
      </span>
    </div>
  );
}