import React from 'react';
import { ArrowRight, Terminal, Cpu, Zap } from 'lucide-react';
import { BIO } from '../constants';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-10 right-10 w-64 h-64 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-float"></div>
        <div className="absolute top-20 left-10 w-72 h-72 bg-yellow-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute -bottom-32 left-1/2 w-96 h-96 bg-orange-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-float" style={{ animationDelay: '4s' }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-gray-200 shadow-sm mb-8 animate-float">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-energy-orange opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-energy-orange"></span>
          </span>
          <span className="text-sm font-medium text-gray-600 font-sans">Hello! call me <span className="text-energy-orange font-bold">{BIO.alias}</span></span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold font-sans text-scholar-ink mb-6 tracking-tight">
          Engineering the <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-energy-orange to-tech-blue">
            Intelligent Future
          </span>
        </h1>

        <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-600 font-serif italic">
          "{BIO.tagline}"
        </p>
        
        <p className="mt-6 max-w-2xl mx-auto text-lg text-gray-500 font-sans leading-relaxed">
           4th-year IT Student at <span className="font-semibold text-gray-700">{BIO.university}</span>. 
           Merging the gap between low-level code and high-level intelligence.
        </p>

        <div className="mt-10 flex justify-center gap-4">
          <a href="#projects" className="px-8 py-3 rounded-full bg-scholar-ink text-white font-medium hover:bg-gray-800 transition-all transform hover:-translate-y-1 flex items-center gap-2 shadow-lg">
            View My Work <ArrowRight size={18} />
          </a>
          <a href="#contact" className="px-8 py-3 rounded-full bg-white text-scholar-ink border border-gray-200 font-medium hover:border-energy-orange hover:text-energy-orange transition-all shadow-sm">
            Let's Talk
          </a>
        </div>

        {/* Tech floating icons */}
        <div className="mt-20 flex justify-center gap-8 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
          <div className="flex flex-col items-center gap-2 animate-bounce" style={{ animationDuration: '3s' }}>
            <Terminal size={32} className="text-tech-blue" />
            <span className="text-xs font-bold">DevOps</span>
          </div>
          <div className="flex flex-col items-center gap-2 animate-bounce" style={{ animationDuration: '3.5s' }}>
            <Cpu size={32} className="text-gray-700" />
            <span className="text-xs font-bold">Embedded</span>
          </div>
          <div className="flex flex-col items-center gap-2 animate-bounce" style={{ animationDuration: '4s' }}>
            <Zap size={32} className="text-yellow-500" />
            <span className="text-xs font-bold">Robotics</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;