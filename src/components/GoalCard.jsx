import React, { useState } from 'react';
import { MoreHorizontal, Calendar, Trash2, PauseCircle, PlayCircle, CheckCircle2, History, X } from 'lucide-react';
import toast from 'react-hot-toast'; // <--- IMPORT

const GoalCard = ({ goal, onUpdate, onDelete }) => {
    const [isLogOpen, setIsLogOpen] = useState(false);
    const [isHistoryOpen, setIsHistoryOpen] = useState(false);
    const [logNote, setLogNote] = useState('');
    const [showMenu, setShowMenu] = useState(false);

    const totalDays = parseInt(goal.duration);
    const loggedDays = goal.progressLogs.length;
    const progressPercent = Math.min(Math.round((loggedDays / totalDays) * 100), 100);
    const sortedLogs = [...goal.progressLogs].sort((a, b) => new Date(b.date) - new Date(a.date));

    const handleLog = (e) => {
        e.preventDefault();
        onUpdate({ ...goal, progressLogs: [...goal.progressLogs, { date: new Date().toISOString(), note: logNote }] });
        setLogNote('');
        setIsLogOpen(false);
        toast.success('Progress logged successfully!'); // <--- TOAST
    };

    const handleStatusChange = (newStatus) => {
        onUpdate({ ...goal, status: newStatus });
        setShowMenu(false);

        if (newStatus === 'Completed') toast.success('Goal Completed! Amazing! 🏆');
        else if (newStatus === 'Paused') toast('Goal paused', { icon: '⏸️' });
        else toast.success('Goal resumed');
    };

    const getStatusColor = (s) => {
        switch (s) {
            case 'Active': return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border dark:border-emerald-500/20';
            case 'Paused': return 'bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400 dark:border dark:border-amber-500/20';
            case 'Completed': return 'bg-indigo-100 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-400 dark:border dark:border-indigo-500/20';
            default: return 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400';
        }
    };

    const formatDate = (isoString) => {
        return new Date(isoString).toLocaleDateString('en-US', {
            month: 'short', day: 'numeric', year: 'numeric'
        });
    };

    return (
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 shadow-[0_2px_12px_-4px_rgba(0,0,0,0.05)] border border-slate-100 dark:border-slate-800 relative transition-colors">

            {/* HEADER SECTION */}
            <div className="flex justify-between items-start mb-4">
                <div>
                    <div className={`inline-flex items-center px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider mb-2 ${getStatusColor(goal.status)}`}>
                        {goal.status}
                    </div>
                    <h3 className="text-lg font-bold text-slate-800 dark:text-white leading-tight">{goal.name}</h3>
                </div>

                {/* Menu */}
                <div className="relative">
                    <button onClick={() => setShowMenu(!showMenu)} className="p-2 -mr-2 text-slate-400 dark:text-slate-500 active:bg-slate-50 dark:active:bg-slate-800 rounded-full transition-colors">
                        <MoreHorizontal size={20} />
                    </button>
                    {showMenu && (
                        <>
                            <div className="fixed inset-0 z-10" onClick={() => setShowMenu(false)}></div>
                            <div className="absolute right-0 top-8 w-48 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-100 dark:border-slate-700 z-20 py-2 overflow-hidden text-sm font-medium">

                                <button onClick={() => { setIsHistoryOpen(true); setShowMenu(false); }} className="w-full px-4 py-3 text-left hover:bg-slate-50 dark:hover:bg-slate-700/50 flex gap-2 text-slate-700 dark:text-slate-200">
                                    <History size={16} /> View Logs
                                </button>

                                <div className="h-px bg-slate-100 dark:bg-slate-700 my-1"></div>

                                {goal.status === 'Active' ? (
                                    <button onClick={() => handleStatusChange('Paused')} className="w-full px-4 py-3 text-left hover:bg-slate-50 dark:hover:bg-slate-700/50 flex gap-2 text-amber-600 dark:text-amber-400"><PauseCircle size={16} /> Pause Goal</button>
                                ) : (
                                    <button onClick={() => handleStatusChange('Active')} className="w-full px-4 py-3 text-left hover:bg-slate-50 dark:hover:bg-slate-700/50 flex gap-2 text-emerald-600 dark:text-emerald-400"><PlayCircle size={16} /> Resume</button>
                                )}
                                <button onClick={() => handleStatusChange('Completed')} className="w-full px-4 py-3 text-left hover:bg-slate-50 dark:hover:bg-slate-700/50 flex gap-2 text-indigo-600 dark:text-indigo-400"><CheckCircle2 size={16} /> Mark Done</button>
                                <div className="h-px bg-slate-100 dark:bg-slate-700 my-1"></div>
                                <button onClick={() => onDelete(goal.id)} className="w-full px-4 py-3 text-left hover:bg-red-50 dark:hover:bg-red-900/20 flex gap-2 text-red-600 dark:text-red-400"><Trash2 size={16} /> Delete</button>
                            </div>
                        </>
                    )}
                </div>
            </div>

            {/* PROGRESS BAR SECTION */}
            <div className="mb-4">
                <div className="flex justify-between text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
                    <span>{loggedDays} / {totalDays} Days</span>
                    <span className="text-indigo-600 dark:text-indigo-400">{progressPercent}%</span>
                </div>
                <div className="w-full h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div
                        className="h-full bg-indigo-500 dark:bg-indigo-600 transition-all duration-500 rounded-full"
                        style={{ width: `${progressPercent}%` }}
                    ></div>
                </div>
            </div>

            <button
                disabled={goal.status !== 'Active' || progressPercent >= 100}
                onClick={() => setIsLogOpen(true)}
                className="w-full py-3 bg-slate-900 dark:bg-slate-800 text-white rounded-xl font-bold text-sm disabled:opacity-50 disabled:bg-slate-300 dark:disabled:bg-slate-800 disabled:text-slate-500 shadow-md shadow-slate-200 dark:shadow-none active:scale-[0.98] transition-all"
            >
                Log Today's Progress
            </button>

            {/* MODAL 1: ADD LOG */}
            {isLogOpen && (
                <>
                    <div className="fixed inset-0 z-[100] bg-slate-900/60 backdrop-blur-sm" onClick={() => setIsLogOpen(false)}></div>
                    <div className="fixed bottom-0 left-0 right-0 z-[100] bg-white dark:bg-slate-900 rounded-t-3xl shadow-2xl p-6 animate-slide-up pb-safe max-h-[90vh] overflow-y-auto">
                        <div className="w-12 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full mx-auto mb-6"></div>

                        <h3 className="text-lg font-bold mb-4 text-slate-800 dark:text-white">Log Activity</h3>
                        <textarea
                            className="w-full bg-slate-50 dark:bg-slate-800 rounded-xl p-4 border-none h-32 mb-4 text-sm text-slate-800 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:ring-2 focus:ring-indigo-500"
                            placeholder="What did you do today?"
                            value={logNote} onChange={e => setLogNote(e.target.value)}
                            autoFocus
                        ></textarea>

                        <div className="pt-2 pb-2">
                            <button onClick={handleLog} className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold transition-colors active:scale-[0.98] shadow-lg shadow-indigo-200 dark:shadow-indigo-900/40">
                                Confirm Log
                            </button>
                        </div>
                    </div>
                </>
            )}

            {/* MODAL 2: VIEW LOGS */}
            {isHistoryOpen && (
                <>
                    <div className="fixed inset-0 z-[100] bg-slate-900/60 backdrop-blur-sm" onClick={() => setIsHistoryOpen(false)}></div>
                    <div className="fixed bottom-0 left-0 right-0 z-[100] bg-white dark:bg-slate-900 rounded-t-3xl shadow-2xl p-6 animate-slide-up pb-safe max-h-[85vh] overflow-y-auto">

                        <div className="flex justify-between items-center mb-6 sticky top-0 bg-white dark:bg-slate-900 z-10 pb-2 border-b border-slate-100 dark:border-slate-800">
                            <div>
                                <h3 className="text-xl font-bold text-slate-800 dark:text-white">Progress Logs</h3>
                                <p className="text-sm text-slate-500 dark:text-slate-400">{loggedDays} entries recorded</p>
                            </div>
                            <button onClick={() => setIsHistoryOpen(false)} className="bg-slate-100 dark:bg-slate-800 p-2 rounded-full text-slate-500 dark:text-slate-400"><X size={20} /></button>
                        </div>

                        <div className="space-y-0 pb-12">
                            {sortedLogs.length > 0 ? (
                                sortedLogs.map((log, index) => (
                                    <div key={index} className="flex gap-4 relative pb-8 last:pb-0 group">
                                        {index !== sortedLogs.length - 1 && (
                                            <div className="absolute left-[9px] top-2 bottom-0 w-0.5 bg-slate-200 dark:bg-slate-800"></div>
                                        )}
                                        <div className="flex-shrink-0 w-5 h-5 rounded-full bg-indigo-100 dark:bg-indigo-900/30 border-2 border-indigo-500 dark:border-indigo-400 z-10 mt-1"></div>
                                        <div className="flex-1">
                                            <p className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1">
                                                {formatDate(log.date)}
                                            </p>
                                            <div className="bg-slate-50 dark:bg-slate-800 p-3 rounded-xl rounded-tl-none border border-slate-100 dark:border-slate-700 text-sm text-slate-700 dark:text-slate-200 leading-relaxed shadow-sm">
                                                {log.note}
                                            </div>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="text-center py-10 opacity-50">
                                    <History size={48} className="mx-auto mb-4 text-slate-300 dark:text-slate-600" />
                                    <p className="text-slate-500 dark:text-slate-400">No logs recorded yet.</p>
                                </div>
                            )}
                        </div>
                    </div>
                </>
            )}

        </div>
    );
};

export default GoalCard;