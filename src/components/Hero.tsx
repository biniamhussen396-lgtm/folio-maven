import { motion } from 'framer-motion';
import { Download } from 'lucide-react';
import { Button } from './Navbar';

export const Hero = () => {
  return (
    <section className="relative h-[90vh] md:h-screen flex flex-col justify-center px-6 md:px-12 pt-20 overflow-hidden">
      <div className="max-w-7xl mx-auto w-full relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="inline-block text-xs md:text-sm uppercase tracking-[0.4em] mb-6 text-neutral-500">
            Creative Director & Digital Architect
          </span>
          <h1 className="text-5xl md:text-[10rem] font-light leading-[0.9] tracking-tighter mb-12">
            Crafting <br />
            <span className="italic">Excellence.</span>
          </h1>
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <p className="max-w-md text-lg md:text-xl text-neutral-600 leading-relaxed font-light">
              I partner with forward-thinking brands to create digital experiences that resonate, inspire, and drive results.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#work"><Button size="lg">View Work</Button></a>
              <Button variant="outline" size="lg" className="gap-2">
                Resume <Download className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
      
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-1/2 h-1/2 bg-neutral-100 rounded-full blur-[120px] -z-10 opacity-50" />
      <div className="absolute bottom-0 left-1/4 w-1/3 h-1/3 bg-neutral-200 rounded-full blur-[100px] -z-10 opacity-30" />
    </section>
  );
};