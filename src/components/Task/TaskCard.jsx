import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { useBoardStore, COLUMNS } from '../../store/useBoardStore';
import Button from '../UI/Button';

export default function TaskCard({ task }) {
  const deleteTask = useBoardStore((s) => s.deleteTask);
  const moveTask   = useBoardStore((s) => s.moveTask);

  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
  };

  const currentIndex = COLUMNS.findIndex((c) => c.id === task.columnId);
  const prevCol = currentIndex > 0 ? COLUMNS[currentIndex - 1] : null;
  const nextCol = currentIndex < COLUMNS.length - 1 ? COLUMNS[currentIndex + 1] : null;

  const columnColors = {
    'todo':        'bg-blue-50 border-blue-200',
    'in-progress': 'bg-amber-50 border-amber-200',
    'done':        'bg-green-50 border-green-200',
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`group relative rounded-xl border p-4 shadow-sm hover:shadow-md transition-all duration-200 ${columnColors[task.columnId]} cursor-grab active:cursor-grabbing`}
      {...attributes}
      {...listeners}
    >
      {/* Drag handle hint */}
      <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-40 transition-opacity text-gray-400 text-xs select-none">
        ⠿
      </div>

      <h3 className="font-semibold text-gray-800 text-sm leading-snug pr-4">{task.title}</h3>

      {task.description && (
        <p className="text-xs text-gray-500 mt-1.5 leading-relaxed line-clamp-2">
          {task.description}
        </p>
      )}

      <p className="text-[10px] text-gray-400 mt-2">
        {new Date(task.createdAt).toLocaleDateString()}
      </p>

      {/* Actions — visible on hover */}
      <div
        className="flex flex-wrap gap-1.5 mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
        onPointerDown={(e) => e.stopPropagation()}
      >
        {prevCol && (
          <Button size="sm" variant="ghost" onClick={() => moveTask(task.id, prevCol.id)}>
            ← {prevCol.label}
          </Button>
        )}
        {nextCol && (
          <Button size="sm" variant="primary" onClick={() => moveTask(task.id, nextCol.id)}>
            {nextCol.label} →
          </Button>
        )}
        <Button size="sm" variant="danger" onClick={() => deleteTask(task.id)}>
          Delete
        </Button>
      </div>
    </div>
  );
}