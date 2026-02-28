import { ArrowUpRight } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="py-20 px-6 md:px-12 bg-white border-t border-black/5">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="text-center md:text-left">
            <h2 className="text-2xl font-bold tracking-tighter uppercase mb-2">Studio.</h2>
            <p className="text-sm text-neutral-500">© 2024 Design Studio. All rights reserved.</p>
          </div>
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-16">
            <div className="flex gap-8">
              <a href="#" className="text-sm font-medium hover:underline underline-offset-4">Privacy Policy</a>
              <a href="#" className="text-sm font-medium hover:underline underline-offset-4">Terms of Service</a>
            </div>
            <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="w-12 h-12 rounded-full border border-black/10 flex items-center justify-center hover:bg-black hover:text-white transition-all"><ArrowUpRight className="w-5 h-5 -rotate-45" /></button>
          </div>
        </div>
      </div>
    </footer>
  );
};