import { useState } from 'react';
import { Check, X, CreditCard as Edit2, Trash2, Save } from 'lucide-react';
import { useAppDispatch } from '../store/hooks';
import { updateTask, deleteTask } from '../store/tasksSlice';
import { Task as TaskType } from '../lib/supabase';

interface TaskProps {
  task: TaskType;
}

export default function Task({ task }: TaskProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedDescription, setEditedDescription] = useState(task.description);
  const dispatch = useAppDispatch();

  const handleToggleDone = async () => {
    try {
      await dispatch(
        updateTask({ id: task.id, updates: { is_done: !task.is_done } })
      ).unwrap();
    } catch (error) {
      console.error('Failed to toggle task:', error);
    }
  };

  const handleSave = async () => {
    if (!editedDescription.trim()) return;
    try {
      await dispatch(
        updateTask({ id: task.id, updates: { description: editedDescription.trim() } })
      ).unwrap();
      setIsEditing(false);
    } catch (error) {
      console.error('Failed to update task:', error);
    }
  };

  const handleDelete = async () => {
    try {
      await dispatch(deleteTask(task.id)).unwrap();
    } catch (error) {
      console.error('Failed to delete task:', error);
    }
  };

  const handleCancel = () => {
    setEditedDescription(task.description);
    setIsEditing(false);
  };

  return (
    <div className="flex items-center gap-3 p-4 bg-white rounded-lg border border-gray-200 hover:shadow-md transition-shadow">
      <button
        onClick={handleToggleDone}
        className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
          task.is_done
            ? 'bg-green-500 border-green-500'
            : 'border-gray-300 hover:border-green-500'
        }`}
      >
        {task.is_done && <Check size={16} className="text-white" />}
      </button>

      {isEditing ? (
        <input
          type="text"
          value={editedDescription}
          onChange={(e) => setEditedDescription(e.target.value)}
          className="flex-1 px-3 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          autoFocus
        />
      ) : (
        <span
          className={`flex-1 ${
            task.is_done ? 'line-through text-gray-400' : 'text-gray-800'
          }`}
        >
          {task.description}
        </span>
      )}

      <div className="flex gap-2">
        {isEditing ? (
          <>
            <button
              onClick={handleSave}
              className="p-2 text-green-600 hover:bg-green-50 rounded transition-colors"
              title="Sauvegarder"
            >
              <Save size={18} />
            </button>
            <button
              onClick={handleCancel}
              className="p-2 text-gray-600 hover:bg-gray-100 rounded transition-colors"
              title="Annuler"
            >
              <X size={18} />
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => setIsEditing(true)}
              className="p-2 text-blue-600 hover:bg-blue-50 rounded transition-colors"
              title="Modifier"
            >
              <Edit2 size={18} />
            </button>
            <button
              onClick={handleDelete}
              className="p-2 text-red-600 hover:bg-red-50 rounded transition-colors"
              title="Supprimer"
            >
              <Trash2 size={18} />
            </button>
          </>
        )}
      </div>
    </div>
  );
}
