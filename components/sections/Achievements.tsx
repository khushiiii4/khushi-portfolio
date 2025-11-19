'use client';

import { motion } from 'framer-motion';
import { Trophy, Users, Star, Award as AwardIcon } from 'lucide-react';
import SectionWrapper from '@/components/SectionWrapper';
import Card from '@/components/Card';

const achievements = [
  {
    title: 'Best Female Team',
    event: 'HackVenture 2024-25',
    organizer: 'ACM - College Level',
    description: 'Won Best Female Team award in HackVenture hackathon organized by ACM at college level, competing alongside 2 other team members.',
    icon: Trophy,
    gradient: 'from-yellow-500 to-orange-500',
    year: '2024-25',
  },
  {
    title: 'Top 15 Teams',
    event: 'HackSky',
    organizer: 'Manipal & Kaspersky',
    description: 'Selected among the Top 15 teams in HackSky, a prestigious hackathon hosted by Manipal University and Kaspersky.',
    icon: Star,
    gradient: 'from-[#6D28D9] to-[#8B5CF6]',
    year: '2025',
  },
  {
    title: 'Flipkart Runway Season 5',
    event: 'Participant',
    organizer: 'Flipkart',
    description: 'Participated in Flipkart Runway Season 5, gaining valuable experience in competitive tech challenges.',
    icon: AwardIcon,
    gradient: 'from-accent-purple to-accent-pink',
    year: '2025',
  },
];

export default function Achievements() {
  return (
    <SectionWrapper id="achievements" className="bg-gradient-to-b from-transparent to-black/20">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Achievements & <span className="gradient-text">Recognition</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Notable accomplishments and competitive successes
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement.title}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
            >
              <Card className="h-full relative group">
                {/* Gradient Background Effect */}
                <div className={`absolute inset-0 bg-gradient-to-br ${achievement.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300 rounded-xl`} />

                <div className="relative">
                  {/* Icon and Year */}
                  <div className="flex items-start justify-between mb-4">
                    <motion.div
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                      className={`p-3 rounded-lg bg-gradient-to-br ${achievement.gradient}`}
                    >
                      <achievement.icon className="text-white" size={28} />
                    </motion.div>
                    <span className="text-xs font-semibold text-gray-500 px-2 py-1 glass rounded-full">
                      {achievement.year}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-primary-400 transition-colors">
                    {achievement.title}
                  </h3>

                  {/* Event and Organizer */}
                  <div className="glass rounded-lg p-3 mb-3 space-y-1">
                    <p className="text-sm">
                      <span className="text-gray-400">Event: </span>
                      <span className="text-primary-400 font-semibold">{achievement.event}</span>
                    </p>
                    <p className="text-sm">
                      <span className="text-gray-400">By: </span>
                      <span className="text-white font-medium">{achievement.organizer}</span>
                    </p>
                  </div>

                  {/* Description */}
                  <p className="text-gray-300 text-sm leading-relaxed">
                    {achievement.description}
                  </p>

                  {/* Bottom Accent Line */}
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: '100%' }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.15 + 0.3, duration: 0.6 }}
                    className={`h-1 mt-4 rounded-full bg-gradient-to-r ${achievement.gradient}`}
                  />
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {[
            { label: 'Hackathons', value: '3+', icon: Trophy },
            { label: 'Team Wins', value: '1', icon: Users },
            { label: 'Top Rankings', value: '2', icon: Star },
            { label: 'Participations', value: '3+', icon: AwardIcon },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 + index * 0.1 }}
            >
              <Card className="text-center" hover={false}>
                <stat.icon className="text-primary-400 mx-auto mb-2" size={32} />
                <p className="text-3xl font-bold gradient-text mb-1">{stat.value}</p>
                <p className="text-gray-400 text-sm">{stat.label}</p>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
