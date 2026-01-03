import React, { useState } from 'react';
import { X } from 'lucide-react';

const CreateGoalModal = ({ onClose, onSave }) => {
    const [formData, setFormData] = useState({ name: '', endDate: '', duration: 30 });

    return (
        <>
            <div className="fixed inset-0 z-[100] bg-slate-900/60 backdrop-blur-sm" onClick={onClose}></div>

            <div className="fixed bottom-0 left-0 right-0 z-[100] bg-white dark:bg-slate-900 rounded-t-3xl shadow-2xl p-6 animate-slide-up pb-safe transition-colors max-h-[90vh] overflow-y-auto">
                <div className="w-12 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full mx-auto mb-6"></div>

                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-lg font-bold text-slate-800 dark:text-white">New Goal</h3>
                    <button onClick={onClose} className="bg-slate-100 dark:bg-slate-800 p-1.5 rounded-full"><X size={20} className="text-slate-500 dark:text-slate-400" /></button>
                </div>

                <form onSubmit={(e) => { e.preventDefault(); onSave(formData); onClose(); }} className="space-y-6">
                    <div>
                        <label className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block mb-2">Goal Name</label>
                        <input type="text" required className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-xl p-4 font-medium text-slate-800 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:ring-2 focus:ring-indigo-500/20"
                            placeholder="e.g. Learn React Native"
                            value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} />
                    </div>
                    <div className="flex gap-4">
                        <div className="flex-1">
                            <label className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block mb-2">Target Date</label>
                            <input type="date" required className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-xl p-3 text-sm text-slate-800 dark:text-white dark:scheme-dark"
                                value={formData.endDate} onChange={e => setFormData({ ...formData, endDate: e.target.value })} />
                        </div>
                        <div className="flex-1">
                            <label className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block mb-2">Total Days</label>
                            <input type="number" required min="1" className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-xl p-3 text-sm text-slate-800 dark:text-white"
                                value={formData.duration} onChange={e => setFormData({ ...formData, duration: e.target.value })} />
                        </div>
                    </div>

                    {/* Added wrapper with padding for spacing from bottom */}
                    <div className="py-4">
                        <button className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold shadow-lg shadow-indigo-200 dark:shadow-indigo-900/40 transition-colors active:scale-[0.98]">
                            Start Goal
                        </button>
                    </div>
                </form>
            </div>
        </>
    );
};

export default CreateGoalModal;