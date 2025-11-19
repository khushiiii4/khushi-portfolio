'use client';

import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { MapPin, GraduationCap, Download, ArrowRight, Code2, Database, Shield } from 'lucide-react';
import { useEffect, useState } from 'react';
import Button from '@/components/Button';
import SectionWrapper from '@/components/SectionWrapper';

const floatingIcons = [
  { Icon: Code2, delay: 0, x: 100, y: 50 },
  { Icon: Database, delay: 0.2, x: -80, y: 100 },
  { Icon: Shield, delay: 0.4, x: 120, y: -60 },
];

// Particle component
const Particle = ({ index }: { index: number }) => {
  const randomX = Math.random() * 100;
  const randomY = Math.random() * 100;
  const randomDuration = 20 + Math.random() * 20;
  const randomDelay = Math.random() * 5;
  const randomSize = 2 + Math.random() * 3;

  return (
    <motion.div
      className="absolute rounded-full"
      style={{
        left: `${randomX}%`,
        top: `${randomY}%`,
        width: randomSize,
        height: randomSize,
        backgroundColor: index % 3 === 0 ? '#6D28D9' : index % 3 === 1 ? '#8B5CF6' : '#A78BFA',
        opacity: 0.3,
      }}
      animate={{
        y: [0, -100, 0],
        opacity: [0.3, 0.6, 0.3],
      }}
      transition={{
        duration: randomDuration,
        repeat: Infinity,
        delay: randomDelay,
        ease: 'easeInOut',
      }}
    />
  );
};

