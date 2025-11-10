"use client";

import { motion } from "framer-motion";
import { Target, TrendingUp, Award, Lightbulb } from "lucide-react";

const careerGoals = [
  {
    icon: Target,
    title: "Short-term Goals",
    points: [
      "Master advanced AI/ML techniques and their practical applications",
      "Contribute to open-source AI projects",
      "Develop expertise in MLOps and AI system design"
    ]
  },
  {
    icon: TrendingUp,
    title: "Long-term Vision",
    points: [
      "Lead AI innovation in ethical and sustainable technology",
      "Build AI solutions that positively impact society",
      "Mentor and guide aspiring AI developers"
    ]
  },
  {
    icon: Award,
    title: "Professional Development",
    points: [
      "Continuous learning in emerging AI technologies",
      "Research publications in AI/ML conferences",
      "Advanced certifications in specialized AI domains"
    ]
  }
];

const swotAnalysis = {
  strengths: [
    "Strong foundation in AI/ML algorithms",
    "Proven problem-solving abilities",
    "Experience with large-scale systems"
  ],
  weaknesses: [
    "Need more experience with production MLOps",
    "Room to improve technical writing skills",
    "Limited experience with legacy systems"
  ],
  opportunities: [
    "Growing demand for AI specialists",
    "Emerging technologies in GenAI",
    "Cross-disciplinary AI applications"
  ],
  threats: [
    "Rapid pace of technological change",
    "Increasing competition in the field",
    "AI regulatory challenges"
  ]
};

const testimonials = [
  {
    quote: "Nisarg's ability to quickly grasp complex AI concepts and implement them practically is impressive. His commitment to ethical AI development sets him apart.",
    author: "Dr. Sarah Chen",
    title: "AI Research Mentor"
  },
  {
    quote: "A natural problem solver with a keen eye for optimization. His contributions to our team projects have been invaluable.",
    author: "James Wilson",
    title: "Tech Lead, AI Innovation Lab"
  }
];

export function CareerDevelopmentSection() {
  return (
    <section id="career" className="py-12 relative overflow-hidden">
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
            Career <span className="bg-gradient-to-r from-white via-orange-400 to-amber-400 bg-clip-text text-transparent">Journey</span>
          </h2>
        </motion.div>

        {/* Career Goals */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {careerGoals.map((goal, index) => (
            <motion.div
              key={goal.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative overflow-hidden rounded-xl p-6 group"
              style={{
                background: 'linear-gradient(135deg, rgba(0,0,0,0.7) 0%, rgba(60,40,20,0.8) 50%, rgba(0,0,0,0.9) 100%)',
                border: '1px solid rgba(251, 146, 60, 0.2)',
                boxShadow: '0 8px 32px rgba(251, 146, 60, 0.1)'
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 via-transparent to-amber-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="relative z-10">
                <div className="p-3 rounded-lg bg-gradient-to-br from-orange-500/20 to-amber-500/20 inline-block mb-4">
                  <goal.icon className="w-6 h-6 text-orange-400" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-4 group-hover:text-orange-300 transition-colors duration-300">{goal.title}</h3>
                <ul className="space-y-2">
                  {goal.points.map((point, i) => (
                    <li key={i} className="text-gray-400 flex items-start group-hover:text-gray-300 transition-colors duration-300">
                      <span className="w-2 h-2 bg-orange-400 rounded-full mr-2 mt-2 opacity-60 group-hover:opacity-100 transition-opacity duration-300"></span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {/* SWOT Analysis */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h3 className="text-3xl font-bold mb-8 text-center">
            <span className="text-white">Self </span>
            <span className="bg-gradient-to-r from-orange-400 via-amber-400 to-yellow-400 bg-clip-text text-transparent">Assessment</span>
          </h3>
          
          <div className="grid md:grid-cols-2 gap-6">
            {Object.entries(swotAnalysis).map(([category, items], index) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative overflow-hidden rounded-xl p-6 group"
                style={{
                  background: 'linear-gradient(135deg, rgba(0,0,0,0.7) 0%, rgba(60,40,20,0.8) 50%, rgba(0,0,0,0.9) 100%)',
                  border: '1px solid rgba(251, 146, 60, 0.2)',
                  boxShadow: '0 8px 32px rgba(251, 146, 60, 0.1)'
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 via-transparent to-amber-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <div className="relative z-10">
                  <h4 className="text-lg font-semibold text-white mb-4 capitalize group-hover:text-orange-300 transition-colors duration-300">
                    {category}
                  </h4>
                  <ul className="space-y-2">
                    {items.map((item, i) => (
                      <li key={i} className="text-gray-400 flex items-start group-hover:text-gray-300 transition-colors duration-300">
                        <span className="w-2 h-2 bg-orange-400 rounded-full mr-2 mt-2 opacity-60 group-hover:opacity-100 transition-opacity duration-300"></span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Testimonials */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h3 className="text-3xl font-bold mb-8 text-center">
            <span className="bg-gradient-to-r from-amber-400 via-yellow-400 to-orange-400 bg-clip-text text-transparent">Testimonials</span>
          </h3>
          
          <div className="grid md:grid-cols-2 gap-6">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative overflow-hidden rounded-xl p-6 group"
                style={{
                  background: 'linear-gradient(135deg, rgba(0,0,0,0.7) 0%, rgba(60,40,20,0.8) 50%, rgba(0,0,0,0.9) 100%)',
                  border: '1px solid rgba(251, 146, 60, 0.2)',
                  boxShadow: '0 8px 32px rgba(251, 146, 60, 0.1)'
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 via-transparent to-amber-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <div className="relative z-10">
                  <Lightbulb className="w-8 h-8 text-orange-400 mb-4" />
                  <blockquote className="text-gray-300 italic mb-4 group-hover:text-white transition-colors duration-300">
                    &ldquo;{testimonial.quote}&rdquo;
                  </blockquote>
                  <div>
                    <p className="text-white font-semibold">{testimonial.author}</p>
                    <p className="text-orange-400">{testimonial.title}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}