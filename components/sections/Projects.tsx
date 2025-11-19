'use client';

import { motion, useMotionValue, useTransform } from 'framer-motion';
import { ExternalLink, Code2, Sparkles, ChevronDown, ChevronUp } from 'lucide-react';
import { useState, useRef, MouseEvent } from 'react';
import SectionWrapper from '@/components/SectionWrapper';

const projects = [
  {
    title: 'BaitShift',
    subtitle: 'HackSky Project - AI-Powered Deception System',
    description: 'Built an AI-powered deception system that flags suspicious messages in real time and baits honeytrappers into private chats. Implemented a React-based browser extension and a live Streamlit dashboard for attacker behavior visualization and long-term analysis.',
    role: 'Full Stack Developer & AI Integration Specialist',
    tech: [
      { name: 'JavaScript', category: 'frontend' },
      { name: 'Chrome Extension APIs', category: 'frontend' },
      { name: 'HTML/CSS', category: 'frontend' },
      { name: 'Python', category: 'backend' },
      { name: 'Hugging Face Transformer.js', category: 'ai' },
      { name: 'scikit-learn', category: 'ai' },
      { name: 'DBSCAN', category: 'ai' },
      { name: 'Streamlit', category: 'dashboard' },
    ],
    features: [
      'Real-time suspicious message detection using NLP',
      'Browser extension with seamless chat integration',
      'Advanced clustering algorithms for pattern recognition',
      'Live dashboard with behavioral analytics',
      'Automated honeytrap conversation system',
    ],
    gradient: 'from-[#6D28D9] to-[#8B5CF6]',
  },
  {
    title: 'PeerChat',
    subtitle: 'Personal Project - Decentralized P2P Communication',
    description: 'Developed a decentralized peer-to-peer chat application in Python using Tkinter, implementing a true mesh network without a central server. Implemented real-time messaging, file transfer, and peer discovery using TCP sockets and threading for non-blocking communication.',
    role: 'Solo Developer - Full Implementation',
    tech: [
      { name: 'Python', category: 'backend' },
      { name: 'Tkinter', category: 'frontend' },
      { name: 'TCP Sockets', category: 'networking' },
      { name: 'Threading', category: 'backend' },
      { name: 'Peer Discovery Protocols', category: 'networking' },
    ],
    features: [
      'True mesh P2P architecture (no central server)',
      'Real-time text messaging between peers',
      'File transfer with progress tracking',
      'Automatic peer discovery on local network',
      'Multi-threaded non-blocking communication',
      'Clean GUI with Tkinter',
    ],
    gradient: 'from-[#8B5CF6] to-[#A78BFA]',
  },
];

const techCategories = {
  frontend: 'bg-blue-500/20 text-blue-400 border-blue-400/30',
  backend: 'bg-green-500/20 text-green-400 border-green-400/30',
  ai: 'bg-purple-500/20 text-purple-400 border-purple-400/30',
  dashboard: 'bg-pink-500/20 text-pink-400 border-pink-400/30',
  networking: 'bg-cyan-500/20 text-cyan-400 border-cyan-400/30',
};

