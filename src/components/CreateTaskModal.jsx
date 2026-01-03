import React, { useState } from 'react';
import { X } from 'lucide-react';

const CreateTaskModal = ({ onClose, onSave, initialData }) => {
    const [formData, setFormData] = useState(initialData || {
        name: '',
        description: '',
        priority: 3,
        type: 'Small'
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave(formData);
        onClose();
    };

    return (
        <>
            {/* Backdrop */}
            <div className="fixed inset-0 z-[100] bg-slate-900/60 backdrop-blur-sm" onClick={onClose}></div>

            {/* Bottom Sheet */}
            <div className="fixed bottom-0 left-0 right-0 z-[100] bg-white dark:bg-slate-900 rounded-t-3xl shadow-2xl p-6 transform transition-transform animate-slide-up max-h-[90vh] overflow-y-auto">

                {/* Handle Bar */}
                <div className="w-12 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full mx-auto mb-6"></div>

                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-lg font-bold text-slate-800 dark:text-white">{initialData ? 'Edit Task' : 'New Task'}</h3>
                    <button onClick={onClose} className="bg-slate-100 dark:bg-slate-800 p-1.5 rounded-full text-slate-500 dark:text-slate-400 active:scale-95"><X size={20} /></button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6 pb-safe">

                    {/* Task Title */}
                    <div>
                        <label className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block mb-2">Task Title</label>
                        <input
                            autoFocus
                            type="text"
                            required
                            className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-xl p-4 text-lg font-medium text-slate-800 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:ring-2 focus:ring-indigo-500/20"
                            placeholder="e.g., Read 10 pages"
                            value={formData.name}
                            onChange={e => setFormData({ ...formData, name: e.target.value })}
                        />
                    </div>

                    {/* Description */}
                    <div>
                        <label className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block mb-2">Description <span className="text-slate-300 dark:text-slate-600 font-normal normal-case">(Optional)</span></label>
                        <textarea
                            className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-xl p-4 text-sm text-slate-600 dark:text-slate-300 placeholder-slate-400 dark:placeholder-slate-500 focus:ring-2 focus:ring-indigo-500/20 resize-none h-24"
                            placeholder="Add details..."
                            value={formData.description}
                            onChange={e => setFormData({ ...formData, description: e.target.value })}
                        ></textarea>
                    </div>

                    {/* Priority */}
                    <div>
                        <label className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block mb-2">Priority Level</label>
                        <div className="bg-slate-50 dark:bg-slate-800 rounded-xl p-4 border border-slate-100 dark:border-slate-700">
                            <input
                                type="range" min="1" max="5"
                                value={formData.priority}
                                onChange={e => setFormData({ ...formData, priority: parseInt(e.target.value) })}
                                className="w-full accent-indigo-600 h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer"
                            />
                            <div className="flex justify-between text-xs text-slate-400 dark:text-slate-500 mt-3 font-medium px-1">
                                <span>Low</span>
                                <span className="text-indigo-600 dark:text-indigo-400 font-bold text-base bg-indigo-50 dark:bg-indigo-900/30 px-3 py-0.5 rounded-md border border-indigo-100 dark:border-indigo-800">Level {formData.priority}</span>
                                <span>High</span>
                            </div>
                        </div>
                    </div>

                    {/* Type */}
                    <div>
                        <label className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block mb-2">Task Type</label>
                        <div className="flex bg-slate-100 dark:bg-slate-800 p-1.5 rounded-xl">
                            {['Small', 'Large'].map((type) => (
                                <button
                                    key={type}
                                    type="button"
                                    onClick={() => setFormData({ ...formData, type })}
                                    className={`flex-1 py-3 text-sm font-bold rounded-lg transition-all ${formData.type === type ? 'bg-white dark:bg-slate-700 shadow-sm text-indigo-600 dark:text-indigo-400' : 'text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300'}`}
                                >
                                    {type} Task
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="pt-2">
                        <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-500 text-white py-4 rounded-xl font-bold text-lg shadow-lg shadow-indigo-200 dark:shadow-indigo-900/40 active:scale-[0.98] transition-transform">
                            {initialData ? 'Save Changes' : 'Create Task'}
                        </button>
                    </div>
                </form>
            </div>
        </>
    );
};

export default CreateTaskModal;