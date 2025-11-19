'use client';

import { motion } from 'framer-motion';
import { Code2, Layers, Wrench } from 'lucide-react';
import SectionWrapper from '@/components/SectionWrapper';
import Card from '@/components/Card';

const skillCategories = [
  {
    title: 'Languages',
    icon: Code2,
    color: 'from-[#6D28D9] to-[#8B5CF6]',
    skills: ['C', 'C++', 'Java', 'JavaScript'],
  },
  {
    title: 'Frontend',
    icon: Layers,
    color: 'from-[#8B5CF6] to-[#A78BFA]',
    skills: ['HTML', 'CSS', 'React'],
  },
  {
    title: 'Tools',
    icon: Wrench,
    color: 'from-[#7C3AED] to-[#6D28D9]',
    skills: ['Git & GitHub', 'Excel', 'Power BI', 'VS Code'],
  },
];

export default function Skills() {
  return (
    <SectionWrapper id="skills" className="bg-gradient-to-b from-black/20 to-transparent">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span>My </span>
            <motion.span 
              className="gradient-text inline-block"
              animate={{
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
              }}
              transition={{ duration: 3, repeat: Infinity }}
              style={{ backgroundSize: '200% 200%' }}
            >
              Skills
            </motion.span>
          </motion.h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            A comprehensive toolkit for building innovative solutions
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: categoryIndex * 0.2 }}
            >
              <Card className="h-full relative overflow-hidden group">
                <motion.div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  animate={{
                    background: [
                      'radial-gradient(circle at 0% 0%, rgba(109, 40, 217, 0.1) 0%, transparent 50%)',
                      'radial-gradient(circle at 100% 100%, rgba(139, 92, 246, 0.1) 0%, transparent 50%)',
                      'radial-gradient(circle at 0% 0%, rgba(109, 40, 217, 0.1) 0%, transparent 50%)',
                    ],
                  }}
                  transition={{ duration: 4, repeat: Infinity }}
                />
                <div className="relative z-10">
                  <div className="mb-8">
                    <motion.div 
                      className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${category.color} mb-4`}
                      whileHover={{ 
                        rotate: [0, -10, 10, -10, 0],
                        scale: 1.1,
                      }}
                      transition={{ duration: 0.5 }}
                    >
                      <motion.div
                        animate={{ 
                          scale: [1, 1.2, 1],
                          rotate: [0, 180, 360],
                        }}
                        transition={{ duration: 3, repeat: Infinity }}
                      >
                        <category.icon className="text-white" size={32} />
                      </motion.div>
                    </motion.div>
                    <h3 className="text-2xl font-bold text-white">{category.title}</h3>
                  </div>

                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skill}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ 
                        delay: categoryIndex * 0.15 + skillIndex * 0.08,
                        type: 'spring',
                        stiffness: 200,
                      }}
                      whileHover={{ 
                        scale: 1.15,
                        y: -5,
                        rotate: [0, -3, 3, 0],
                        transition: { duration: 0.3 }
                      }}
                      className="relative group"
                    >
                      <motion.div
                        animate={{ 
                          y: [0, -6, 0],
                        }}
                        transition={{
                          duration: 3 + skillIndex * 0.5,
                          repeat: Infinity,
                          ease: 'easeInOut',
                          delay: skillIndex * 0.2,
                        }}
                        className={`px-4 py-2.5 rounded-full bg-gradient-to-r ${category.color} text-white font-semibold text-sm shadow-lg relative overflow-hidden`}
                      >
                        {/* Glowing effect on hover */}
                        <motion.div
                          className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300"
                          whileHover={{ scale: 1.5 }}
                        />
                        
                        {/* Shimmer effect */}
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-30"
                          animate={{ x: ['-100%', '200%'] }}
                          transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 2 }}
                        />
                        
                        <span className="relative z-10">{skill}</span>
                      </motion.div>
                    </motion.div>
                  ))}
                </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
