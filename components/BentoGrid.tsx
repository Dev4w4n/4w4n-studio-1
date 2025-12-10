import React from 'react';
import { ExternalLink, Code, Layers, Zap, Terminal, Globe } from 'lucide-react';
import { SectionId } from '../types';
import { PROJECTS, SKILLS } from '../constants';

const BentoGrid: React.FC = () => {
  return (
    <section id={SectionId.PROJECTS} className="py-24 bg-surface/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Selected Work</h2>
            <p className="text-gray-400 max-w-xl">
                A collection of projects that define my journey in software engineering and digital design.
            </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[300px]">
            {/* Featured Project - Large */}
            <div className="md:col-span-2 lg:col-span-2 row-span-2 relative group overflow-hidden rounded-3xl border border-white/10 bg-surface">
                <img 
                    src={PROJECTS[0].image} 
                    alt={PROJECTS[0].title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-60 group-hover:opacity-40"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent p-8 flex flex-col justify-end">
                    <div className="flex items-center gap-2 mb-2">
                        {PROJECTS[0].tags.map(tag => (
                            <span key={tag} className="text-xs font-mono bg-white/10 backdrop-blur-sm px-2 py-1 rounded-md text-gray-300">
                                {tag}
                            </span>
                        ))}
                    </div>
                    <h3 className="text-3xl font-bold text-white mb-2">{PROJECTS[0].title}</h3>
                    <p className="text-gray-300 mb-4 line-clamp-2">{PROJECTS[0].description}</p>
                    {PROJECTS[0].showLink && (
                        <a href={PROJECTS[0].link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-white font-medium hover:text-primary transition-colors">
                            View Project <ExternalLink size={16} />
                        </a>
                    )}
                </div>
            </div>

            {/* Stat / Skill Card */}
            <div className="md:col-span-1 bg-gradient-to-br from-indigo-900/40 to-black border border-white/10 rounded-3xl p-6 flex flex-col justify-between">
                <div className="p-3 bg-indigo-500/20 w-fit rounded-xl text-indigo-400">
                    <Zap size={24} />
                </div>
                <div>
                    <h4 className="text-4xl font-bold text-white mb-1">30+</h4>
                    <p className="text-sm text-gray-400">Years of Digital Experience</p>
                </div>
            </div>

            {/* Smaller Project Card */}
             <div className="md:col-span-1 relative group overflow-hidden rounded-3xl border border-white/10 bg-surface">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/90 z-10"></div>
                <img 
                    src={PROJECTS[1].image}
                     alt={PROJECTS[1].title}
                    className="absolute inset-0 w-full h-full object-cover opacity-60 transition-transform duration-500 group-hover:scale-110"
                />
                 <div className="absolute bottom-0 left-0 p-6 z-20">
                    <h3 className="text-xl font-bold text-white mb-1">{PROJECTS[1].title}</h3>
                    <p className="text-xs text-gray-400 mb-2">{PROJECTS[1].tags.join(' • ')}</p>
                    {PROJECTS[1].showLink && (
                        <a href={PROJECTS[1].link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs text-white font-medium hover:text-primary transition-colors">
                            View <ExternalLink size={12} />
                        </a>
                    )}
                </div>
            </div>

            {/* Skills Grid - Spans 2 cols */}
            <div className="md:col-span-2 bg-zinc-900/50 backdrop-blur-sm border border-white/10 rounded-3xl p-8">
                 <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                    <Terminal size={20} className="text-secondary"/> Tech Stack
                 </h3>
                 <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {SKILLS.map((skill) => (
                        <div key={skill.name} className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                            <div className="text-gray-400">
                                {skill.icon === 'Code' && <Code size={18} />}
                                {skill.icon === 'FileCode' && <Layers size={18} />}
                                {skill.icon === 'Server' && <Zap size={18} />}
                                {skill.icon === 'Cloud' && <Globe size={18} />}
                                {skill.icon === 'Bot' && <Zap size={18} />}
                                {skill.icon === 'Layout' && <Layers size={18} />}
                            </div>
                            <div>
                                <p className="text-sm font-medium text-white">{skill.name}</p>
                                <p className="text-[10px] text-gray-500 uppercase">{skill.level}</p>
                            </div>
                        </div>
                    ))}
                 </div>
            </div>

             {/* Another Project Card */}
             <div className="md:col-span-1 lg:col-span-2 relative group overflow-hidden rounded-3xl border border-white/10 bg-surface">
                 <div className="absolute inset-0 bg-gradient-to-l from-black/80 to-transparent z-10"></div>
                 <img 
                    src={PROJECTS[2].image}
                     alt={PROJECTS[2].title}
                    className="absolute inset-0 w-full h-full object-cover opacity-50 transition-transform duration-500 group-hover:scale-105"
                />
                 <div className="absolute inset-0 p-8 z-20 flex flex-col justify-center items-end text-right">
                    <h3 className="text-2xl font-bold text-white mb-2">{PROJECTS[2].title}</h3>
                    <p className="text-gray-300 max-w-xs mb-4">{PROJECTS[2].description}</p>
                    {PROJECTS[2].showLink && (
                        <a href={PROJECTS[2].link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-white font-medium hover:text-primary transition-colors mb-4 justify-end w-full">
                            View Project <ExternalLink size={16} />
                        </a>
                    )}
                     <div className="flex gap-2 justify-end">
                        {PROJECTS[2].tags.map(tag => (
                            <span key={tag} className="text-xs font-mono bg-black/50 border border-white/10 px-2 py-1 rounded text-gray-400">
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            {/* Project 4 */}
             <div className="md:col-span-1 lg:col-span-2 relative group overflow-hidden rounded-3xl border border-white/10 bg-surface">
                 <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-transparent z-10"></div>
                 <img 
                    src={PROJECTS[3].image}
                     alt={PROJECTS[3].title}
                    className="absolute inset-0 w-full h-full object-cover opacity-50 transition-transform duration-500 group-hover:scale-105"
                />
                 <div className="absolute inset-0 p-8 z-20 flex flex-col justify-center items-start text-left">
                    <h3 className="text-2xl font-bold text-white mb-2">{PROJECTS[3].title}</h3>
                    <p className="text-gray-300 max-w-xs mb-4">{PROJECTS[3].description}</p>
                    {PROJECTS[3].showLink && (
                        <a href={PROJECTS[3].link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-white font-medium hover:text-primary transition-colors mb-4">
                            View Project <ExternalLink size={16} />
                        </a>
                    )}
                     <div className="flex gap-2 justify-start">
                        {PROJECTS[3].tags.map(tag => (
                            <span key={tag} className="text-xs font-mono bg-black/50 border border-white/10 px-2 py-1 rounded text-gray-400">
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            {/* Remaining Projects */}
            {PROJECTS.slice(4).map((project, index) => (
                <div key={project.id} className="md:col-span-1 lg:col-span-2 relative group overflow-hidden rounded-3xl border border-white/10 bg-surface">
                    <div className={`absolute inset-0 bg-gradient-to-${index % 2 === 0 ? 'l' : 'r'} from-black/80 to-transparent z-10`}></div>
                    <img 
                        src={project.image}
                        alt={project.title}
                        className="absolute inset-0 w-full h-full object-cover opacity-50 transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className={`absolute inset-0 p-8 z-20 flex flex-col justify-center items-${index % 2 === 0 ? 'end' : 'start'} text-${index % 2 === 0 ? 'right' : 'left'}`}>
                        <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
                        <p className="text-gray-300 max-w-xs mb-4">{project.description}</p>
                        {project.showLink && (
                            <a href={project.link} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-2 text-white font-medium hover:text-primary transition-colors mb-4 justify-${index % 2 === 0 ? 'end' : 'start'} w-full`}>
                                View Project <ExternalLink size={16} />
                            </a>
                        )}
                        <div className={`flex gap-2 justify-${index % 2 === 0 ? 'end' : 'start'}`}>
                            {project.tags.map(tag => (
                                <span key={tag} className="text-xs font-mono bg-black/50 border border-white/10 px-2 py-1 rounded text-gray-400">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default BentoGrid;