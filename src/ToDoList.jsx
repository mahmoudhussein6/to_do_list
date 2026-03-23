import React, { useState, useEffect } from "react";

function ToDoList() {
    const [tasks, setTasks] = useState(() => {
        const savedTasks = localStorage.getItem("tasks");
        return savedTasks ? JSON.parse(savedTasks) : [];
    });
    const [newTask, setNewTask] = useState("");
    const [editingIndex, setEditingIndex] = useState(null);
    const [editingText, setEditingText] = useState("");

    useEffect(() => {
        localStorage.setItem("tasks", JSON.stringify(tasks));
    }, [tasks]);

    function handleInputChange(event) {
        setNewTask(event.target.value);
    }

    function addTask() {
        if(newTask.trim() !== ""){
            setTasks(t=>[...t, {text:newTask, completed:false}]);
            setNewTask("");
        }
    }

    function toggleTask(index) {
        const updatedTasks = [...tasks];
        updatedTasks[index].completed = !updatedTasks[index].completed;
        setTasks(updatedTasks);
    }

    function deleteTask(index) {
        const updatedTasks = tasks.filter((_, i) => i !== index);
        setTasks(updatedTasks);
    }

    function startEditing(index) {
        setEditingIndex(index);
        setEditingText(tasks[index].text);
    }

    function saveEdit() {
        if (editingText.trim() !== "") {
            const updatedTasks = [...tasks];
            updatedTasks[editingIndex].text = editingText;
            setTasks(updatedTasks);
            setEditingIndex(null);
        }
    }

    function moveTaskUp(index) {
        if (index > 0) {
            const updatedTasks = [...tasks];
            [updatedTasks[index], updatedTasks[index - 1]] = [updatedTasks[index - 1], updatedTasks[index]];
            setTasks(updatedTasks);
        }
    }

    function moveTaskDown(index) {
        if (index < tasks.length - 1) {
            const updatedTasks = [...tasks];
            [updatedTasks[index], updatedTasks[index + 1]] = [updatedTasks[index + 1], updatedTasks[index]];
            setTasks(updatedTasks);
        }
    }

    return (
        <div className="min-h-screen bg-[#0f172a] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900 via-slate-900 to-black flex items-center justify-center p-6 selection:bg-purple-500/30">
            <div className="w-full max-w-lg bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] p-10 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.5)]">
                <header className="text-center mb-10">
                    <h1 className="text-5xl font-black bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-3 tracking-tight">
                        Task Flow
                    </h1>
                    <p className="text-slate-400 font-medium">Elevate your productivity</p>
                </header>
                
                <div className="flex gap-3 mb-10 group bg-white/5 p-2 rounded-3xl border border-white/5 focus-within:border-purple-500/30 transition-all duration-300">
                    <input 
                        className="flex-1 bg-transparent px-5 py-4 text-white placeholder-slate-500 focus:outline-none text-lg font-light" 
                        type="text" 
                        value={newTask} 
                        onChange={handleInputChange} 
                        onKeyDown={(e) => e.key === 'Enter' && addTask()}
                        placeholder="Create a new task..." 
                    />
                    <button 
                        onClick={addTask}
                        className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold px-8 rounded-2xl shadow-lg shadow-indigo-500/20 active:scale-[0.98] transition-all"
                    >
                        Add
                    </button>
                </div>

                <div className="space-y-4 max-h-[450px] overflow-y-auto pr-2 custom-scrollbar">
                    {tasks.map((task, index) => (
                        <div 
                            key={index}
                            className={`group flex items-center gap-4 bg-white/[0.03] hover:bg-white/[0.07] border border-white/5 rounded-2xl p-5 transition-all duration-300 ${task.completed ? 'opacity-60' : ''}`}
                        >
                            <button 
                                onClick={() => toggleTask(index)}
                                className={`w-7 h-7 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                                    task.completed 
                                    ? 'bg-emerald-500 border-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.3)]' 
                                    : 'border-slate-600 group-hover:border-purple-400'
                                }`}
                            >
                                {task.completed && (
                                    <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                    </svg>
                                )}
                            </button>

                            {editingIndex === index ? (
                                <input 
                                    className="flex-1 bg-white/5 border border-purple-500/30 rounded-xl px-3 py-1 text-white focus:outline-none focus:ring-1 focus:ring-purple-500/50 transition-all font-light"
                                    value={editingText}
                                    onChange={(e) => setEditingText(e.target.value)}
                                    onBlur={saveEdit}
                                    onKeyDown={(e) => e.key === 'Enter' && saveEdit()}
                                    autoFocus
                                />
                            ) : (
                                <span 
                                    className={`flex-1 text-lg transition-all duration-500 cursor-pointer ${
                                        task.completed 
                                        ? 'text-slate-500 line-through decoration-emerald-500/50' 
                                        : 'text-slate-100 font-medium'
                                    }`}
                                    onDoubleClick={() => startEditing(index)}
                                >
                                    {task.text}
                                </span>
                            )}
                            
                            <div className="flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button 
                                    className="p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-xl transition-all" 
                                    onClick={() => startEditing(index)}
                                    title="Edit"
                                >
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                    </svg>
                                </button>
                                <button 
                                    className="p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-xl transition-all" 
                                    onClick={() => moveTaskUp(index)}
                                    title="Move Up"
                                >
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                                    </svg>
                                </button>
                                <button 
                                    className="p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-xl transition-all" 
                                    onClick={() => moveTaskDown(index)}
                                    title="Move Down"
                                >
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                    </svg>
                                </button>
                                <button 
                                    className="p-2 text-red-400/60 hover:text-red-400 hover:bg-red-400/10 rounded-xl transition-all" 
                                    onClick={() => deleteTask(index)}
                                    title="Delete"
                                >
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>
                            </div>
                        </div>
                    ))}
                    
                    {tasks.length === 0 && (
                        <div className="text-center py-20 bg-white/[0.02] rounded-[2rem] border border-dashed border-white/5">
                            <div className="w-20 h-20 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-3xl flex items-center justify-center mx-auto mb-6">
                                <svg className="w-10 h-10 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <p className="text-slate-400 text-lg font-medium">All caught up!</p>
                            <p className="text-slate-500 text-sm">Add a task to get things moving.</p>
                        </div>
                    )}
                </div>
                
                {tasks.length > 0 && (
                    <footer className="mt-8 pt-8 border-t border-white/10 flex justify-between items-center px-2">
                        <span className="text-slate-500 text-sm font-medium">
                            {tasks.filter(t => !t.completed).length} items remaining
                        </span>
                        <button 
                            onClick={() => setTasks(tasks.filter(t => !t.completed))}
                            className="text-purple-400 hover:text-purple-300 text-sm font-bold transition-colors"
                        >
                            Clear completed
                        </button>
                    </footer>
                )}
            </div>
        </div>
    );
}

export default ToDoList;
