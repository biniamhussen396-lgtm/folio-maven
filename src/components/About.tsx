import { motion } from 'framer-motion';
import { Award, Quote } from 'lucide-react';
import { SectionHeading } from './SectionHeading';

export const About = () => {
  const awards = [
    { year: '2024', title: 'Awwwards - Site of the Day', project: 'Ether Mobile' },
    { year: '2023', title: 'Red Dot Design Award', project: 'Lumina Speaker' },
    { year: '2023', title: 'Behance Featured - Branding', project: 'Modernist Identity' },
    { year: '2022', title: 'FWA - Site of the Month', project: 'Nexus Workspace' },
  ];

  const testimonials = [
    { name: 'Sarah Chen', role: 'CEO at Ether Labs', content: "Working with Studio was a transformative experience. They didn't just design an app; they built a brand philosophy that scaled our business beyond expectation." },
    { name: 'Marcus Thorne', role: 'Creative Director at Struktur', content: "Precision, minimalism, and a deep understanding of architectural language. The identity system they created is still our most valuable asset." }
  ];

  return (
    <section id="about" className="py-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24 items-center mb-32">
          <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative">
            <div className="relative aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl">
              <img src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/84dd0afa-b98a-42c1-8753-a0ed66e0e589/about-me-professional-portrait-c8cea3c3-1772300904740.webp" alt="Professional Portrait" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-black text-white rounded-full flex items-center justify-center p-8 text-center rotate-12"><span className="text-xs font-bold uppercase tracking-widest">10+ Years of Experience</span></div>
          </motion.div>
          <div>
            <SectionHeading subtitle="Who I Am" className="mb-8">Pushing boundaries of digital design.</SectionHeading>
            <div className="space-y-6 text-lg text-neutral-600 leading-relaxed font-light">
              <p>Based in London, I am an independent designer and art director focused on creating clean, functional, and aesthetically pleasing digital products.</p>
              <p>My approach is rooted in minimalist principles, where every pixel serves a purpose. I believe that great design is not just how it looks, but how it works and how it makes the user feel.</p>
              <p>Over the past decade, I've had the privilege of working with global startups and established corporations, helping them find their unique voice in the digital landscape.</p>
            </div>
            <div className="mt-12 flex flex-wrap gap-4">
              {['Art Direction', 'UI/UX Design', 'Branding', 'Typography', 'Interaction Design'].map(skill => (<span key={skill} className="px-5 py-2 rounded-full border border-black/10 text-sm font-medium">{skill}</span>))}
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-20 mb-32">
          <div className="lg:col-span-1">
            <h3 className="text-3xl font-light mb-8 flex items-center gap-3"><Award className="w-8 h-8" /> Awards</h3>
            <p className="text-neutral-500 mb-8">Recognition from the industry leaders for design excellence and innovative thinking.</p>
          </div>
          <div className="lg:col-span-2">
            <div className="divide-y divide-black/10">
              {awards.map((award, i) => (
                <div key={i} className="py-6 flex justify-between items-center group hover:bg-neutral-50 transition-colors px-4 -mx-4">
                  <div><p className="text-xs text-neutral-400 mb-1 uppercase tracking-widest">{award.year}</p><h4 className="text-xl font-medium">{award.title}</h4></div>
                  <p className="text-sm italic text-neutral-500">{award.project}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="bg-black text-white rounded-[3rem] p-12 md:p-20 overflow-hidden relative">
          <Quote className="absolute top-12 left-12 w-24 h-24 text-white/5 -z-0" />
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24">
            {testimonials.map((t, i) => (
              <div key={i} className="space-y-6">
                <p className="text-2xl md:text-3xl font-light leading-relaxed italic">"{t.content}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-[1px] bg-white/30" />
                  <div><p className="font-medium text-lg">{t.name}</p><p className="text-sm text-white/50">{t.role}</p></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};