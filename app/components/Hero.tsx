'use client'

import { motion } from 'framer-motion'
import { FiArrowDown, FiGithub, FiLinkedin, FiMail, FiInstagram, FiTwitter } from 'react-icons/fi'
import { useState, useEffect, memo, useMemo, useCallback } from 'react'

const Hero = memo(() => {
  const [displayedText, setDisplayedText] = useState('')
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0)
  const [isTyping, setIsTyping] = useState(true)
  const [charIndex, setCharIndex] = useState(0)
  
  const roles = useMemo(() => [
    'Web Developer',
    'Software Developer', 
    'UI/UX Designer',
    'Technical Consultant'
  ], [])
  
  useEffect(() => {
    const currentRole = roles[currentRoleIndex]
    
    if (isTyping) {
      // Typing phase
      if (charIndex < currentRole.length) {
        const timeout = setTimeout(() => {
          setDisplayedText(currentRole.substring(0, charIndex + 1))
          setCharIndex(charIndex + 1)
        }, 100) // Typing speed
        
        return () => clearTimeout(timeout)
      } else {
        // Pause before erasing
        const timeout = setTimeout(() => {
          setIsTyping(false)
        }, 2000) // Pause duration
        
        return () => clearTimeout(timeout)
      }
    } else {
      // Erasing phase
      if (charIndex > 0) {
        const timeout = setTimeout(() => {
          setDisplayedText(currentRole.substring(0, charIndex - 1))
          setCharIndex(charIndex - 1)
        }, 50) // Erasing speed (faster than typing)
        
        return () => clearTimeout(timeout)
      } else {
        // Move to next role
        const timeout = setTimeout(() => {
          setCurrentRoleIndex((currentRoleIndex + 1) % roles.length)
          setIsTyping(true)
        }, 500) // Pause before next role
        
        return () => clearTimeout(timeout)
      }
    }
  }, [charIndex, currentRoleIndex, isTyping, roles])

  const scrollToSection = useCallback((sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }, [])

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      {/* Background Animation */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-primary-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse delay-1000"></div>
        <div className="absolute top-40 left-40 w-80 h-80 bg-primary-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse delay-500"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold mb-6"
          >
            <span className="text-gray-900 dark:text-white">Hi, I'm </span>
            <span className="text-primary-500">Etim</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-xl md:text-3xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto min-h-[3rem] flex items-center justify-center"
          >
            <span className="mr-2">{displayedText}</span>
            <span className="animate-pulse text-primary-500">|</span>
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="text-lg text-gray-500 dark:text-gray-400 mb-12 max-w-2xl mx-auto"
          >
            With many years of experience as a Web Developer, Software Developer, and Technical Consultant, 
            I bring a dynamic blend of technical expertise and strategic insight to every project. I design 
            and build responsive, user-focused web applications using modern technologies and best practices.

            As a Software Developer, I create efficient, scalable solutions that solve complex problems across platforms. 
            In my role as a Technical Consultant, I analyze business needs, recommend optimal technologies, and guide 
            clients through implementation and digital transformation.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
          >
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 10px 25px rgba(59, 130, 246, 0.3)' }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollToSection('portfolio')}
              className="px-8 py-4 bg-primary-500 text-white rounded-lg font-semibold text-lg shadow-lg hover:bg-primary-600 transition-all duration-300"
            >
              View My Work
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollToSection('contact')}
              className="px-8 py-4 border-2 border-primary-500 text-primary-500 rounded-lg font-semibold text-lg hover:bg-primary-500 hover:text-white transition-all duration-300"
            >
              Hire Me
            </motion.button>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="flex justify-center space-x-6 mb-16"
          >
            {[
              { icon: FiGithub, href: 'https://www.github.com/etimwebdev', label: 'GitHub', target: '_blank' },
              { icon: FiLinkedin, href: 'https://www.linkedin.com/in/etimwebdev', label: 'LinkedIn', target: '_blank' },
              { icon: FiInstagram, href: 'https://www.instagram.com/etimwebdev', label: 'Instagram', target: '_blank' },
              { icon: FiTwitter, href: 'https://www.x.com/etimwebdev', label: 'Twitter', target: '_blank' },
              { icon: FiMail, href: '#contact', label: 'Email' },
            ].map((social, index) => (
              <motion.a
                key={social.label}
                href={social.href}
                target={social.target}
                whileHover={{ scale: 1.2, y: -5 }}
                whileTap={{ scale: 0.9 }}
                className="p-3 bg-white dark:bg-gray-800 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 text-gray-700 dark:text-gray-300 hover:text-primary-500"
                aria-label={social.label}
              >
                <social.icon size={24} />
              </motion.a>
            ))}
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="absolute bottom-1 left-1/2 transform -translate-x-1/2"
        >
          <motion.button
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            onClick={() => scrollToSection('about')}
            className="p-2 text-gray-500 dark:text-gray-400 hover:text-primary-500 transition-colors duration-300"
            aria-label="Scroll to about section"
          >
            <FiArrowDown size={24} />
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
})

export default Hero