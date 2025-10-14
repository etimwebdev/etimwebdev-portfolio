'use client'

import { motion } from 'framer-motion'
import { memo, useMemo } from 'react'
import { FiBriefcase, FiCalendar, FiMapPin, FiArrowRight } from 'react-icons/fi'

const Experience = memo(() => {
  const experiences = useMemo(() => [
    {
      title: 'Technical Consultant',
      company: 'Astute Solutions Company',
      location: 'Lagos, Nigeria',
      period: '2013 - Present',
      description: [
        'Collaborate with clients to understand their technical requirements, business challenges, and goals, providing tailored solutions',
        'Design, develop, and implement technology solutions that meet client specifications, including software, hardware, and infrastructure',
        'Offer ongoing technical support, troubleshooting, and problem resolution for clients\' systems and technologies',
        'Ensure seamless integration of new technologies with existing systems and infrastructure, minimizing disruption and maximizing efficiency',
        'Deliver training, conduct assessments, and recommend improvements to enhance operational efficiency, helping clients achieve their technology-driven business goals'
      ],
    },
    {
      title: 'Web Developer',
      company: 'Sinotech Consulting',
      location: 'Lagos, Nigeria',
      period: '2009 - 2013',
      description: [
        'Design, build, and maintain responsive and user-friendly websites and web applications, ensuring they meet client requirements and business goals',
        'Work with front-end technologies and back-end frameworks to create dynamic and interactive web applications',
        'Optimize website performance for faster load times and improved user experience by implementing best practices like caching, image optimization, and code minification',
        'Work closely with UI/UX designers and project managers, to ensure the design and functionality align with project goals',
        'Integrate third-party APIs and payment gateways to enhance functionality and provide seamless user experiences',
        'Conduct regular testing (unit testing, integration testing) and debugging to ensure websites are bug-free and meet quality standards'
      ],
    }
  ], [])

  return (
    <section id="experience" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Experience</span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            My professional journey and career milestones
          </p>
        </motion.div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
              className="group relative overflow-hidden"
            >
              <div className="bg-gradient-to-r from-white to-gray-50 dark:from-gray-800 dark:to-gray-700 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 dark:border-gray-600">
                {/* Header Row */}
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
                  <div className="flex items-center space-x-4 mb-4 lg:mb-0">
                    <div className="p-3 bg-gradient-to-r from-primary-500 to-blue-600 rounded-xl shadow-lg group-hover:scale-110 transition-transform duration-300">
                      <FiBriefcase className="text-white" size={24} />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-white group-hover:text-primary-500 transition-colors duration-300">
                        {exp.title}
                      </h3>
                      <p className="text-lg font-semibold text-primary-600 dark:text-primary-400">
                        {exp.company}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-6">
                    <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-400">
                      <FiCalendar size={18} className="text-primary-500" />
                      <span className="font-medium">{exp.period}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-400">
                      <FiMapPin size={18} className="text-primary-500" />
                      <span className="font-medium">{exp.location}</span>
                    </div>
                  </div>
                </div>

                {/* Description Row */}
                <div className="grid gap-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    {exp.description.map((item, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: i * 0.1 }}
                        viewport={{ once: true }}
                        className="flex items-start space-x-3 p-4 bg-white dark:bg-gray-800 rounded-lg border border-gray-100 dark:border-gray-600 hover:border-primary-300 dark:hover:border-primary-500 transition-all duration-300"
                      >
                        <FiArrowRight className="text-primary-500 mt-1 flex-shrink-0" size={16} />
                        <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed">
                          {item}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Decorative Elements */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary-100 to-blue-100 dark:from-primary-900 dark:to-blue-900 rounded-full opacity-10 transform translate-x-16 -translate-y-16"></div>
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-accent-red/10 to-primary-500/10 rounded-full transform -translate-x-12 translate-y-12"></div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
})

export default Experience