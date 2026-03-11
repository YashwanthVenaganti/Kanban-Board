import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const COLUMNS = [
  { id: 'todo',        label: 'To Do' },
  { id: 'in-progress', label: 'In Progress' },
  { id: 'done',        label: 'Done' },
];

export const useBoardStore = create(
  persist(
    (set) => ({
      tasks: {},

      addTask: (title, description) =>
        set((state) => {
          const id = crypto.randomUUID();
          return {
            tasks: {
              ...state.tasks,
              [id]: { id, title, description, columnId: 'todo', createdAt: Date.now() },
            },
          };
        }),

      deleteTask: (id) =>
        set((state) => {
          const { [id]: _, ...rest } = state.tasks;
          return { tasks: rest };
        }),

      moveTask: (id, to) =>
        set((state) => ({
          tasks: {
            ...state.tasks,
            [id]: { ...state.tasks[id], columnId: to },
          },
        })),
    }),
    { name: 'flow-kanban-storage' }
  )
);