import React, { useRef, useEffect } from 'react';
import { ArrowRight, Github, Twitter, Linkedin, Facebook, Mail } from 'lucide-react';
import { SectionId } from '../types';
import { PORTFOLIO_DATA, SOCIALS } from '../constants';

const Hero: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const videos = ['/main.mp4', '/main-2.mp4'];
  const currentVideoIndex = useRef(0);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleVideoEnd = () => {
      currentVideoIndex.current = (currentVideoIndex.current + 1) % videos.length;
      video.src = videos[currentVideoIndex.current];
      video.play();
    };

    video.addEventListener('ended', handleVideoEnd);
    return () => video.removeEventListener('ended', handleVideoEnd);
  }, []);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Github': return <Github size={20} />;
      case 'Twitter': return <Twitter size={20} />;
      case 'Linkedin': return <Linkedin size={20} />;
      case 'Facebook': return <Facebook size={20} />;
      case 'Mail': return <Mail size={20} />;
      default: return null;
    }
  };

  return (
    <section id={SectionId.HERO} className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-0 -left-4 w-72 h-72 bg-primary/30 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
      <div className="absolute top-0 -right-4 w-72 h-72 bg-secondary/30 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-purple-500/30 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-8 order-2 md:order-1">
            <div className="inline-flex items-center px-3 py-1 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm text-xs text-primary font-medium tracking-wide uppercase">
                Available for hire
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight leading-[1.1]">
                Designing the <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-400">
                    Future of Web
                </span>
            </h1>
            <p className="text-lg text-gray-400 max-w-lg leading-relaxed">
                {PORTFOLIO_DATA.bio}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={() => document.getElementById(SectionId.PROJECTS)?.scrollIntoView({behavior: 'smooth'})}
                  className="px-8 py-3 bg-white text-black font-semibold rounded-full hover:bg-gray-200 transition-colors flex items-center gap-2 justify-center"
                >
                    View Work <ArrowRight size={18} />
                </button>
                <div className="flex items-center gap-4 justify-center sm:justify-start px-4">
                    {SOCIALS.map((social) => (
                        <a 
                            key={social.platform}
                            href={social.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-gray-400 hover:text-white transition-colors"
                        >
                            {getIcon(social.icon)}
                        </a>
                    ))}
                </div>
            </div>
        </div>

        {/* Video showcase */}
        <div className="relative h-[300px] md:h-[400px] w-full flex items-center justify-center order-1 md:order-2">
            <div className="relative w-full h-full bg-gradient-to-br from-gray-800 to-black rounded-3xl border border-white/10 overflow-hidden shadow-2xl">
                 <video 
                   ref={videoRef}
                   className="w-full h-full object-cover"
                   autoPlay
                   muted
                   playsInline
                   src="/main.mp4"
                 >
                   Your browser does not support the video tag.
                 </video>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;