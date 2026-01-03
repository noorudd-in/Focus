import React, { useState } from 'react';
import CreateTaskModal from './CreateTaskModal';
import { MoreVertical, Flag, Trash2, Edit2, Check } from 'lucide-react';

const TaskCard = ({ task, onToggle, onDelete, onEdit, isArchived = false }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [showMenu, setShowMenu] = useState(false);

    // Update Priority Colors for Dark Mode visibility
    const priorityConfig = {
        5: { color: 'text-red-600 dark:text-red-400', bg: 'bg-red-50 dark:bg-red-900/20' },
        4: { color: 'text-orange-600 dark:text-orange-400', bg: 'bg-orange-50 dark:bg-orange-900/20' },
        3: { color: 'text-blue-600 dark:text-blue-400', bg: 'bg-blue-50 dark:bg-blue-900/20' },
        2: { color: 'text-slate-600 dark:text-slate-300', bg: 'bg-slate-100 dark:bg-slate-800' },
        1: { color: 'text-slate-400 dark:text-slate-500', bg: 'bg-slate-50 dark:bg-slate-800/50' },
    };

    const pStyle = priorityConfig[task.priority] || priorityConfig[1];

    if (isEditing) {
        return <CreateTaskModal initialData={task} onClose={() => setIsEditing(false)} onSave={(data) => { onEdit({ ...data, id: task.id, completed: task.completed }); setIsEditing(false); }} />;
    }

    return (
        <div className={`relative bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl shadow-sm p-4 transition-colors ${isArchived ? 'grayscale opacity-70' : ''}`}>

            <div className="flex items-start gap-4">

                {/* CIRCULAR CHECKBOX */}
                <button
                    onClick={() => onToggle(task.id)}
                    className={`shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200 mt-0.5
            ${task.completed
                            ? 'bg-indigo-500 border-indigo-500 shadow-md shadow-indigo-200 dark:shadow-none'
                            : 'bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-600 hover:border-indigo-400'}`}
                >
                    {task.completed && <Check size={14} className="text-white" strokeWidth={3} />}
                </button>

                <div className="flex-1 min-w-0" onClick={() => !isArchived && setShowMenu(!showMenu)}>
                    <div className="flex items-center gap-2 mb-1">
                        <h4 className={`text-sm font-semibold truncate transition-colors ${task.completed ? 'text-slate-400 line-through decoration-slate-400/50' : 'text-slate-800 dark:text-slate-100'}`}>
                            {task.name}
                        </h4>
                        <div className={`flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[10px] font-bold uppercase ${pStyle.bg} ${pStyle.color}`}>
                            <Flag size={10} fill="currentColor" /> {task.priority}
                        </div>
                    </div>

                    {task.description && (
                        <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                            {task.description}
                        </p>
                    )}
                </div>

                {/* Menu Toggle */}
                {!isArchived && (
                    <div className="relative">
                        <button
                            onClick={() => setShowMenu(!showMenu)}
                            className="p-1 -mr-2 text-slate-400 dark:text-slate-500 active:bg-slate-100 dark:active:bg-slate-800 rounded-full"
                        >
                            <MoreVertical size={20} />
                        </button>

                        {showMenu && (
                            <>
                                <div className="fixed inset-0 z-10" onClick={() => setShowMenu(false)}></div>
                                <div className="absolute right-0 top-8 w-32 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-100 dark:border-slate-700 z-20 py-1 overflow-hidden">
                                    <button
                                        onClick={() => { setIsEditing(true); setShowMenu(false); }}
                                        className="w-full px-4 py-2.5 text-left text-sm text-slate-700 dark:text-slate-200 active:bg-slate-50 dark:active:bg-slate-700 flex items-center gap-2"
                                    >
                                        <Edit2 size={14} /> Edit
                                    </button>
                                    <div className="h-px bg-slate-50 dark:bg-slate-700"></div>
                                    <button
                                        onClick={() => onDelete(task.id)}
                                        className="w-full px-4 py-2.5 text-left text-sm text-red-600 dark:text-red-400 active:bg-red-50 dark:active:bg-red-900/20 flex items-center gap-2"
                                    >
                                        <Trash2 size={14} /> Delete
                                    </button>
                                </div>
                            </>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default TaskCard;