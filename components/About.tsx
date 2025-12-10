import React from 'react';
import { SectionId } from '../types';
import { PORTFOLIO_DATA } from '../constants';

const About: React.FC = () => {
    return (
        <section id={SectionId.ABOUT} className="py-24 bg-black relative overflow-hidden">
             {/* Decorative line */}
             <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-white/10 to-transparent hidden md:block"></div>
             
             <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="grid md:grid-cols-2 gap-12 md:gap-24">
                    <div className="md:text-right flex flex-col justify-center">
                        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                            Beyond the <br />
                            <span className="text-gray-500">Code Editor</span>
                        </h2>
                    </div>
                    <div className="flex flex-col justify-center">
                         <p className="text-lg text-gray-300 leading-relaxed mb-6">
                            {PORTFOLIO_DATA.aboutDetailed}
                         </p>
                         <p className="text-gray-400 leading-relaxed">
                            When I'm not deploying code, I'm likely exploring new coffee shops, experimenting with digital art, or contributing to the open-source community. I believe that the best digital products are born from a deep understanding of human behavior and a relentless pursuit of simplicity.
                         </p>
                    </div>
                </div>
             </div>
        </section>
    )
}

export default About;