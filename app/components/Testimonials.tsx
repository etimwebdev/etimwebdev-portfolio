'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { useState, useEffect, memo, useCallback, useMemo } from 'react'
import { FiChevronLeft, FiChevronRight, FiStar } from 'react-icons/fi'

const Testimonials = memo(() => {
  const [currentIndex, setCurrentIndex] = useState(0)

  const testimonials = useMemo(() => [
    {
      id: 1,
      name: 'Cynthia Ebuka',
      position: 'CEO, Cyndys Beauty Enterprise',
      image: '/images/testimonials/ftest1.jpg',
      content: 'Etim delivered an exceptional website that exceeded our expectations. His attention to detail and expertise made our project a huge success.',
      rating: 5,
      project: 'E-commerce Platform'
    },
    {
      id: 2,
      name: 'Kemi Badmus',
      position: 'Product Manager, Vintage Core Inc',
      image: '/images/testimonials/ftest2.jpg',
      content: 'Working with Etim was a pleasure. He understood our requirements perfectly and delivered a beautiful, functional application on time and within budget.',
      rating: 5,
      project: 'Company Web Platform'
    },
    {
      id: 3,
      name: 'Nathaniel Edgar',
      position: 'Technical Manager, Freightlanders Logistics',
      image: '/images/testimonials/mtest1.jpg',
      content: 'Exceptional web app development - fast, professional, user-friendly design, and exceeded our expectations. Highly recommended service!',
      rating: 5,
      project: 'Freight Tracking App'
    }
  ], [])

  const nextTestimonial = useCallback(() => {
    setCurrentIndex((prevIndex) => 
      prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
    )
  }, [testimonials.length])

  const prevTestimonial = useCallback(() => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
    )
  }, [testimonials.length])

  useEffect(() => {
    const interval = setInterval(nextTestimonial, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section id="testimonials" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Testimonials</span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            What clients say about working with me
          </p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.5 }}
            className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-8 md:p-12 shadow-xl"
          >
            <div className="flex items-center justify-center mb-6">
              {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                <FiStar key={i} className="text-yellow-400 fill-current" size={24} />
              ))}
            </div>
            
            <blockquote className="text-xl md:text-2xl text-gray-700 dark:text-gray-300 text-center mb-8 leading-relaxed">
              "{testimonials[currentIndex].content}"
            </blockquote>
            
            <div className="flex items-center justify-center space-x-4">
              <div className="relative w-16 h-16 rounded-full overflow-hidden">
                <Image
                  src={testimonials[currentIndex].image}
                  alt={testimonials[currentIndex].name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="text-center">
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
                  {testimonials[currentIndex].name}
                </h4>
                <p className="text-gray-600 dark:text-gray-400">
                  {testimonials[currentIndex].position}
                </p>
                <p className="text-primary-500 text-sm font-medium">
                  {testimonials[currentIndex].project}
                </p>
              </div>
            </div>
          </motion.div>

          <div className="flex justify-center space-x-4 mt-8">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={prevTestimonial}
              className="p-3 bg-primary-500 text-white rounded-full shadow-lg hover:bg-primary-600 transition-colors duration-300"
              aria-label="Previous testimonial"
            >
              <FiChevronLeft size={24} />
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={nextTestimonial}
              className="p-3 bg-primary-500 text-white rounded-full shadow-lg hover:bg-primary-600 transition-colors duration-300"
              aria-label="Next testimonial"
            >
              <FiChevronRight size={24} />
            </motion.button>
          </div>

          <div className="flex justify-center space-x-2 mt-6">
            {testimonials.map((_, index) => (
              <motion.button
                key={index}
                whileHover={{ scale: 1.2 }}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? 'bg-primary-500 scale-125'
                    : 'bg-gray-300 dark:bg-gray-600 hover:bg-primary-300'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
})

export default Testimonials