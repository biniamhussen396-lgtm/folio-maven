import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { toast } from 'sonner';
import { Mail, User, Github, Twitter, Instagram, Linkedin, Send } from 'lucide-react';
import { cn } from '../lib/utils';
import { Button } from './Navbar';
import { SectionHeading } from './SectionHeading';

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export const Contact = () => {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormValues) => {
    await new Promise(resolve => setTimeout(resolve, 1500));
    console.log(data);
    toast.success("Message sent! I'll get back to you soon.");
    reset();
  };

  const socialIcons = [
    { Icon: Github, href: '#' },
    { Icon: Twitter, href: '#' },
    { Icon: Instagram, href: '#' },
    { Icon: Linkedin, href: '#' }
  ];

  return (
    <section id="contact" className="py-24 px-6 md:px-12 bg-neutral-50/50">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <SectionHeading subtitle="Get in Touch" className="mb-8">Let's create something <br /><span className="italic">extraordinary</span> together.</SectionHeading>
            <div className="space-y-12">
              <p className="text-xl text-neutral-600 leading-relaxed font-light">Have a project in mind or just want to say hi? Feel free to reach out. I'm always open to new opportunities and collaborations.</p>
              <div className="space-y-6">
                <a href="mailto:hello@studio.design" className="flex items-center gap-6 group">
                  <div className="w-14 h-14 rounded-full border border-black/10 flex items-center justify-center group-hover:bg-black group-hover:text-white transition-all duration-300"><Mail className="w-6 h-6" /></div>
                  <div><p className="text-xs uppercase tracking-widest text-neutral-400 mb-1">Email Me</p><p className="text-xl font-medium">hello@studio.design</p></div>
                </a>
                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 rounded-full border border-black/10 flex items-center justify-center group-hover:bg-black group-hover:text-white transition-all duration-300"><User className="w-6 h-6" /></div>
                  <div><p className="text-xs uppercase tracking-widest text-neutral-400 mb-1">Location</p><p className="text-xl font-medium">London, UK / Remote</p></div>
                </div>
              </div>
              <div className="pt-8 border-t border-black/5 flex gap-6">
                {socialIcons.map(({ Icon, href }, i) => (
                  <a key={i} href={href} className="w-10 h-10 rounded-full bg-white border border-black/5 flex items-center justify-center hover:scale-110 transition-transform shadow-sm"><Icon className="w-5 h-5" /></a>
                ))}
              </div>
            </div>
          </div>
          <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-xl shadow-black/5">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
              <div className="space-y-4">
                <label className="text-sm font-medium block">Name</label>
                <input {...register('name')} placeholder="Your name" className={cn("w-full bg-neutral-50 border border-transparent rounded-2xl px-6 py-4 outline-none focus:ring-2 ring-black/5 transition-all", errors.name && "border-red-500/50 bg-red-50/10")} />
                {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name.message}</p>}
              </div>
              <div className="space-y-4">
                <label className="text-sm font-medium block">Email</label>
                <input {...register('email')} placeholder="hello@example.com" className={cn("w-full bg-neutral-50 border border-transparent rounded-2xl px-6 py-4 outline-none focus:ring-2 ring-black/5 transition-all", errors.email && "border-red-500/50 bg-red-50/10")} />
                {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>}
              </div>
              <div className="space-y-4">
                <label className="text-sm font-medium block">Message</label>
                <textarea {...register('message')} placeholder="Tell me about your project..." rows={5} className={cn("w-full bg-neutral-50 border border-transparent rounded-2xl px-6 py-4 outline-none focus:ring-2 ring-black/5 transition-all resize-none", errors.message && "border-red-500/50 bg-red-50/10")} />
                {errors.message && <p className="text-xs text-red-500 mt-1">{errors.message.message}</p>}
              </div>
              <Button type="submit" disabled={isSubmitting} className="w-full py-5 h-auto text-sm">
                {isSubmitting ? "Sending..." : (<span className="flex items-center gap-2">Send Message <Send className="w-4 h-4" /></span>)}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};