// 3D Tilt Card Component
function TiltCard({ children, gradient, index }: { children: React.ReactNode; gradient: string; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    
    const rotateY = (x - 0.5) * 20;
    const rotateX = -(y - 0.5) * 20;
    
    cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(20px)`;
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
    setIsHovering(false);
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 80, rotateX: -15 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true }}
      transition={{ 
        delay: index * 0.15,
        duration: 0.8,
        ease: [0.6, -0.05, 0.01, 0.99],
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={() => setIsHovering(true)}
      className="relative group"
      style={{
        transformStyle: 'preserve-3d',
        transition: 'transform 0.3s ease-out',
      }}
    >
      {/* Glassmorphism glowing border */}
      <motion.div
        className={`absolute -inset-[2px] bg-gradient-to-r ${gradient} rounded-2xl opacity-0 blur-sm group-hover:opacity-100 transition-opacity duration-500`}
        animate={isHovering ? {
          opacity: [0.5, 1, 0.5],
        } : {}}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      
      {/* Card content */}
      <div className="relative rounded-2xl overflow-hidden backdrop-blur-xl" style={{ backgroundColor: 'rgba(17, 24, 39, 0.8)', border: '1px solid rgba(229, 231, 235, 0.1)' }}>
        {/* Shimmer overlay */}
        <motion.div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)',
          }}
          animate={isHovering ? {
            x: ['-100%', '200%'],
          } : {}}
          transition={{
            duration: 1.5,
            ease: 'easeInOut',
          }}
        />
        
        {children}
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const [expandedProject, setExpandedProject] = useState<number | null>(null);

  return (
    <SectionWrapper id="projects" className="bg-gradient-to-b from-transparent to-black/20 relative overflow-hidden">
      {/* Background decorative elements */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 90, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'linear',
        }}
        className="absolute top-1/4 -right-48 w-96 h-96 rounded-full blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(109, 40, 217, 0.1) 0%, transparent 70%)' }}
      />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.h2 
            className="text-4xl md:text-5xl font-bold mb-4"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            Featured <span className="gradient-text">Projects</span>
          </motion.h2>
          <motion.p 
            className="text-gray-400 text-lg max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Innovative solutions built with cutting-edge technologies
          </motion.p>
        </motion.div>

        <div className="space-y-12">
          {projects.map((project, index) => (
            <TiltCard key={project.title} gradient={project.gradient} index={index}>
              {/* Project Header */}
              <div className="relative p-8">
                <div className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-br ${project.gradient} opacity-20 blur-3xl rounded-full`} />
                
                <div className="relative">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <motion.div 
                          className={`p-2 rounded-lg bg-gradient-to-br ${project.gradient}`}
                          whileHover={{ 
                            rotate: 360,
                            scale: 1.1,
                          }}
                          transition={{ duration: 0.5 }}
                        >
                          <Code2 className="text-white" size={24} />
                        </motion.div>
                        <div>
                          <h3 className="text-2xl md:text-3xl font-bold text-white">
                            {project.title}
                          </h3>
                          <p className="text-sm text-gray-400">{project.subtitle}</p>
                        </div>
                      </div>
                    </div>
                    <motion.div
                      whileHover={{ scale: 1.2, rotate: 180 }}
                      transition={{ duration: 0.5 }}
                      className={`p-3 rounded-lg bg-gradient-to-br ${project.gradient}`}
                    >
                      <Sparkles className="text-white" size={24} />
                    </motion.div>
                  </div>

                  <p className="text-gray-400 mb-3 leading-relaxed">
                    {project.description}
                  </p>
                  
                  <div className="inline-block glass px-4 py-2 rounded-lg mb-6">
                    <p className="text-sm">
                      <span className="text-primary-400 font-semibold">Role:</span>{' '}
                      <span className="text-gray-300">{project.role}</span>
                    </p>
                  </div>

                  {/* Tech Stack with staggered animation */}
                  <div className="mb-6">
                    <p className="text-sm text-gray-400 mb-3 font-semibold">Tech Stack</p>
                    <motion.div 
                      className="flex flex-wrap gap-2"
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true }}
                      variants={{
                        hidden: {},
                        visible: {
                          transition: {
                            staggerChildren: 0.05,
                          },
                        },
                      }}
                    >
                      {project.tech.map((tech, idx) => (
                        <motion.span
                          key={idx}
                          variants={{
                            hidden: { opacity: 0, scale: 0, rotate: -180 },
                            visible: { opacity: 1, scale: 1, rotate: 0 },
                          }}
                          whileHover={{ 
                            scale: 1.15,
                            y: -5,
                            boxShadow: '0 10px 20px rgba(0,0,0,0.3)',
                          }}
                          className={`px-3 py-1 rounded-full text-xs font-medium border ${
                            techCategories[tech.category as keyof typeof techCategories]
                          } cursor-pointer`}
                        >
                          {tech.name}
                        </motion.span>
                      ))}
                    </motion.div>
                  </div>

                  {/* Expandable Features Section */}
                  <div>
                    <motion.button
                      onClick={() => setExpandedProject(expandedProject === index ? null : index)}
                      className="flex items-center gap-2 text-primary-400 hover:text-primary-300 transition-colors font-semibold mb-4"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {expandedProject === index ? (
                        <>
                          <ChevronUp size={20} />
                          Hide Key Features
                        </>
                      ) : (
                        <>
                          <ChevronDown size={20} />
                          View Key Features
                        </>
                      )}
                    </motion.button>

                    <motion.div
                      initial={false}
                      animate={{ 
                        height: expandedProject === index ? 'auto' : 0,
                        opacity: expandedProject === index ? 1 : 0,
                      }}
                      transition={{ duration: 0.4, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <motion.ul 
                        className="space-y-2 mb-4"
                        initial="hidden"
                        animate={expandedProject === index ? "visible" : "hidden"}
                        variants={{
                          hidden: {},
                          visible: {
                            transition: {
                              staggerChildren: 0.1,
                            },
                          },
                        }}
                      >
                        {project.features.map((feature, idx) => (
                          <motion.li
                            key={idx}
                            variants={{
                              hidden: { opacity: 0, x: -20 },
                              visible: { opacity: 1, x: 0 },
                            }}
                            className="flex items-start gap-3 text-gray-300"
                          >
                            <motion.span 
                              className="text-primary-400 mt-1 flex-shrink-0"
                              animate={{
                                scale: [1, 1.3, 1],
                              }}
                              transition={{
                                duration: 2,
                                repeat: Infinity,
                                delay: idx * 0.2,
                              }}
                            >
                              ▹
                            </motion.span>
                            <span>{feature}</span>
                          </motion.li>
                        ))}
                      </motion.ul>
                    </motion.div>
                  </div>
                </div>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
