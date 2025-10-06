import { useMemo } from 'react';
import { ListTodo } from 'lucide-react';
import { useAppSelector, useAppDispatch } from '../store/hooks';
import { setFilter } from '../store/tasksSlice';
import Task from './Task';

export default function TaskList() {
  const { tasks, filter, loading } = useAppSelector((state) => state.tasks);
  const dispatch = useAppDispatch();

  const filteredTasks = useMemo(() => {
    switch (filter) {
      case 'done':
        return tasks.filter((task) => task.is_done);
      case 'undone':
        return tasks.filter((task) => !task.is_done);
      default:
        return tasks;
    }
  }, [tasks, filter]);

  const stats = useMemo(() => {
    const total = tasks.length;
    const done = tasks.filter((task) => task.is_done).length;
    const undone = total - done;
    return { total, done, undone };
  }, [tasks]);

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6 flex flex-wrap gap-3">
        <button
          onClick={() => dispatch(setFilter('all'))}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            filter === 'all'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          Toutes ({stats.total})
        </button>
        <button
          onClick={() => dispatch(setFilter('undone'))}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            filter === 'undone'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          À faire ({stats.undone})
        </button>
        <button
          onClick={() => dispatch(setFilter('done'))}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            filter === 'done'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          Terminées ({stats.done})
        </button>
      </div>

      {filteredTasks.length === 0 ? (
        <div className="text-center py-12">
          <ListTodo size={48} className="mx-auto text-gray-300 mb-4" />
          <p className="text-gray-500 text-lg">
            {filter === 'done'
              ? 'Aucune tâche terminée'
              : filter === 'undone'
              ? 'Aucune tâche à faire'
              : 'Aucune tâche'}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredTasks.map((task) => (
            <Task key={task.id} task={task} />
          ))}
        </div>
      )}
    </div>
  );
}
