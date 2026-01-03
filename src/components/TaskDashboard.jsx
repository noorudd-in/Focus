import React, { useState, useEffect } from 'react';
import TaskCard from './TaskCard';
import CreateTaskModal from './CreateTaskModal';
import { Plus, Archive, ChevronDown } from 'lucide-react';
import toast from 'react-hot-toast'; // <--- IMPORT THIS

const TaskDashboard = () => {
    const [tasks, setTasks] = useState(() => {
        const saved = localStorage.getItem('myTasks');
        return saved ? JSON.parse(saved) : [];
    });
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [limitSmall, setLimitSmall] = useState(3);
    const [limitLarge, setLimitLarge] = useState(3);
    const [showArchive, setShowArchive] = useState(false);

    useEffect(() => {
        localStorage.setItem('myTasks', JSON.stringify(tasks));
    }, [tasks]);

    const addTask = (newTask) => {
        setTasks([...tasks, { ...newTask, id: Date.now(), completed: false }]);
        toast.success('Task created successfully!'); // <--- TOAST
    };

    const toggleComplete = (id) => {
        const task = tasks.find(t => t.id === id);
        setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));

        // Conditional toast
        if (!task.completed) {
            toast.success('Task completed! Great job! 🎉');
        }
    };

    const deleteTask = (id) => {
        setTasks(tasks.filter(t => t.id !== id));
        toast.success('Task deleted'); // <--- TOAST
    };

    const editTask = (updated) => {
        setTasks(tasks.map(t => t.id === updated.id ? updated : t));
        toast.success('Task updated'); // <--- TOAST
    };

    const sortTasks = (list) => list.sort((a, b) => b.priority - a.priority);
    const activeTasks = tasks.filter(t => !t.completed);
    const archivedTasks = tasks.filter(t => t.completed);
    const smallTasks = sortTasks(activeTasks.filter(t => t.type === 'Small'));
    const largeTasks = sortTasks(activeTasks.filter(t => t.type === 'Large'));

    return (
        <div className="space-y-8 pb-10">

            {/* Quick Wins */}
            <section>
                <div className="flex items-center gap-2 mb-3">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]"></span>
                    <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100">Quick Wins</h2>
                    <span className="bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 text-xs px-2 py-0.5 rounded-full">{smallTasks.length}</span>
                </div>

                <div className="space-y-3">
                    {smallTasks.slice(0, limitSmall).map(task => (
                        <TaskCard key={task.id} task={task} onToggle={toggleComplete} onDelete={deleteTask} onEdit={editTask} />
                    ))}
                    {smallTasks.length === 0 && <EmptyState text="No quick tasks pending" />}
                </div>

                {smallTasks.length > limitSmall && (
                    <button onClick={() => setLimitSmall(prev => prev + 3)} className="w-full py-3 mt-2 text-sm font-medium text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800/50 rounded-xl active:bg-slate-200 dark:active:bg-slate-800 transition-colors">
                        Show More ({smallTasks.length - limitSmall})
                    </button>
                )}
            </section>

            {/* Deep Work */}
            <section>
                <div className="flex items-center gap-2 mb-3">
                    <span className="w-2 h-2 rounded-full bg-purple-500 shadow-[0_0_8px_rgba(168,85,247,0.5)]"></span>
                    <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100">Deep Work</h2>
                    <span className="bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 text-xs px-2 py-0.5 rounded-full">{largeTasks.length}</span>
                </div>

                <div className="space-y-3">
                    {largeTasks.slice(0, limitLarge).map(task => (
                        <TaskCard key={task.id} task={task} onToggle={toggleComplete} onDelete={deleteTask} onEdit={editTask} />
                    ))}
                    {largeTasks.length === 0 && <EmptyState text="No major tasks pending" />}
                </div>

                {largeTasks.length > limitLarge && (
                    <button onClick={() => setLimitLarge(prev => prev + 3)} className="w-full py-3 mt-2 text-sm font-medium text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800/50 rounded-xl active:bg-slate-200 dark:active:bg-slate-800 transition-colors">
                        Show More ({largeTasks.length - limitLarge})
                    </button>
                )}
            </section>

            {/* Archive */}
            {archivedTasks.length > 0 && (
                <section className="pt-6 border-t border-slate-200 dark:border-slate-800">
                    <button
                        onClick={() => setShowArchive(!showArchive)}
                        className="flex items-center justify-between w-full text-slate-400 dark:text-slate-500 font-medium mb-4"
                    >
                        <span className="flex items-center gap-2"><Archive size={16} /> Completed ({archivedTasks.length})</span>
                        <ChevronDown size={16} className={`transition-transform ${showArchive ? 'rotate-180' : ''}`} />
                    </button>

                    {showArchive && (
                        <div className="space-y-3 opacity-60">
                            {archivedTasks.map(task => (
                                <TaskCard key={task.id} task={task} onToggle={toggleComplete} onDelete={deleteTask} isArchived />
                            ))}
                        </div>
                    )}
                </section>
            )}

            {/* FAB */}
            <button
                onClick={() => setIsModalOpen(true)}
                className="fixed bottom-20 right-5 bg-indigo-600 hover:bg-indigo-500 text-white p-4 rounded-full shadow-lg shadow-indigo-300 dark:shadow-indigo-900/50 active:scale-90 transition-transform z-50 flex items-center justify-center"
            >
                <Plus size={28} strokeWidth={2.5} />
            </button>

            {isModalOpen && <CreateTaskModal onClose={() => setIsModalOpen(false)} onSave={addTask} />}
        </div>
    );
};

const EmptyState = ({ text }) => (
    <div className="border border-dashed border-slate-200 dark:border-slate-700 rounded-xl py-6 flex flex-col items-center justify-center text-slate-400 dark:text-slate-500 text-sm bg-slate-50/50 dark:bg-slate-900/50">
        <p>{text}</p>
    </div>
);

export default TaskDashboard;