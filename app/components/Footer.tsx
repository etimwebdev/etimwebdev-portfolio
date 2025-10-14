'use client'

import { motion } from 'framer-motion'
import { memo, useMemo } from 'react'

const Footer = memo(() => {
  const currentYear = useMemo(() => new Date().getFullYear(), [])
  
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-gray-400 text-sm">
            © {currentYear} EtimWebDev. All rights reserved.
          </p>
        </motion.div>
      </div>
    </footer>
  )
})

export default Footer