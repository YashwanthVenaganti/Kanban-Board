export default function EmptyState({ label }) {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 text-center border-2 border-dashed border-gray-200 rounded-xl">
      <div className="text-4xl mb-3">📭</div>
      <p className="text-sm text-gray-400 font-medium">No tasks in <span className="font-semibold">{label}</span></p>
      <p className="text-xs text-gray-300 mt-1">Drag a task here or create one</p>
    </div>
  );
}