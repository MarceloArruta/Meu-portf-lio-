import React, { useState } from 'react';
import { Plus, Trash2, CheckCircle2, Circle, Calendar, Tag } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Task {
  id: string;
  text: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
}

export default function TaskManager() {
  const [tasks, setTasks] = useState<Task[]>([
    { id: '1', text: 'Explorar o novo portal Nexus', completed: true, priority: 'medium' },
    { id: '2', text: 'Definir o próximo App para construir', completed: false, priority: 'high' },
  ]);
  const [newTask, setNewTask] = useState('');

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    
    const task: Task = {
      id: Date.now().toString(),
      text: newTask,
      completed: false,
      priority: 'medium'
    };
    
    setTasks([task, ...tasks]);
    setNewTask('');
  };

  const toggleTask = (id: string) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <header className="mb-10">
        <h2 className="text-3xl font-bold text-zinc-900 tracking-tight">Tarefas</h2>
        <p className="text-zinc-500 mt-1">Gerencie suas atividades diárias com foco e clareza.</p>
      </header>

      <form onSubmit={addTask} className="mb-8 flex gap-3">
        <div className="relative flex-1">
          <input
            type="text"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            placeholder="O que precisa ser feito?"
            className="w-full px-4 py-3 bg-white border border-zinc-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
          />
        </div>
        <button
          type="submit"
          className="px-6 py-3 bg-indigo-600 text-white font-medium rounded-xl hover:bg-indigo-700 shadow-md shadow-indigo-200 transition-all flex items-center gap-2"
        >
          <Plus size={20} />
          Adicionar
        </button>
      </form>

      <div className="space-y-3">
        <AnimatePresence initial={false}>
          {tasks.map((task) => (
            <motion.div
              key={task.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className={`group flex items-center gap-4 p-4 bg-white border rounded-2xl transition-all ${
                task.completed ? 'border-zinc-100 bg-zinc-50/50' : 'border-zinc-200 shadow-sm hover:border-indigo-200'
              }`}
            >
              <button 
                onClick={() => toggleTask(task.id)}
                className={`transition-colors ${task.completed ? 'text-emerald-500' : 'text-zinc-300 hover:text-indigo-500'}`}
              >
                {task.completed ? <CheckCircle2 size={24} /> : <Circle size={24} />}
              </button>
              
              <span className={`flex-1 text-lg ${task.completed ? 'text-zinc-400 line-through' : 'text-zinc-700'}`}>
                {task.text}
              </span>

              <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button 
                  onClick={() => deleteTask(task.id)}
                  className="p-2 text-zinc-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {tasks.length === 0 && (
          <div className="text-center py-20 bg-zinc-50 rounded-3xl border border-dashed border-zinc-200">
            <p className="text-zinc-400">Nenhuma tarefa pendente. Aproveite seu tempo livre!</p>
          </div>
        )}
      </div>
    </div>
  );
}
