import React from 'react';
import { User, MapPin, Calendar, Award, MessageCircle, Shield } from 'lucide-react';
import { motion } from 'framer-motion';

const Team = () => {
  const teamMembers = [
    {
      name: 'Richard',
      role: 'Guest Relations Manager',
      description: 'Richard is your friendly point of contact throughout your tour experience. From the moment you inquire about our tours to the time you bid farewell, he is here to assist you with any questions, provide recommendations, and ensure that your individual needs are met.',
      expertise: ['Customer Service', 'Tour Coordination', 'Guest Support'],
      icon: MessageCircle,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      name: 'Brian',
      role: 'Lead Tour Guide',
      description: 'Brian is one of our lead tour guides. Our tour guides are the backbone of our operations. With their wealth of experience and intimate understanding of the region, they expertly navigate the roads, curating the most scenic routes and uncovering hidden gems along the way.',
      expertise: ['Route Planning', 'Local History', 'Safety Leadership'],
      icon: MapPin,
      color: 'from-green-500 to-emerald-500'
    },
    {
      name: 'Simon',
      role: 'Tour Logistics Coordinator',
      description: 'Simon is our dedicated tour logistics coordinator and ensures that every aspect of your journey is meticulously planned and executed. From securing comfortable accommodations and arranging delicious local meals to organizing support vehicles and equipment.',
      expertise: ['Logistics Planning', 'Accommodation', 'Equipment Management'],
      icon: Shield,
      color: 'from-purple-500 to-pink-500'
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
    <section id="team" className="py-20 bg-white">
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
            Meet Our <span className="text-gradient">Expert Team</span>
          </h2>
          <p className="text-xl text-secondary-600 max-w-3xl mx-auto">
            We take immense pride in our exceptional team of motorcycle enthusiasts who are dedicated to providing you with an unforgettable adventure
          </p>
        </motion.div>

        {/* Team Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {teamMembers.map((member, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group"
            >
              <div className="card h-full bg-gradient-to-br from-white to-secondary-50 border border-secondary-100 hover:border-primary-200 transition-all duration-300 overflow-hidden">
                {/* Header with Icon */}
                <div className={`bg-gradient-to-r ${member.color} p-6 text-white relative overflow-hidden`}>
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
                  <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-12 -mb-12"></div>
                  
                  <div className="relative z-10">
                    <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                      <member.icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold mb-1">{member.name}</h3>
                    <p className="text-white/90 font-medium">{member.role}</p>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <p className="text-secondary-600 mb-6 leading-relaxed">
                    {member.description}
                  </p>

                  {/* Expertise */}
                  <div className="space-y-3">
                    <h4 className="font-semibold text-secondary-900 mb-3">Key Expertise</h4>
                    {member.expertise.map((skill, idx) => (
                      <div key={idx} className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-gradient-to-r from-primary-500 to-secondary-600 rounded-full flex-shrink-0"></div>
                        <span className="text-sm font-medium text-secondary-700">{skill}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Hover Effect */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary-600/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Team Stats */}
        <motion.div
          className="mt-16 bg-gradient-to-r from-secondary-50 to-primary-50 rounded-2xl p-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-primary-600 mb-2">15+ Years</div>
              <div className="text-secondary-600">Combined Experience</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary-600 mb-2">500+</div>
              <div className="text-secondary-600">Happy Riders</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary-600 mb-2">15+</div>
              <div className="text-secondary-600">Unique Routes</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Team;
