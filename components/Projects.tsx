import React from 'react';
import { PROJECTS } from '../constants';
import { ExternalLink, Github } from 'lucide-react';

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-24 bg-scholar-paper">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-energy-orange font-bold tracking-wider uppercase text-sm">Portfolio</span>
          <h2 className="mt-2 text-3xl md:text-5xl font-bold font-sans text-scholar-ink">Featured Projects</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project, index) => (
            <div 
              key={index}
              className={`group relative bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 flex flex-col ${project.highlight ? 'md:col-span-2 lg:col-span-1 bg-gradient-to-br from-white to-blue-50/50' : ''}`}
            >
              <div className="w-12 h-12 bg-scholar-ink rounded-xl flex items-center justify-center mb-6 group-hover:bg-energy-orange transition-colors duration-300">
                <project.icon className="text-white w-6 h-6" />
              </div>

              <h3 className="text-xl font-bold font-sans text-gray-900 mb-3 group-hover:text-tech-blue transition-colors">
                {project.title}
              </h3>
              
              <p className="text-gray-600 font-serif leading-relaxed mb-6 text-sm flex-grow">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.tags.map((tag) => (
                  <span key={tag} className="px-2 py-1 text-xs font-bold uppercase tracking-wide text-gray-500 bg-gray-100 rounded-md group-hover:bg-white group-hover:shadow-sm transition-all">
                    {tag}
                  </span>
                ))}
              </div>

              {project.repoUrl && (
                <a 
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-bold text-scholar-ink hover:text-energy-orange transition-colors mt-auto pt-4 border-t border-gray-100"
                >
                  <Github size={16} />
                  View Source Code
                  <ExternalLink size={14} />
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;