import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import ColumnHeader from './ColumnHeader';
import TaskCard from '../Task/TaskCard';
import EmptyState from '../UI/EmptyState';

export default function Column({ column, tasks }) {
  const { setNodeRef, isOver } = useDroppable({ id: column.id });

  return (
    <div
      ref={setNodeRef}
      className={`flex flex-col bg-white rounded-2xl shadow-sm border transition-all duration-200 p-4 min-h-[500px] ${
        isOver ? 'border-indigo-400 shadow-indigo-100 shadow-lg' : 'border-gray-100'
      }`}
    >
      <ColumnHeader column={column} count={tasks.length} />

      <SortableContext items={tasks.map((t) => t.id)} strategy={verticalListSortingStrategy}>
        <div className="flex flex-col gap-3 flex-1">
          {tasks.length === 0
            ? <EmptyState label={column.label} />
            : tasks.map((task) => <TaskCard key={task.id} task={task} />)
          }
        </div>
      </SortableContext>
    </div>
  );
}