import { useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { X } from 'lucide-react';
import Navbar from '../components/common/Navbar.jsx';
import Sidebar from '../components/common/Sidebar.jsx';
import Modal from '../components/common/Modal.jsx';
import TaskForm from '../components/tasks/TaskForm.jsx';
import Chatbot from '../components/chatbot/Chatbot.jsx';
import { useAuth } from '../hooks/useAuth.js';
import { useTasks } from '../hooks/useTasks.js';

export default function DashboardLayout() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [newTaskOpen, setNewTaskOpen] = useState(false);
  const [aiDrawerOpen, setAiDrawerOpen] = useState(false);
  const { addTask } = useTasks();

  const handleOpenNewTask = () => {
    if (!user) {
      navigate('/login');
      return;
    }
    setNewTaskOpen(true);
  };

  const handleCreateTask = async (payload) => {
    if (!user) {
      navigate('/login');
      return;
    }
    await addTask(payload);
    setNewTaskOpen(false);
  };

  return (
    <div className="flex min-h-screen bg-[#05070a] text-slate-100">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex min-w-0 flex-1 flex-col">
        <Navbar
          onMenuClick={() => setSidebarOpen(true)}
          onNewTask={handleOpenNewTask}
          onToggleAI={() => setAiDrawerOpen((prev) => !prev)}
        />

        <main className="mx-auto w-full max-w-7xl flex-1 p-4 sm:p-6">
          <Outlet />
        </main>
      </div>

      <Modal
        isOpen={newTaskOpen}
        onClose={() => setNewTaskOpen(false)}
        title="Create New Task"
      >
        <TaskForm
          onSubmit={handleCreateTask}
          onCancel={() => setNewTaskOpen(false)}
        />
      </Modal>

      {aiDrawerOpen && (
        <aside
          aria-label="Quick AI Assistant"
          className="fixed bottom-4 right-4 z-40 w-[calc(100%-2rem)] max-w-md shadow-2xl"
        >
          <div className="relative">
            <button
              type="button"
              onClick={() => setAiDrawerOpen(false)}
              aria-label="Close AI Assistant"
              className="absolute right-3 top-3 z-10 rounded-lg p-1.5 text-slate-400 transition hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
            <Chatbot compact />
          </div>
        </aside>
      )}
    </div>
  );
}
