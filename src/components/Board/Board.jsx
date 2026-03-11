import { useState } from 'react';
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  DragOverlay,
} from '@dnd-kit/core';
import { useBoardStore, COLUMNS } from '../../store/useBoardStore';
import Column from '../Column/Column';
import TaskCard from '../Task/TaskCard';
import Modal from '../UI/Modal';
import TaskForm from '../Task/TaskForm';
import Button from '../UI/Button';

export default function Board() {
  const tasks    = useBoardStore((s) => s.tasks);
  const moveTask = useBoardStore((s) => s.moveTask);

  const [activeTask, setActiveTask]   = useState(null);
  const [showModal, setShowModal]     = useState(false);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } })
  );

  const getColumnTasks = (columnId) =>
    Object.values(tasks)
      .filter((t) => t.columnId === columnId)
      .sort((a, b) => a.createdAt - b.createdAt);

  const handleDragStart = ({ active }) => {
    setActiveTask(tasks[active.id] ?? null);
  };

  const handleDragEnd = ({ active, over }) => {
    setActiveTask(null);
    if (!over) return;

    const overId      = over.id;
    const columnIds   = COLUMNS.map((c) => c.id);
    const targetColumn = columnIds.includes(overId)
      ? overId
      : tasks[overId]?.columnId;

    if (targetColumn && targetColumn !== tasks[active.id]?.columnId) {
      moveTask(active.id, targetColumn);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-indigo-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-100 shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white text-lg">
              🌊
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Flow</h1>
              <p className="text-xs text-gray-400">Kanban Board</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs text-gray-400">
              {Object.keys(tasks).length} task{Object.keys(tasks).length !== 1 ? 's' : ''}
            </span>
            <Button onClick={() => setShowModal(true)}>
              + New Task
            </Button>
          </div>
        </div>
      </header>

      {/* Board */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {COLUMNS.map((col) => (
              <Column key={col.id} column={col} tasks={getColumnTasks(col.id)} />
            ))}
          </div>

          <DragOverlay>
            {activeTask && (
              <div className="rotate-2 scale-105">
                <TaskCard task={activeTask} />
              </div>
            )}
          </DragOverlay>
        </DndContext>
      </main>

      {/* New Task Modal */}
      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Create New Task">
        <TaskForm onClose={() => setShowModal(false)} />
      </Modal>
    </div>
  );
}