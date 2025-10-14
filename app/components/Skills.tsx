'use client'

import { motion } from 'framer-motion'
import { memo, useMemo } from 'react'
import { 
  FiCode, 
  FiDatabase, 
  FiLayers,
  FiTool
} from 'react-icons/fi'
import { 
  SiReact, 
  SiNextdotjs, 
  SiJavascript, 
  SiTypescript, 
  SiNodedotjs, 
  SiMongodb, 
  SiTailwindcss, 
  SiFigma, 
  SiAdobe,
  SiGit,
  SiHtml5,
  SiCss3,
  SiPhp,
  SiMysql,
  SiMicrosoftsqlserver,
  SiPostgresql,
  SiLaravel,
  SiDotnet,
  SiPostman
} from 'react-icons/si'

const Skills = memo(() => {
  const skillCategories = useMemo(() => [
    {
      title: 'Frontend Development',
      icon: FiCode,
      skills: [
        { name: 'HTML', icon: SiHtml5 },
        { name: 'CSS', icon: SiCss3 },
        { name: 'JavaScript', icon: SiJavascript },
        { name: 'React', icon: SiReact },
        { name: 'Next.js', icon: SiNextdotjs },
        { name: 'Tailwind CSS', icon: SiTailwindcss },
        { name: 'TypeScript', icon: SiTypescript },        
      ]
    },
    {
      title: 'Backend Development',
      icon: FiDatabase,
      skills: [
        { name: 'Node.js', icon: SiNodedotjs },
        { name: '.NET Core', icon: SiDotnet },
        { name: 'Laravel', icon: SiLaravel },
        { name: 'PHP', icon: SiPhp },
      ]
    },
    {
      title: 'Databases',
      icon: FiDatabase,
      skills: [
        { name: 'MongoDB', icon: SiMongodb },
        { name: 'MySQL', icon: SiMysql },
        { name: 'MSSQL', icon: SiMicrosoftsqlserver },
        { name: 'PostgreSQL', icon: SiPostgresql },
      ]
    },
    {
      title: 'UI/UX & Tools',
      icon: FiLayers,
      skills: [
        { name: 'Figma', icon: SiFigma },
        { name: 'Adobe Creative Suite', icon: SiAdobe },
        { name: 'Git', icon: SiGit },
        { name: 'Postman', icon: SiPostman },
      ]
    }
  ], [])

  return (
    <section id="skills" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Skills & Expertise</span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Technologies and tools I use to bring ideas to life
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: categoryIndex * 0.1 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <div className="flex items-center mb-6">
                <div className="p-3 bg-primary-100 dark:bg-primary-900 rounded-lg mr-3">
                  <category.icon className="text-primary-500" size={24} />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  {category.title}
                </h3>
              </div>

              <div className="grid grid-cols-1 gap-3">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: (categoryIndex * 0.1) + (skillIndex * 0.05) }}
                    viewport={{ once: true }}
                    className="group flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors duration-300"
                  >
                    <skill.icon 
                      className="text-primary-500 group-hover:scale-110 transition-transform duration-300" 
                      size={20} 
                    />
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      {skill.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
})

export default Skills