export default function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const smoothMouseX = useSpring(mouseX, { damping: 50, stiffness: 400 });
  const smoothMouseY = useSpring(mouseY, { damping: 50, stiffness: 400 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      const x = (clientX - innerWidth / 2) / innerWidth;
      const y = (clientY - innerHeight / 2) / innerHeight;
      setMousePosition({ x, y });
      mouseX.set(x * 20);
      mouseY.set(y * 20);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  const parallaxX = useTransform(smoothMouseX, [-20, 20], [-15, 15]);
  const parallaxY = useTransform(smoothMouseY, [-20, 20], [-15, 15]);

  // Staggered text animation
  const textVariants = {
    hidden: { opacity: 0, y: 20, filter: 'blur(10px)' },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: {
        delay: i * 0.1,
        duration: 0.8,
        ease: [0.6, -0.05, 0.01, 0.99],
      },
    }),
  };

  return (
    <SectionWrapper id="home" className="min-h-screen flex items-center justify-center pt-16 relative overflow-hidden">
      {/* Particle Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(50)].map((_, i) => (
          <Particle key={i} index={i} />
        ))}
      </div>

      {/* Animated Gradient Background */}
      <motion.div
        className="absolute inset-0 opacity-30"
        animate={{
          background: [
            'radial-gradient(circle at 20% 50%, rgba(109, 40, 217, 0.15) 0%, transparent 50%)',
            'radial-gradient(circle at 80% 50%, rgba(139, 92, 246, 0.15) 0%, transparent 50%)',
            'radial-gradient(circle at 50% 80%, rgba(109, 40, 217, 0.15) 0%, transparent 50%)',
            'radial-gradient(circle at 20% 50%, rgba(109, 40, 217, 0.15) 0%, transparent 50%)',
          
          ],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
      />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <motion.div className="space-y-6">
              <motion.p
                custom={0}
                variants={textVariants}
                initial="hidden"
                animate="visible"
                className="font-semibold text-lg"
                style={{ color: '#8B5CF6' }}
              >
                Hi, I&apos;m
              </motion.p>
              
              <div className="overflow-hidden">
                <motion.h1 
                  custom={1}
                  variants={textVariants}
                  initial="hidden"
                  animate="visible"
                  className="text-5xl md:text-7xl font-bold mb-4"
                >
                  <motion.span 
                    className="gradient-text inline-block"
                    animate={{
                      backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                    }}
                    transition={{ duration: 5, repeat: Infinity }}
                    style={{
                      backgroundSize: '200% 200%',
                    }}
                  >
                    Khushi Singh
                  </motion.span>
                </motion.h1>
              </div>

              <motion.h2
                custom={2}
                variants={textVariants}
                initial="hidden"
                animate="visible"
                className="text-2xl md:text-3xl text-gray-300 font-semibold"
              >
                Computer Science & Engineering Student
              </motion.h2>
              
              <motion.p
                custom={3}
                variants={textVariants}
                initial="hidden"
                animate="visible"
                className="text-xl text-gray-400"
              >
                Future Software Engineer
              </motion.p>
            </motion.div>

            <motion.p
              custom={4}
              variants={textVariants}
              initial="hidden"
              animate="visible"
              className="text-lg text-gray-400 leading-relaxed"
            >
              Passionate about <span className="font-semibold" style={{ color: '#8B5CF6' }}>problem solving</span>, 
              building innovative <span className="font-semibold" style={{ color: '#A78BFA' }}>systems</span>, and 
              exploring <span className="font-semibold" style={{ color: '#6D28D9' }}>security & infrastructure</span> projects.
            </motion.p>

            {/* Info Cards with 3D hover */}
            <motion.div
              custom={5}
              variants={textVariants}
              initial="hidden"
              animate="visible"
              className="grid sm:grid-cols-2 gap-4"
            >
              <motion.div 
                className="glass rounded-lg p-4 flex items-center gap-3 cursor-pointer relative overflow-hidden"
                whileHover={{ 
                  scale: 1.05,
                  rotateY: 5,
                  rotateX: 5,
                  boxShadow: '0 10px 30px rgba(109, 40, 217, 0.4)',
                }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <motion.div
                  className="absolute inset-0 opacity-0"
                  whileHover={{ opacity: [0, 0.5, 0], scale: [0.5, 2] }}
                  transition={{ duration: 0.6 }}
                  style={{
                    background: 'radial-gradient(circle, rgba(109, 40, 217, 0.4) 0%, transparent 70%)',
                  }}
                />
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.2 }}
                  transition={{ duration: 0.6 }}
                >
                  <MapPin style={{ color: '#8B5CF6' }} size={24} />
                </motion.div>
                <div>
                  <p className="text-sm text-gray-400">Location</p>
                  <p className="font-semibold">Bengaluru, India</p>
                </div>
              </motion.div>
              
              <motion.div 
                className="glass rounded-lg p-4 flex items-center gap-3 cursor-pointer relative overflow-hidden"
                whileHover={{ 
                  scale: 1.05,
                  rotateY: -5,
                  rotateX: 5,
                  boxShadow: '0 10px 30px rgba(139, 92, 246, 0.4)',
                }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <motion.div
                  className="absolute inset-0 opacity-0"
                  whileHover={{ opacity: [0, 0.5, 0], scale: [0.5, 2] }}
                  transition={{ duration: 0.6 }}
                  style={{
                    background: 'radial-gradient(circle, rgba(139, 92, 246, 0.4) 0%, transparent 70%)',
                  }}
                />
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.2 }}
                  transition={{ duration: 0.6 }}
                >
                  <GraduationCap style={{ color: '#6D28D9' }} size={24} />
                </motion.div>
                <div>
                  <p className="text-sm text-gray-400">Education</p>
                  <p className="font-semibold">B.E CSE @ RIT</p>
                </div>
              </motion.div>
            </motion.div>

            {/* CTA Buttons with ripple effect */}
            <motion.div
              custom={6}
              variants={textVariants}
              initial="hidden"
              animate="visible"
              className="flex flex-wrap gap-4"
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  <motion.span
                    className="flex items-center gap-2"
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    View Projects <ArrowRight className="ml-2" size={20} />
                  </motion.span>
                </Button>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  variant="outline"
                  onClick={() => {
                    // TODO: Replace with actual resume link
                    window.open('#', '_blank');
                  }}
                >
                  <motion.span
                    className="flex items-center gap-2"
                    whileHover={{ rotate: [0, -10, 10, -10, 0] }}
                    transition={{ duration: 0.5 }}
                  >
                    <Download className="mr-2" size={20} />
                    Download Resume
                  </motion.span>
                </Button>
              </motion.div>
            </motion.div>
          </div>

          {/* Right Content - Enhanced 3D Floating Animation */}
          <motion.div
            style={{ x: parallaxX, y: parallaxY }}
            className="relative hidden lg:flex items-center justify-center"
          >
            {/* Central Glow with morphing effect */}
            <div className="relative w-80 h-80">
              <motion.div
                animate={{
                  scale: [1, 1.3, 1],
                  rotate: [0, 180, 360],
                  borderRadius: ['30%', '50%', '30%'],
                }}
                transition={{
                  duration: 20,
                  repeat: Infinity,
                  ease: 'linear',
                }}
                className="absolute inset-0 blur-3xl"
                style={{ background: 'linear-gradient(to right, rgba(109, 40, 217, 0.2), rgba(139, 92, 246, 0.2))' }}
              />
              
              {/* Floating Icons with enhanced 3D effect */}
              {floatingIcons.map(({ Icon, delay, x, y }, index) => (
                <motion.div
                  key={index}
                  animate={{
                    y: [y, y - 30, y],
                    x: [x, x + 20, x],
                    rotateY: [0, 360],
                    rotateX: [0, 15, 0],
                    rotateZ: [0, 5, -5, 0],
                  }}
                  transition={{
                    duration: 5 + index,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay,
                  }}
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 cursor-pointer"
                  style={{ x, y }}
                  whileHover={{ 
                    scale: 1.3,
                    rotate: 360,
                    transition: { duration: 0.5 }
                  }}
                >
                  <motion.div 
                    className="glass rounded-xl p-4 glow-border relative overflow-hidden"
                    whileHover={{
                      boxShadow: '0 0 30px rgba(109, 40, 217, 0.6)',
                    }}
                  >
                    <motion.div
                      className="absolute inset-0"
                      animate={{
                        background: [
                          'radial-gradient(circle at 0% 0%, rgba(109, 40, 217, 0.3) 0%, transparent 50%)',
                          'radial-gradient(circle at 100% 100%, rgba(139, 92, 246, 0.3) 0%, transparent 50%)',
                          'radial-gradient(circle at 0% 0%, rgba(109, 40, 217, 0.3) 0%, transparent 50%)',
                        ],
                      }}
                      transition={{ duration: 3, repeat: Infinity }}
                    />
                    <Icon style={{ color: '#8B5CF6' }} size={32} />
                  </motion.div>
                </motion.div>
              ))}

              {/* Rotating rings */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <div className="w-48 h-48 rounded-full border-2 border-dashed" style={{ borderColor: 'rgba(139, 92, 246, 0.3)' }} />
              </motion.div>
              
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <div className="w-32 h-32 rounded-full border-2 border-dashed" style={{ borderColor: 'rgba(109, 40, 217, 0.3)' }} />
              </motion.div>

              <motion.div
                animate={{ rotate: 360, scale: [1, 1.1, 1] }}
                transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <div className="w-20 h-20 rounded-full border-2 border-dashed" style={{ borderColor: 'rgba(167, 139, 250, 0.3)' }} />
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Enhanced Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center gap-2 text-gray-400 cursor-pointer group"
            onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <motion.p 
              className="text-sm transition-colors" 
              style={{ color: '#9CA3AF' }}
              whileHover={{ scale: 1.1, color: '#8B5CF6' }}
            >
              Scroll to explore
            </motion.p>
            <motion.div 
              className="w-6 h-10 border-2 rounded-full flex items-start justify-center p-2 transition-all" 
              style={{ borderColor: '#9CA3AF' }}
              whileHover={{ borderColor: '#8B5CF6', scale: 1.1 }}
            >
              <motion.div
                animate={{ y: [0, 16, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-1.5 h-1.5 rounded-full"
                style={{ backgroundColor: '#8B5CF6', boxShadow: '0 0 10px rgba(139, 92, 246, 0.8)' }}
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
