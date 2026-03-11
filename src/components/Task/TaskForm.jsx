import { useState } from 'react';
import { useBoardStore } from '../../store/useBoardStore';
import Button from '../UI/Button';

export default function TaskForm({ onClose }) {
  const addTask = useBoardStore((s) => s.addTask);
  const [title, setTitle]       = useState('');
  const [description, setDesc]  = useState('');
  const [error, setError]       = useState('');

  const handleSubmit = () => {
    if (!title.trim()) { setError('Title is required.'); return; }
    addTask(title.trim(), description.trim());
    onClose();
  };

  return (
    <div className="flex flex-col gap-4">
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1">
          Title <span className="text-red-500">*</span>
        </label>
        <input
          autoFocus
          value={title}
          onChange={(e) => { setTitle(e.target.value); setError(''); }}
          placeholder="Enter task title..."
          className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
        />
        {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1">Description</label>
        <textarea
          value={description}
          onChange={(e) => setDesc(e.target.value)}
          placeholder="Optional description..."
          rows={3}
          className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition resize-none"
        />
      </div>

      <div className="flex gap-2 justify-end pt-1">
        <Button variant="secondary" onClick={onClose}>Cancel</Button>
        <Button onClick={handleSubmit}>Add Task</Button>
      </div>
    </div>
  );
}