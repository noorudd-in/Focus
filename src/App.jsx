// App.jsx
import React, { useState, useEffect } from 'react';
import TaskDashboard from './components/TaskDashboard';
import GoalDashboard from './components/GoalDashboard';
import { Toaster } from 'react-hot-toast';
import { LayoutList, Target, Zap, Moon, Sun } from 'lucide-react';

function App() {
  const [activeTab, setActiveTab] = useState('tasks');

  // Initialize dark mode from localStorage or system preference
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme');
      if (saved) return saved === 'dark';
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  // Apply 'dark' class to html element
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 font-sans pb-24 transition-colors duration-300">

      {/* Mobile Top Header */}
      <header className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md sticky top-0 z-10 px-4 py-3 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between transition-colors duration-300">
        <div className="flex items-center gap-2">
          <div className="bg-indigo-600 p-1.5 rounded-lg">
            <Zap size={18} className="text-white fill-white" />
          </div>
          <h1 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">Focus</h1>
        </div>

        {/* Dark Mode Toggle Button */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="p-2 rounded-full text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          {darkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>
      </header>

      {/* Main Content Area */}
      <main className="px-4 py-6 max-w-lg mx-auto md:max-w-2xl">
        <div className="animate-fade-in">
          {activeTab === 'tasks' ? <TaskDashboard /> : <GoalDashboard />}
        </div>
      </main>

      {/* Bottom Navigation Bar */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 px-6 py-3 pb-safe z-40 flex justify-around items-center shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] transition-colors duration-300">
        <button
          onClick={() => setActiveTab('tasks')}
          className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'tasks' ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-400 dark:text-slate-500'}`}
        >
          <LayoutList size={24} strokeWidth={activeTab === 'tasks' ? 2.5 : 2} />
          <span className="text-[10px] font-medium">Tasks</span>
        </button>

        <div className="w-px h-8 bg-slate-100 dark:bg-slate-800 mx-2"></div>

        <button
          onClick={() => setActiveTab('goals')}
          className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'goals' ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-400 dark:text-slate-500'}`}
        >
          <Target size={24} strokeWidth={activeTab === 'goals' ? 2.5 : 2} />
          <span className="text-[10px] font-medium">Goals</span>
        </button>
      </nav>

      <Toaster position="top-center" toastOptions={{
        className: 'dark:bg-slate-800 dark:text-white',
      }} />
    </div>
  );
}

export default App;