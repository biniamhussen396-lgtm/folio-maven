import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, X, ChevronRight } from 'lucide-react';
import { cn } from '../lib/utils';
import { projects, Project } from '../data/projects';
import { SectionHeading } from './SectionHeading';

export const Portfolio = () => {
  const [filter, setFilter] = useState<'All' | Project['category']>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories: ('All' | Project['category'])[] = ['All', 'Branding', 'UI/UX', 'Web Design', 'Editorial', 'Product'];
  const filteredProjects = filter === 'All' ? projects : projects.filter(p => p.category === filter);

  return (
    <section id="work" className="py-24 px-6 md:px-12 bg-neutral-50/50">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <SectionHeading subtitle="Selected Works" className="mb-0">
            Portfolio
          </SectionHeading>
          
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={cn(
                  "px-4 py-1.5 rounded-full text-xs font-medium transition-all",
                  filter === cat ? "bg-black text-white" : "bg-white border border-black/10 hover:border-black/30"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group cursor-pointer"
                onClick={() => setSelectedProject(project)}
              >
                <div className="relative overflow-hidden aspect-[4/5] rounded-2xl bg-neutral-200">
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="bg-white text-black w-14 h-14 rounded-full flex items-center justify-center scale-0 group-hover:scale-100 transition-transform duration-500 delay-75">
                      <ArrowUpRight className="w-6 h-6" />
                    </div>
                  </div>
                  <div className="absolute top-4 left-4">
                    <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-sm">
                      {project.category}
                    </span>
                  </div>
                </div>
                <div className="mt-4 flex justify-between items-start">
                  <div>
                    <h3 className="text-xl font-medium tracking-tight group-hover:underline underline-offset-4">{project.title}</h3>
                    <p className="text-sm text-neutral-500 mt-1">{project.year}</p>
                  </div>
                  <ChevronRight className="w-5 h-5 opacity-30" />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedProject(null)} className="absolute inset-0 bg-black/80 backdrop-blur-md" />
            <motion.div initial={{ opacity: 0, y: 50, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 50, scale: 0.95 }} className="relative w-full max-w-5xl h-full max-h-[90vh] bg-white rounded-3xl overflow-y-auto shadow-2xl">
              <button onClick={() => setSelectedProject(null)} className="sticky top-6 right-6 ml-auto z-10 w-12 h-12 bg-black text-white rounded-full flex items-center justify-center hover:scale-110 transition-transform"><X className="w-6 h-6" /></button>
              <div className="p-8 md:p-16">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20">
                  <div>
                    <span className="text-xs uppercase tracking-[0.3em] text-neutral-500 block mb-4">{selectedProject.category}</span>
                    <h2 className="text-4xl md:text-6xl font-light mb-8">{selectedProject.title}</h2>
                    <p className="text-xl text-neutral-600 leading-relaxed mb-12">{selectedProject.description}</p>
                    <div className="grid grid-cols-2 gap-8 mb-12">
                      <div><p className="text-xs uppercase tracking-widest text-neutral-500 mb-2">Client</p><p className="font-medium">{selectedProject.client}</p></div>
                      <div><p className="text-xs uppercase tracking-widest text-neutral-500 mb-2">Year</p><p className="font-medium">{selectedProject.year}</p></div>
                    </div>
                    <div className="space-y-10">
                      <div><h4 className="text-lg font-medium mb-4 flex items-center gap-2"><div className="w-8 h-[1px] bg-black" /> Challenge</h4><p className="text-neutral-600 leading-relaxed">{selectedProject.challenge}</p></div>
                      <div><h4 className="text-lg font-medium mb-4 flex items-center gap-2"><div className="w-8 h-[1px] bg-black" /> Solution</h4><p className="text-neutral-600 leading-relaxed">{selectedProject.solution}</p></div>
                    </div>
                  </div>
                  <div className="space-y-8">
                    <img src={selectedProject.image} alt={selectedProject.title} className="w-full aspect-square object-cover rounded-2xl" />
                    <div className="bg-neutral-50 p-8 rounded-2xl">
                      <h4 className="text-lg font-medium mb-6">Key Results</h4>
                      <ul className="space-y-4">
                        {selectedProject.results.map((res, i) => (
                          <li key={i} className="flex items-start gap-4"><div className="w-6 h-6 rounded-full bg-black text-white text-[10px] flex items-center justify-center shrink-0 mt-0.5">{i + 1}</div><span className="text-neutral-600">{res}</span></li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};