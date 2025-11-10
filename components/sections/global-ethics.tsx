"use client";

import { motion } from "framer-motion";
import { Globe, Shield, Scale, Lightbulb } from "lucide-react";

const ethicalCases = [
  {
    title: "AI Bias Mitigation",
    description: "Led initiative to identify and reduce bias in ML models",
    challenge: "Discovered gender and racial bias in recruitment AI system",
    solution: "Implemented comprehensive bias testing and fairness metrics",
    outcome: "Achieved 40% reduction in demographic bias while maintaining accuracy",
    lessons: "Importance of diverse training data and regular bias audits"
  },
  {
    title: "Data Privacy in ML",
    description: "Developed privacy-preserving ML pipeline",
    challenge: "Balancing model performance with user data protection",
    solution: "Implemented federated learning and differential privacy techniques",
    outcome: "Created secure ML system meeting GDPR requirements",
    lessons: "Privacy by design is crucial in AI development"
  }
];

const globalImpact = [
  {
    title: "Sustainable AI Development",
    points: [
      "Reduced cloud computing carbon footprint by 30%",
      "Implemented energy-efficient ML deployment strategies",
      "Contributed to open-source green computing initiatives"
    ]
  },
  {
    title: "Cross-Cultural AI Solutions",
    points: [
      "Developed multilingual NLP models for global users",
      "Adapted AI systems for different cultural contexts",
      "Collaborated with international development teams"
    ]
  }
];

const ethicalPrinciples = [
  {
    icon: Shield,
    title: "Responsibility",
    description: "Ensuring AI systems are safe, reliable, and accountable"
  },
  {
    icon: Scale,
    title: "Fairness",
    description: "Promoting equality and preventing discriminatory outcomes"
  },
  {
    icon: Lightbulb,
    title: "Transparency",
    description: "Making AI decision-making processes explainable and understood"
  }
];

export function GlobalEthicsSection() {
  return (
    <section id="ethics" className="py-12 relative overflow-hidden">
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
            Global Impact & <span className="bg-gradient-to-r from-white via-purple-400 to-indigo-400 bg-clip-text text-transparent">Ethics</span>
          </h2>
          <p className="text-xl max-w-3xl mx-auto leading-relaxed text-gray-300">
            Committed to developing AI solutions that are ethical, inclusive, and globally responsible.
          </p>
        </motion.div>

        {/* Ethical Principles */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {ethicalPrinciples.map((principle, index) => (
            <motion.div
              key={principle.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative overflow-hidden rounded-xl p-6 text-center group"
              style={{
                background: 'linear-gradient(135deg, rgba(0,0,0,0.7) 0%, rgba(40,20,60,0.8) 50%, rgba(0,0,0,0.9) 100%)',
                border: '1px solid rgba(168, 85, 247, 0.2)',
                boxShadow: '0 8px 32px rgba(168, 85, 247, 0.1)'
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-transparent to-indigo-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="relative z-10">
                <div className="p-3 rounded-lg bg-gradient-to-br from-purple-500/20 to-indigo-500/20 inline-block mb-4">
                  <principle.icon className="w-6 h-6 text-purple-400" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-purple-300 transition-colors duration-300">{principle.title}</h3>
                <p className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300">{principle.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Case Studies */}
        <div className="mb-12">
          <h3 className="text-3xl font-bold mb-8 text-center">
            <span className="text-white">Ethical </span>
            <span className="bg-gradient-to-r from-purple-400 via-indigo-400 to-blue-400 bg-clip-text text-transparent">Case Studies</span>
          </h3>
          
          <div className="grid gap-6">
            {ethicalCases.map((case_, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative overflow-hidden rounded-xl p-6 group"
                style={{
                  background: 'linear-gradient(135deg, rgba(0,0,0,0.7) 0%, rgba(40,20,60,0.8) 50%, rgba(0,0,0,0.9) 100%)',
                  border: '1px solid rgba(168, 85, 247, 0.2)',
                  boxShadow: '0 8px 32px rgba(168, 85, 247, 0.1)'
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-transparent to-indigo-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <div className="relative z-10">
                  <h4 className="text-xl font-semibold text-white mb-4 group-hover:text-purple-300 transition-colors duration-300">{case_.title}</h4>
                  <p className="text-gray-300 mb-4">{case_.description}</p>
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <h5 className="text-purple-400 mb-2">Challenge</h5>
                      <p className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300">{case_.challenge}</p>
                    </div>
                    <div>
                      <h5 className="text-purple-400 mb-2">Solution</h5>
                      <p className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300">{case_.solution}</p>
                    </div>
                  </div>
                  
                  <div className="mt-4">
                    <h5 className="text-purple-400 mb-2">Outcome</h5>
                    <p className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300">{case_.outcome}</p>
                  </div>
                  
                  <div className="mt-4">
                    <h5 className="text-purple-400 mb-2">Key Lessons</h5>
                    <p className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300">{case_.lessons}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Global Impact */}
        <div>
          <h3 className="text-3xl font-bold mb-8 text-center">
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">Global</span>
            <span className="text-white"> Impact</span>
          </h3>
          
          <div className="grid md:grid-cols-2 gap-6">
            {globalImpact.map((impact, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative overflow-hidden rounded-xl p-6 group"
                style={{
                  background: 'linear-gradient(135deg, rgba(0,0,0,0.7) 0%, rgba(40,20,60,0.8) 50%, rgba(0,0,0,0.9) 100%)',
                  border: '1px solid rgba(168, 85, 247, 0.2)',
                  boxShadow: '0 8px 32px rgba(168, 85, 247, 0.1)'
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-transparent to-indigo-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <div className="relative z-10">
                  <Globe className="w-8 h-8 text-purple-400 mb-4" />
                  <h4 className="text-xl font-semibold text-white mb-4 group-hover:text-purple-300 transition-colors duration-300">{impact.title}</h4>
                  <ul className="space-y-2">
                    {impact.points.map((point, i) => (
                      <li key={i} className="text-gray-400 flex items-start group-hover:text-gray-300 transition-colors duration-300">
                        <span className="w-2 h-2 bg-purple-400 rounded-full mr-2 mt-2 opacity-60 group-hover:opacity-100 transition-opacity duration-300"></span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}