import React from 'react';
import { Quote, Star, MapPin, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Sarah M.',
      rating: 5,
      text: 'The carefully curated routes took me through stunning landscapes, from rolling hills to winding mountain roads. The tour guides\' expertise and passion for the region truly shone through, providing insights and stories that added depth to the experience. I can\'t wait to join another tour with them!',
      tour: 'Snowdonia Explorer',
      date: 'Summer 2023'
    },
    {
      name: 'David L.',
      rating: 5,
      text: 'From the moment I contacted them, their team displayed exceptional professionalism and attention to detail. The tour itself exceeded my expectations, with well-planned routes, comfortable accommodations, and delicious local cuisine. Riding through the scenic countryside and connecting with fellow riders created memories that will last a lifetime. Highly recommended!',
      tour: 'Elan Valley Adventure',
      date: 'Spring 2023'
    },
    {
      name: 'James H.',
      rating: 5,
      text: 'From the moment I hopped on my bike, I was swept away by the stunning landscapes and the feeling of freedom on the open road. The team\'s commitment to safety and their genuine passion for motorcycles made me feel at ease throughout the journey. I highly recommend them to anyone seeking an exceptional motorcycle adventure.',
      tour: 'Cambrian Mountains Tour',
      date: 'Autumn 2023'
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

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-5 h-5 ${
          i < rating ? 'text-yellow-400 fill-current' : 'text-secondary-300'
        }`}
      />
    ));
  };

  return (
    <section id="testimonials" className="py-20 bg-gradient-to-b from-secondary-50 to-white">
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
            What Our <span className="text-gradient">Riders Say</span>
          </h2>
          <p className="text-xl text-secondary-600 max-w-3xl mx-auto">
            These testimonials reflect the genuine experiences of riders who have had the pleasure of exploring the roads with us
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group"
            >
              <div className="card h-full bg-white relative overflow-hidden">
                {/* Quote Icon */}
                <div className="absolute top-4 right-4 text-primary-100">
                  <Quote className="w-12 h-12" />
                </div>

                {/* Content */}
                <div className="p-6">
                  {/* Rating */}
                  <div className="flex items-center gap-1 mb-4">
                    {renderStars(testimonial.rating)}
                  </div>

                  {/* Testimonial Text */}
                  <blockquote className="text-secondary-700 mb-6 leading-relaxed italic">
                    "{testimonial.text}"
                  </blockquote>

                  {/* Author Info */}
                  <div className="flex items-start justify-between border-t border-secondary-100 pt-4">
                    <div>
                      <div className="font-semibold text-secondary-900 mb-1">
                        {testimonial.name}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-secondary-600">
                        <MapPin className="w-4 h-4" />
                        <span>{testimonial.tour}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 text-sm text-secondary-500">
                      <Calendar className="w-4 h-4" />
                      <span>{testimonial.date}</span>
                    </div>
                  </div>
                </div>

                {/* Hover Effect */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary-600/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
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
          <div className="bg-gradient-to-r from-primary-50 to-secondary-50 rounded-2xl p-8 border border-primary-100">
            <h3 className="text-2xl font-bold text-secondary-900 mb-4">
              Join Our Community of Satisfied Riders
            </h3>
            <p className="text-secondary-600 mb-6 max-w-2xl mx-auto">
              We take great pride in delivering exceptional tours and creating memories that will last a lifetime. 
              Join us on an adventure and be part of our ever-growing community!
            </p>
            <a href="#contact" className="btn-primary">
              Book Your Adventure
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
