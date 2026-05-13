import React from 'react';
import { Layout } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="flex justify-between items-center px-[5%] py-6 bg-slate-950/80 backdrop-blur-md sticky top-0 z-[100] border-b border-white/10">
      <div className="flex items-center gap-2.5">
        <Layout size={32} className="text-indigo-500" />
        <span className="text-2xl font-bold tracking-tight">DevStack</span>
      </div>
      
      <div className="hidden md:flex gap-8">
        <a href="/" className="font-medium hover:text-indigo-400 transition-colors">Home</a>
        <a href="#" className="text-slate-400 hover:text-white transition-colors">Docs</a>
        <a href="#" className="text-slate-400 hover:text-white transition-colors">GitHub</a>
      </div>

      <button className="btn-primary">Get Started</button>
    </nav>
  );
};

export default Navbar;
