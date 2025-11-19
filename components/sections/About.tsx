'use client';

import { motion } from 'framer-motion';
import { GraduationCap, Award, Calendar } from 'lucide-react';
import SectionWrapper from '@/components/SectionWrapper';
import Card from '@/components/Card';

const educationData = [
  {
    institution: 'Ramaiah Institute Of Technology',
    location: 'Bengaluru',
    degree: 'B.E – Computer Science and Engineering',
    duration: '2023 – 2027',
    cgpa: '8.28 / 10.0',
    icon: GraduationCap,
  },
  {
    institution: 'Gyan Niketan Girls School',
    location: 'Patna',
    degree: 'CBSE, 10th',
    duration: '2016 – 2020',
    cgpa: '91.6%',
    icon: Award,
  },
];

export default function About() {
  return (
    <SectionWrapper id="about" className="bg-gradient-to-b from-transparent to-black/20">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.h2 
            className="text-4xl md:text-5xl font-bold mb-4"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            About <motion.span 
              className="gradient-text"
              animate={{
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
              }}
              transition={{ duration: 3, repeat: Infinity }}
              style={{ backgroundSize: '200% 200%' }}
            >
              Me
            </motion.span>
          </motion.h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            A curious and hands-on developer who loves building real-world solutions
          </p>
        </motion.div>

        {/* Profile Description */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mb-12"
        >
          <Card className="text-center">
            <p className="text-lg text-gray-300 leading-relaxed">
              I&apos;m a passionate Computer Science student with a deep curiosity for technology 
              and problem-solving. My journey in tech is driven by a love for building 
              innovative solutions, especially in the realms of{' '}
              <span className="text-primary-400 font-semibold">Artificial Intelligence</span>,{' '}
              <span className="text-accent-purple font-semibold">Peer-to-Peer Systems</span>, and{' '}
              <span className="text-accent-pink font-semibold">Infrastructure Development</span>. 
              I thrive on turning complex challenges into elegant, functional applications.
            </p>
          </Card>
        </motion.div>

        {/* Education Timeline */}
        <div className="space-y-6">
          <motion.h3
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-center mb-8 gradient-text"
          >
            Education
          </motion.h3>

          <div className="grid md:grid-cols-2 gap-6">
            {educationData.map((edu, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
              >
                <Card>
                  <div className="flex items-start gap-4">
                    <div className="glass rounded-lg p-3 glow-border">
                      <edu.icon className="text-primary-400" size={28} />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-xl font-bold text-white mb-1">{edu.institution}</h4>
                      <p className="text-gray-400 text-sm mb-2">{edu.location}</p>
                      <p className="text-gray-300 font-semibold mb-1">{edu.degree}</p>
                      <div className="flex items-center gap-4 text-sm text-gray-400">
                        <div className="flex items-center gap-1">
                          <Calendar size={16} />
                          <span>{edu.duration}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Award size={16} className="text-primary-400" />
                          <span className="text-primary-400 font-semibold">{edu.cgpa}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
