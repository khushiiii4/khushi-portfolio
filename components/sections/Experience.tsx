'use client';

import { motion } from 'framer-motion';
import { Briefcase, MapPin, Calendar, ExternalLink, FileCheck } from 'lucide-react';
import SectionWrapper from '@/components/SectionWrapper';
import Card from '@/components/Card';
import Button from '@/components/Button';

const experiences = [
  {
    role: 'Project Intern',
    company: 'Deloitte Touche Tohmatsu India LLP',
    location: 'Remote / State Govt. Department',
    duration: 'Aug 2025 – Sep 2025',
    project: 'Multilateral funding project under "Mukhyamantri Gramin Sadak Yojana (MMGSY)"',
    description: 'Assisted in data-driven analysis and reporting to support decision-making for rural infrastructure development.',
    responsibilities: [
      'Conducted comprehensive data analysis for rural road development initiatives',
      'Created detailed reports to support government decision-making processes',
      'Collaborated with cross-functional teams on infrastructure projects',
      'Contributed to data-driven insights for MMGSY project implementation',
    ],
    certificateUrl: 'https://drive.google.com/file/d/1TQr3LaFgRyY34CzvuOZh_epgRjJFniho/view?usp=drive_link',
  },
];

export default function Experience() {
  return (
    <SectionWrapper id="experience" className="bg-gradient-to-b from-black/20 to-transparent">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Work <span className="gradient-text">Experience</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Professional journey and contributions to real-world projects
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-500 via-accent-purple to-accent-pink hidden md:block" />

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="relative"
              >
                {/* Timeline Dot */}
                <div className="absolute left-6 top-8 w-5 h-5 rounded-full bg-gradient-to-r from-primary-500 to-accent-purple border-4 border-black hidden md:block" />

                <div className="md:ml-20">
                  <Card>
                    <div className="relative overflow-hidden">
                      {/* Gradient Background */}
                      <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-primary-500/20 to-accent-purple/20 blur-3xl rounded-full" />

                      <div className="relative">
                        {/* Header */}
                        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-4 gap-4">
                          <div>
                            <div className="flex items-center gap-3 mb-2">
                              <div className="p-2 rounded-lg bg-gradient-to-br from-primary-500 to-accent-purple">
                                <Briefcase className="text-white" size={24} />
                              </div>
                              <div>
                                <h3 className="text-2xl font-bold text-white">{exp.role}</h3>
                                <p className="text-lg text-primary-400 font-semibold">{exp.company}</p>
                              </div>
                            </div>
                            
                            <div className="flex flex-wrap gap-4 text-sm text-gray-400 ml-11">
                              <div className="flex items-center gap-1">
                                <MapPin size={16} />
                                <span>{exp.location}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Calendar size={16} />
                                <span>{exp.duration}</span>
                              </div>
                            </div>
                          </div>

                          <Button
                            variant="outline"
                            onClick={() => window.open(exp.certificateUrl, '_blank')}
                            className="text-sm whitespace-nowrap"
                          >
                            <FileCheck className="mr-2" size={18} />
                            View Certificate
                          </Button>
                        </div>

                        {/* Project Info */}
                        <div className="glass rounded-lg p-4 mb-4">
                          <p className="text-sm text-gray-400 mb-1">Project:</p>
                          <p className="text-white font-semibold">{exp.project}</p>
                        </div>

                        {/* Description */}
                        <p className="text-gray-300 mb-4 leading-relaxed">
                          {exp.description}
                        </p>

                        {/* Responsibilities */}
                        <div>
                          <h4 className="text-sm font-semibold text-gray-400 mb-3 flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-primary-400" />
                            Key Responsibilities
                          </h4>
                          <ul className="space-y-2">
                            {exp.responsibilities.map((resp, idx) => (
                              <motion.li
                                key={idx}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="flex items-start gap-2 text-gray-300 text-sm"
                              >
                                <span className="text-primary-400 mt-1">▹</span>
                                <span>{resp}</span>
                              </motion.li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </Card>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
