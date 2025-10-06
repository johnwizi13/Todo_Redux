import { useEffect } from 'react';
import { LogOut, CheckSquare } from 'lucide-react';
import { useAppDispatch, useAppSelector } from './store/hooks';
import { checkAuth, signOut } from './store/authSlice';
import { fetchTasks } from './store/tasksSlice';
import Auth from './components/Auth';
import AddTask from './components/AddTask';
import TaskList from './components/TaskList';

function App() {
  const dispatch = useAppDispatch();
  const { user, loading } = useAppSelector((state) => state.auth);

  useEffect(() => {
    dispatch(checkAuth());
  }, [dispatch]);

  useEffect(() => {
    if (user) {
      dispatch(fetchTasks());
    }
  }, [user, dispatch]);

  const handleSignOut = async () => {
    await dispatch(signOut());
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100 flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!user) {
    return <Auth />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <header className="mb-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-12 h-12 bg-blue-600 rounded-xl shadow-lg">
              <CheckSquare size={28} className="text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Gestionnaire de Tâches
              </h1>
              <p className="text-gray-600">{user.email}</p>
            </div>
          </div>
          <button
            onClick={handleSignOut}
            className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors font-medium"
          >
            <LogOut size={20} />
            Déconnexion
          </button>
        </header>

        <main className="bg-white rounded-2xl shadow-xl p-6 md:p-8">
          <AddTask />
          <TaskList />
        </main>
      </div>
    </div>
  );
}

export default App;
