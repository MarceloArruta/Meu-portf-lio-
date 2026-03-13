import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  CheckSquare, 
  Settings, 
  Plus, 
  ChevronLeft, 
  ChevronRight,
  Home,
  UserCircle,
  Layers
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import TaskManager from './apps/TaskManager';
import PortfolioApp from './apps/PortfolioApp';
import PalletizerApp from './apps/PalletizerApp';

// Tipos para os nossos Apps
interface AppConfig {
  id: string;
  name: string;
  icon: React.ElementType;
  component: React.ReactNode;
}

// Componente Placeholder para o "App Antigo" (que estava vazio)
const WelcomeApp = () => (
  <div className="flex flex-col items-center justify-center h-full text-center p-8">
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-md"
    >
      <Home className="w-16 h-16 mx-auto mb-6 text-indigo-500" />
      <h1 className="text-4xl font-bold text-zinc-900 mb-4 tracking-tight">Bem-vindo ao MBA Hub</h1>
      <p className="text-zinc-500 text-lg mb-6">
        Este é o seu portal profissional.
      </p>
      <div className="mt-8 p-6 bg-zinc-900 rounded-2xl border border-zinc-800 shadow-xl">
        <p className="text-emerald-400 font-mono text-sm mb-2 text-left">
          // Dev Quote
        </p>
        <p className="text-zinc-300 font-mono italic text-lg leading-relaxed">
          "Talk is cheap. Show me the code."
        </p>
        <p className="text-zinc-500 font-mono text-xs mt-4 text-right">
          - Linus Torvalds
        </p>
      </div>
    </motion.div>
  </div>
);

export default function App() {
  const [activeApp, setActiveApp] = useState('portfolio');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const apps: AppConfig[] = [
    { id: 'welcome', name: 'Início', icon: Home, component: <WelcomeApp /> },
    { id: 'portfolio', name: 'Meu Currículo', icon: UserCircle, component: <PortfolioApp /> },
    { id: 'palletizer', name: 'Paletizador', icon: Layers, component: <PalletizerApp /> },
    { id: 'tasks', name: 'Tarefas', icon: CheckSquare, component: <TaskManager /> },
  ];

  const currentApp = apps.find(app => app.id === activeApp) || apps[0];

  return (
    <div className="flex h-screen bg-zinc-50 font-sans text-zinc-900 overflow-hidden">
      {/* Sidebar */}
      <motion.aside 
        initial={false}
        animate={{ width: isSidebarOpen ? 260 : 80 }}
        className="bg-white border-right border-zinc-200 flex flex-col relative z-10 shadow-sm"
      >
        <div className="p-6 flex items-center justify-between">
          <AnimatePresence mode="wait">
              <motion.span 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="font-bold text-xl tracking-tighter text-indigo-600"
              >
                MBA HUB
              </motion.span>
          </AnimatePresence>
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-1.5 hover:bg-zinc-100 rounded-lg transition-colors text-zinc-500"
          >
            {isSidebarOpen ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
          </button>
        </div>

        <nav className="flex-1 px-3 space-y-1">
          <button 
            onClick={() => setActiveApp('portfolio')}
            className="w-full flex items-center gap-3 px-3 py-3 rounded-xl bg-indigo-600 text-white font-bold shadow-lg shadow-indigo-500/20 hover:bg-indigo-700 transition-all mb-6"
          >
            <UserCircle size={22} />
            {isSidebarOpen && <span>Entrar em contato</span>}
          </button>

          {apps.map((app) => (
            <button
              key={app.id}
              onClick={() => setActiveApp(app.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group ${
                activeApp === app.id 
                  ? 'bg-indigo-50 text-indigo-600 font-medium' 
                  : 'text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900'
              }`}
            >
              <app.icon size={22} className={activeApp === app.id ? 'text-indigo-600' : 'text-zinc-400 group-hover:text-zinc-600'} />
              {isSidebarOpen && <span className="truncate">{app.name}</span>}
            </button>
          ))}
          
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-zinc-400 border border-dashed border-zinc-200 mt-4 hover:border-indigo-300 hover:text-indigo-400 transition-all">
            <Plus size={22} />
            {isSidebarOpen && <span>Novo App</span>}
          </button>
        </nav>

        <div className="p-4 border-t border-zinc-100">
          <div className={`flex items-center gap-3 ${isSidebarOpen ? 'px-2' : 'justify-center'}`}>
            <div className="w-8 h-8 rounded-full bg-indigo-100 overflow-hidden border border-zinc-200">
              <img 
                src="https://images.unsplash.com/photo-1587620962725-abab7fe55159?auto=format&fit=crop&w=100&h=100&q=80" 
                alt="Profile" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            {isSidebarOpen && (
              <div className="flex flex-col overflow-hidden">
                <span className="text-sm font-medium truncate">Marcelo</span>
                <span className="text-[10px] text-zinc-400 truncate">marcelo.b.arruta@gmail.com</span>
              </div>
            )}
          </div>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 relative overflow-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeApp}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.2 }}
            className="h-full"
          >
            {currentApp.component}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
