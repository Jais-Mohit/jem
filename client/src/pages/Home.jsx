import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { ShieldCheck, Zap, Server, Globe } from 'lucide-react';

const Home = () => {
  const [health, setHealth] = useState(null);

  useEffect(() => {
    api.get('/health')
      .then(res => setHealth(res))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="px-[5%] py-16">
      <section className="text-center mb-20">
        <h1 className="text-6xl md:text-7xl font-extrabold mb-6 tracking-tighter">
          Modern Fullstack <span className="text-indigo-500">Architecture</span>
        </h1>
        <p className="text-slate-400 text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          A premium folder structure for React and Node.js applications, built with Tailwind CSS 
          for scale, speed, and professional-grade development.
        </p>
        <div className="flex gap-4 justify-center">
          <button className="btn-primary text-lg px-8 py-4">Explore Structure</button>
          <button className="glass-card !p-4 px-8 border-indigo-500/30 hover:border-indigo-500">View Backend</button>
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <FeatureCard 
          icon={<ShieldCheck className="text-indigo-500" size={40} />} 
          title="Safe & Secure" 
          desc="Global error handling and standardized response system out of the box." 
        />
        <FeatureCard 
          icon={<Zap className="text-indigo-500" size={40} />} 
          title="Blazing Fast" 
          desc="Optimized with Vite, Tailwind CSS, and a lightweight component architecture." 
        />
        <FeatureCard 
          icon={<Server className="text-indigo-500" size={40} />} 
          title="Pro Backend" 
          desc="Clean controllers, custom middlewares, and MongoDB integration." 
        />
        <FeatureCard 
          icon={<Globe className="text-indigo-500" size={40} />} 
          title="Ready to Scale" 
          desc="Modular folder structure designed for large-scale enterprise apps." 
        />
      </div>

      {health && (
        <div className="mt-16 text-center animate-pulse">
          <p className="text-slate-500 mb-2">Backend Status:</p>
          <code className="bg-white/5 px-4 py-2 rounded-md text-emerald-400 border border-emerald-500/20">
            {health.message} (Connected)
          </code>
        </div>
      )}
    </div>
  );
};

const FeatureCard = ({ icon, title, desc }) => (
  <div className="glass-card group">
    <div className="mb-6 transform transition-transform group-hover:scale-110 duration-300">{icon}</div>
    <h3 className="mb-4 text-2xl font-bold">{title}</h3>
    <p className="text-slate-400 leading-relaxed">{desc}</p>
  </div>
);

export default Home;
