'use client';

import { motion } from 'framer-motion';
import { Code2, ExternalLink, Award, TrendingUp } from 'lucide-react';
import SectionWrapper from '@/components/SectionWrapper';
import Card from '@/components/Card';
import Button from '@/components/Button';

const codingProfiles = [
  {
    platform: 'HackerRank',
    username: 'khushiiisingh041',
    url: 'https://www.hackerrank.com/profile/khushiiisingh041',
    description: 'Practicing problem-solving and algorithmic challenges',
    icon: Code2,
    gradient: 'from-green-500 to-emerald-600',
    stats: [
      { label: 'Problems Solved', value: 'View Profile' }, // Placeholder
      { label: 'Badges Earned', value: 'View Profile' }, // Placeholder
    ],
  },
  {
    platform: 'LeetCode',
    username: 'khushieee-4',
    url: 'https://leetcode.com/u/khushieee-4/',
    description: 'Sharpening coding skills with technical interview prep',
    icon: TrendingUp,
    gradient: 'from-orange-500 to-yellow-600',
    stats: [
      { label: 'Questions Solved', value: 'View Profile' }, // Placeholder
      { label: 'Contest Rating', value: 'View Profile' }, // Placeholder
    ],
  },
];

export default function CodingProfiles() {
  return (
    <SectionWrapper id="coding-profiles" className="bg-gradient-to-b from-black/20 to-transparent">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Coding <span className="gradient-text">Profiles</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Continuously honing problem-solving skills on competitive platforms
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {codingProfiles.map((profile, index) => (
            <motion.div
              key={profile.platform}
              initial={{ opacity: 0, y: 50, rotate: -5 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
            >
              <Card className="h-full relative overflow-hidden group">
                {/* Gradient Background */}
                <div className={`absolute -top-20 -right-20 w-64 h-64 bg-gradient-to-br ${profile.gradient} opacity-20 blur-3xl group-hover:opacity-30 transition-opacity duration-300`} />

                <div className="relative">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center gap-4">
                      <motion.div
                        whileHover={{ rotate: 360, scale: 1.1 }}
                        transition={{ duration: 0.6 }}
                        className={`p-4 rounded-xl bg-gradient-to-br ${profile.gradient}`}
                      >
                        <profile.icon className="text-white" size={32} />
                      </motion.div>
                      <div>
                        <h3 className="text-2xl font-bold text-white mb-1">
                          {profile.platform}
                        </h3>
                        <p className="text-gray-400 text-sm">@{profile.username}</p>
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-gray-300 mb-6 leading-relaxed">
                    {profile.description}
                  </p>

                  {/* Stats Grid */}
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    {profile.stats.map((stat, idx) => (
                      <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.2 + idx * 0.1 }}
                        className="glass rounded-lg p-4 text-center"
                      >
                        <p className={`text-2xl font-bold bg-gradient-to-r ${profile.gradient} bg-clip-text text-transparent mb-1`}>
                          {stat.value}
                        </p>
                        <p className="text-xs text-gray-400">{stat.label}</p>
                      </motion.div>
                    ))}
                  </div>

                  {/* Visit Profile Button */}
                  <Button
                    variant="outline"
                    onClick={() => window.open(profile.url, '_blank')}
                    className="w-full group-hover:border-primary-400 group-hover:text-primary-400"
                  >
                    <ExternalLink className="mr-2" size={18} />
                    Visit Profile
                  </Button>

                  {/* Bottom Accent */}
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: '100%' }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.2 + 0.4, duration: 0.6 }}
                    className={`h-1 mt-6 rounded-full bg-gradient-to-r ${profile.gradient}`}
                  />
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-12"
        >
          <Card className="text-center" hover={false}>
            <Award className="text-primary-400 mx-auto mb-4" size={40} />
            <h3 className="text-xl font-bold text-white mb-2">Continuous Learning</h3>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Actively participating in coding challenges to strengthen algorithmic thinking, 
              data structures knowledge, and problem-solving abilities. 
              {/* TODO: Update stats with actual numbers from profiles */}
            </p>
          </Card>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
