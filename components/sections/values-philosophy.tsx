"use client";

import { motion } from "framer-motion";
import { Book, Heart, Globe, Brain } from "lucide-react";

const values = [
  {
    icon: Brain,
    title: "Intellectual Depth",
    description: "I believe in diving deep into problems, understanding their core, and developing comprehensive solutions. My work in AI and competitive programming reflects this commitment to thorough understanding."
  },
  {
    icon: Book,
    title: "Intellectual Breadth",
    description: "I value cross-disciplinary learning and applying insights from various fields to solve technical challenges. This breadth helps me approach problems from multiple angles."
  },
  {
    icon: Globe,
    title: "Intellectual Culture",
    description: "I'm committed to fostering a culture of continuous learning, open dialogue, and ethical innovation in technology development."
  },
  {
    icon: Heart,
    title: "Core Values",
    description: "Integrity in code and conduct, commitment to accessibility, sustainable development, and user-centric design are the principles that guide my work."
  }
];

export function ValuesPhilosophySection() {
  return (
    <section id="values" className="py-12 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-gray-900/95 to-black/90"></div>
      <div className="absolute inset-0 bg-grid-pattern opacity-20"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            Values & <span className="bg-gradient-to-r from-white via-green-400 to-emerald-400 bg-clip-text text-transparent">Philosophy</span>
          </h2>
          <p className="text-xl max-w-3xl mx-auto leading-relaxed text-gray-300">
            My approach to software development is guided by strong principles and a commitment to continuous growth.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative overflow-hidden rounded-xl p-6 group"
              style={{
                background: 'linear-gradient(135deg, rgba(0,0,0,0.7) 0%, rgba(40,60,40,0.8) 50%, rgba(0,0,0,0.9) 100%)',
                border: '1px solid rgba(52, 211, 153, 0.2)',
                boxShadow: '0 8px 32px rgba(52, 211, 153, 0.1)'
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 via-transparent to-emerald-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
              
              <div className="relative z-10 flex items-start">
                <div className="p-3 rounded-lg bg-gradient-to-br from-green-500/20 to-emerald-500/20 mr-4">
                  <value.icon className="w-6 h-6 text-emerald-400" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-emerald-300 transition-colors duration-300">{value.title}</h3>
                  <p className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors duration-300">{value.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 max-w-4xl mx-auto text-center"
        >
          <p className="text-gray-300 leading-relaxed">
            These values shape my approach to every project and guide my continuous growth as a developer. I strive to create technology that not only solves problems but does so in a way that is ethical, accessible, and beneficial to society.
          </p>
        </motion.div>
      </div>
    </section>
  );
}