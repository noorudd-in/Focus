import React, { useState, useEffect } from 'react';
import GoalCard from './GoalCard';
import CreateGoalModal from './CreateGoalModal';
import { Plus } from 'lucide-react';
import toast from 'react-hot-toast'; // <--- IMPORT

const GoalDashboard = () => {
    const [goals, setGoals] = useState(() => {
        const saved = localStorage.getItem('myGoals');
        return saved ? JSON.parse(saved) : [];
    });
    const [isModalOpen, setIsModalOpen] = useState(false);

    useEffect(() => {
        localStorage.setItem('myGoals', JSON.stringify(goals));
    }, [goals]);

    const addGoal = (newGoal) => {
        setGoals([...goals, { ...newGoal, id: Date.now(), progressLogs: [], status: 'Active' }]);
        toast.success('New goal started! 🚀'); // <--- TOAST
    };

    const updateGoal = (updated) => setGoals(goals.map(g => g.id === updated.id ? updated : g));

    const deleteGoal = (id) => {
        setGoals(goals.filter(g => g.id !== id));
        toast.error('Goal deleted'); // <--- TOAST
    };

    // Sorting Logic (same as before)
    const sortedGoals = [...goals].sort((a, b) => {
        const topTier = ['Active', 'Paused'];
        const isTopA = topTier.includes(a.status);
        const isTopB = topTier.includes(b.status);
        if (isTopA && !isTopB) return -1;
        if (!isTopA && isTopB) return 1;
        return b.id - a.id;
    });

    return (
        <div className="space-y-6 pb-20">

            <div className="space-y-4">
                {sortedGoals.map(goal => (
                    <GoalCard key={goal.id} goal={goal} onUpdate={updateGoal} onDelete={deleteGoal} />
                ))}

                {sortedGoals.length === 0 && (
                    <div className="py-20 flex flex-col items-center justify-center text-slate-400 dark:text-slate-500 border border-dashed border-slate-200 dark:border-slate-700 rounded-2xl bg-slate-50/50 dark:bg-slate-900/50 text-center px-6">
                        <p className="text-lg font-medium text-slate-600 dark:text-slate-300">No active goals</p>
                        <p className="text-sm">Tap the + button to start a new goal.</p>
                    </div>
                )}
            </div>

            {/* FAB for Goal */}
            <button
                onClick={() => setIsModalOpen(true)}
                className="fixed bottom-20 right-5 bg-indigo-600 hover:bg-indigo-500 text-white p-4 rounded-full shadow-lg shadow-indigo-300 dark:shadow-indigo-900/50 active:scale-90 transition-transform z-50 flex items-center justify-center"
            >
                <Plus size={28} strokeWidth={2.5} />
            </button>

            {isModalOpen && <CreateGoalModal onClose={() => setIsModalOpen(false)} onSave={addGoal} />}
        </div>
    );
};

export default GoalDashboard;