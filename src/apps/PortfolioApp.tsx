import React from 'react';
import { 
  Code2, 
  Palette, 
  Box, 
  FileSpreadsheet, 
  Camera, 
  Cpu, 
  ExternalLink, 
  User,
  Briefcase,
  GraduationCap,
  Layers,
  MessageCircle,
  Phone
} from 'lucide-react';
import { motion } from 'motion/react';

interface Skill {
  name: string;
  level: string;
  icon: React.ElementType;
  color: string;
}

interface Project {
  title: string;
  description: string;
  tags: string[];
  image: string;
}

export default function PortfolioApp() {
  const skills: Skill[] = [
    { name: 'HTML, CSS & JavaScript', level: 'Intermediário', icon: Code2, color: 'text-orange-500' },
    { name: 'Pacote Office', level: 'Intermediário', icon: FileSpreadsheet, color: 'text-blue-600' },
    { name: 'Adobe Photoshop', level: 'Intermediário', icon: Palette, color: 'text-blue-400' },
    { name: 'SketchUp', level: 'Intermediário', icon: Box, color: 'text-red-500' },
    { name: 'Blender', level: 'Básico', icon: Box, color: 'text-orange-400' },
    { name: 'Automação de Planilhas', level: 'Avançado', icon: Cpu, color: 'text-emerald-600' },
    { name: 'Edição de Fotos', level: 'Avançado', icon: Camera, color: 'text-purple-500' },
    { name: 'Sistemas de Paletização', level: 'Especialista', icon: Layers, color: 'text-zinc-700' },
  ];

  const projects: Project[] = [
    {
      title: 'MBA Hub Portal',
      description: 'Um hub centralizado para gerenciar múltiplos micro-aplicativos em uma única interface.',
      tags: ['React', 'Tailwind', 'Motion'],
      image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&h=400&q=80'
    },
    {
      title: 'Task Manager Pro',
      description: 'Gerenciador de tarefas com foco em UX, animações fluidas e persistência de dados.',
      tags: ['TypeScript', 'Lucide', 'UI/UX'],
      image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=600&h=400&q=80'
    },
    {
      title: 'Sistema de Paletização',
      description: 'Desenvolvimento de lógica empresarial para otimização de processos logísticos.',
      tags: ['Logística', 'Eficiência', 'Enterprise'],
      image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=600&h=400&q=80'
    }
  ];

  return (
    <div className="min-h-full bg-white text-zinc-900 pb-20">
      {/* Hero Section */}
      <section className="relative h-[40vh] flex items-center justify-center overflow-hidden bg-zinc-900">
        <div className="absolute inset-0 opacity-30">
          <img 
            src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1920&q=80" 
            alt="Background Systems" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="relative z-10 text-center px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-24 h-24 rounded-full bg-indigo-600 mx-auto mb-6 border-4 border-white/10 overflow-hidden shadow-2xl shadow-indigo-500/40"
          >
            <img 
              src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=400&h=400&q=80" 
              alt="Marcelo Profile" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-2"
          >
            Marcelo Arruta
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-zinc-400 text-lg font-medium mb-8"
          >
            Desenvolvedor & Especialista em Soluções Digitais
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-wrap justify-center gap-4"
          >
            <a 
              href="https://wa.me/5511932140955" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-full font-bold flex items-center gap-2 transition-all shadow-lg shadow-indigo-500/20"
            >
              <MessageCircle size={20} />
              Entrar em contato
            </a>
            <button 
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-white/10 hover:bg-white/20 text-white backdrop-blur-md px-8 py-3 rounded-full font-bold transition-all border border-white/20"
            >
              Ver Projetos
            </button>
          </motion.div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-6 -mt-10 relative z-20">
        {/* About Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-3xl shadow-xl shadow-zinc-200/50 p-8 border border-zinc-100 mb-12 overflow-hidden relative"
        >
          <div className="grid md:grid-cols-3 gap-8 relative z-10">
            <div className="md:col-span-2">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <User className="text-indigo-600" size={24} />
                Sobre Mim
              </h2>
              <p className="text-zinc-600 leading-relaxed text-lg mb-6">
                Profissional versátil com experiência que transita entre o desenvolvimento de software, 
                design gráfico e modelagem 3D. Especializado em criar soluções que automatizam processos 
                e melhoram a eficiência empresarial, desde planilhas inteligentes até sistemas complexos 
                de paletização.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <img 
                  src="https://images.unsplash.com/photo-1518433278981-1127cc58418b?auto=format&fit=crop&w=400&h=200&q=80" 
                  alt="System Code" 
                  className="rounded-xl object-cover h-32 w-full border border-zinc-100 shadow-sm"
                  referrerPolicy="no-referrer"
                />
                <img 
                  src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=400&h=200&q=80" 
                  alt="Cybersecurity Systems" 
                  className="rounded-xl object-cover h-32 w-full border border-zinc-100 shadow-sm"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
            <div className="bg-zinc-50 rounded-2xl p-6 border border-zinc-100">
              <h3 className="font-bold text-zinc-900 mb-4 flex items-center gap-2">
                <Briefcase size={18} className="text-indigo-600" />
                Destaque Profissional
              </h3>
              <ul className="space-y-3 text-sm text-zinc-600 mb-6">
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-1.5 shrink-0" />
                  Desenvolvimento de Sistemas de Paletização
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-1.5 shrink-0" />
                  Automação de Fluxos de Trabalho
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-1.5 shrink-0" />
                  Modelagem e Visualização 3D
                </li>
              </ul>
              <img 
                src="https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?auto=format&fit=crop&w=400&h=300&q=80" 
                alt="Hardware Systems" 
                className="rounded-xl object-cover w-full h-40 border border-zinc-200 shadow-inner"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </motion.div>

        {/* Knowledge Section */}
        <section className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold tracking-tight flex items-center gap-3">
              <GraduationCap className="text-indigo-600" size={32} />
              Conhecimentos
            </h2>
            <div className="hidden md:block">
              <img 
                src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=300&h=60&q=80" 
                alt="Systems Tech" 
                className="h-12 rounded-lg object-cover opacity-50 grayscale hover:grayscale-0 transition-all"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                className="p-6 bg-zinc-50 rounded-2xl border border-zinc-100 hover:border-indigo-200 hover:bg-white hover:shadow-lg hover:shadow-indigo-500/5 transition-all group"
              >
                <skill.icon className={`${skill.color} mb-4 group-hover:scale-110 transition-transform`} size={32} />
                <h3 className="font-bold text-zinc-900 mb-1">{skill.name}</h3>
                <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">{skill.level}</span>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="mb-20">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold tracking-tight flex items-center gap-3">
              <Code2 className="text-indigo-600" size={32} />
              Apps & Projetos
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + (0.1 * index) }}
                className="group bg-white border border-zinc-200 rounded-3xl overflow-hidden hover:shadow-2xl hover:shadow-zinc-200 transition-all"
              >
                <div className="h-48 overflow-hidden relative">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                    <button className="bg-white text-zinc-900 px-4 py-2 rounded-full text-sm font-bold flex items-center gap-2">
                      Ver Projeto <ExternalLink size={14} />
                    </button>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex gap-2 mb-3">
                    {project.tags.map(tag => (
                      <span key={tag} className="text-[10px] font-bold uppercase tracking-widest px-2 py-1 bg-zinc-100 text-zinc-500 rounded-md">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-zinc-900">{project.title}</h3>
                  <p className="text-zinc-500 text-sm leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section className="bg-indigo-600 rounded-[3rem] p-12 text-center text-white shadow-2xl shadow-indigo-500/20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-400/20 rounded-full -ml-32 -mb-32 blur-3xl" />
          
          <div className="relative z-10">
            <h2 className="text-4xl font-bold mb-6 tracking-tight">Vamos transformar sua ideia em realidade?</h2>
            <p className="text-indigo-100 text-lg mb-10 max-w-2xl mx-auto">
              Estou disponível para novos projetos e parcerias. Entre em contato agora mesmo pelo WhatsApp e vamos conversar!
            </p>
            <a 
              href="https://wa.me/5511932140955" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-white text-indigo-600 px-10 py-4 rounded-full font-black text-xl hover:bg-indigo-50 transition-all shadow-xl"
            >
              <Phone size={24} />
              Falar no WhatsApp
            </a>
          </div>
        </section>
      </div>

      {/* Floating WhatsApp Button */}
      <motion.a
        href="https://wa.me/5511932140955"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-8 right-8 w-16 h-16 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl z-50 hover:shadow-[#25D366]/40 transition-shadow"
      >
        <MessageCircle size={32} fill="currentColor" />
      </motion.a>
    </div>
  );
}
