import React from 'react';
import { MapPin, Mountain, Users, Star, Clock, Heart } from 'lucide-react';
import { motion } from 'framer-motion';

const Features = () => {
  const features = [
    {
      icon: MapPin,
      title: 'Local Expertise',
      description: 'As passionate riders with extensive knowledge of Mid Wales, we possess an intimate understanding of the region\'s best-kept secrets. We have meticulously crafted our itineraries to showcase the most picturesque routes, captivating landmarks, and off-the-beaten-path gems that only locals know.',
      highlights: ['Expert Local Guides', 'Hidden Routes', 'Insider Knowledge']
    },
    {
      icon: Mountain,
      title: 'Mid Wales Unveiled',
      description: 'Prepare to be amazed by the diversity and natural beauty of this stunning region. From the southern tip of Snowdonia National Park to the tranquil lakes of the Elan Valley and the charming villages dotted along the Cambrian Mountains, our tours will immerse you in the true essence of Mid Wales.',
      highlights: ['Snowdonia National Park', 'Elan Valley Lakes', 'Cambrian Mountains']
    },
    {
      icon: Users,
      title: 'Forge Connections',
      description: 'Our tours bring together a community of passionate riders who share a common love for exploration and adventure. Experience the camaraderie as you bond with fellow travelers, exchange stories and tips, and create lasting friendships.',
      highlights: ['Community Spirit', 'Shared Adventures', 'Lasting Friendships']
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6
      }
    }
  };

  return (
    <section id="about" className="py-20 bg-gradient-to-b from-white to-secondary-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-secondary-900 mb-4">
            Why Choose <span className="text-gradient">Mid Wales Motorcycle Tours</span>
          </h2>
          <p className="text-xl text-secondary-600 max-w-3xl mx-auto">
            Experience the ultimate motorcycle adventure with our expertly guided tours through the breathtaking landscapes of Mid Wales
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group"
            >
              <div className="card h-full bg-white/90 backdrop-blur-sm border border-secondary-100 hover:border-primary-200 transition-all duration-300">
                {/* Icon */}
                <div className="flex justify-center mb-6">
                  <div className="p-4 bg-gradient-to-br from-primary-100 to-primary-50 rounded-2xl group-hover:scale-110 transition-transform duration-300">
                    <feature.icon className="w-8 h-8 text-primary-600" />
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-secondary-900 mb-4 text-center">
                  {feature.title}
                </h3>
                
                <p className="text-secondary-600 mb-6 leading-relaxed">
                  {feature.description}
                </p>

                {/* Highlights */}
                <div className="space-y-3">
                  {feature.highlights.map((highlight, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-primary-500 rounded-full flex-shrink-0"></div>
                      <span className="text-sm font-medium text-secondary-700">{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Call to Action */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className="bg-gradient-to-r from-primary-600 to-secondary-800 rounded-2xl p-8 md:p-12 text-white">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Don't wait a moment longer
            </h3>
            <p className="text-lg mb-6 opacity-90 max-w-2xl mx-auto">
              The spellbinding landscapes of Mid Wales beckon, and your next great adventure awaits. 
              Contact us today, and let us guide you through the awe-inspiring beauty of this remarkable region.
            </p>
            <a href="#contact" className="inline-flex items-center gap-2 bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-secondary-50 transition-all duration-200 transform hover:scale-105">
              Get Started Today
              <Star className="w-5 h-5" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Features;
