import React from 'react';
import { BIO, TECH_STACK } from '../constants';
import { Brain, Code2, Hammer, Rocket } from 'lucide-react';

const About: React.FC = () => {
  const getIcon = (category: string) => {
    if (category.includes("Robotics")) return <Rocket className="w-6 h-6 text-blue-500" />;
    if (category.includes("Embedded")) return <CpuIcon className="w-6 h-6 text-orange-500" />;
    if (category.includes("AI")) return <Brain className="w-6 h-6 text-purple-500" />;
    return <Code2 className="w-6 h-6 text-green-500" />;
  };

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          
          <div>
            <h2 className="text-3xl md:text-4xl font-bold font-sans text-scholar-ink mb-6">
              Research & <span className="underline decoration-energy-orange decoration-4 underline-offset-2">Development</span>
            </h2>
            <div className="prose prose-lg font-serif text-gray-600">
              <p className="mb-4">
                I am a student researcher at the <span className="font-bold text-tech-blue">{BIO.faculty}</span>.
                My work revolves around the fascinating intersection where software meets hardware.
              </p>
              <p className="mb-6">
                Whether it's simulating complex environments in <span className="italic font-semibold">Isaac Sim</span> or 
                deploying optimized AI models on <span className="italic font-semibold">GAP8 drones</span>, 
                I aim to build systems that are not just smart, but efficient and reliable in the real world.
              </p>
            </div>
            
            <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="p-4 bg-blue-50 rounded-xl border border-blue-100">
                    <h3 className="font-bold text-tech-blue text-lg mb-1">4th Year</h3>
                    <p className="text-sm text-gray-600">Student at DUT</p>
                </div>
                 <div className="p-4 bg-orange-50 rounded-xl border border-orange-100">
                    <h3 className="font-bold text-energy-orange text-lg mb-1">Robotics</h3>
                    <p className="text-sm text-gray-600">Core Focus Area</p>
                </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {TECH_STACK.map((stack, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-scholar-paper border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300 group">
                <div className="mb-4 bg-white p-3 rounded-lg w-fit shadow-sm group-hover:scale-110 transition-transform">
                    {getIcon(stack.category)}
                </div>
                <h3 className="font-bold font-sans text-lg text-scholar-ink mb-3">{stack.category}</h3>
                <div className="flex flex-wrap gap-2">
                  {stack.skills.map((skill) => (
                    <span key={skill} className="px-3 py-1 text-xs font-medium rounded-full bg-gray-200/50 text-gray-700">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

const CpuIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2"/><path d="M15 20v2"/><path d="M2 15h2"/><path d="M2 9h2"/><path d="M20 15h2"/><path d="M20 9h2"/><path d="M9 2v2"/><path d="M9 20v2"/></svg>
);

export default About;