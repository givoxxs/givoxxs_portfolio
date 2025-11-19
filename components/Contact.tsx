import React from 'react';
import { SOCIALS } from '../constants';

const Contact: React.FC = () => {
  return (
    <footer id="contact" className="bg-scholar-ink text-white py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <h2 className="text-4xl md:text-5xl font-bold font-sans mb-8">Let's Build Something <span className="text-energy-orange">Amazing</span></h2>
        <p className="text-gray-300 font-serif text-lg mb-12 max-w-2xl mx-auto">
          Whether it's a question about ROS2, a book recommendation, or a potential collaboration on embedded AI, my inbox is always open.
        </p>

        <div className="flex flex-wrap justify-center gap-6">
          {SOCIALS.map((social) => (
            <a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 px-6 py-4 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:bg-white/10 hover:border-energy-orange transition-all duration-300"
            >
              <social.icon className="w-6 h-6 text-gray-300 group-hover:text-energy-orange transition-colors" />
              <span className="font-sans font-medium">{social.name}</span>
            </a>
          ))}
        </div>

        <div className="mt-20 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
          <p>© {new Date().getFullYear()} Phan Van Toan (Giáo). All rights reserved.</p>
          <p className="mt-2 md:mt-0 flex items-center gap-1">
            Made with <span className="text-red-500">❤</span> and <span className="text-blue-400">React</span>
          </p>
        </div>
      </div>
      
      {/* Decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-20">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-tech-blue rounded-full blur-3xl"></div>
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-energy-orange rounded-full blur-3xl"></div>
      </div>
    </footer>
  );
};

export default Contact;