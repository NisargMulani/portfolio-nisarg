"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export function CoverLetterSection() {
  return (
    <section className="min-h-screen py-20 relative overflow-hidden">
      {/* Global animated background overlay */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900 to-black"></div>
        <div className="absolute inset-0 bg-grid-pattern opacity-10 animate-pulse"></div>
        
        {/* Moving light orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-3/4 left-1/2 w-96 h-96 bg-cyan-500/3 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-pink-500/3 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '3s' }}></div>
      </div>

      {/* Back button */}
      <div className="absolute top-8 left-8 z-20">
        <Link href="/">
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.2 }}
            className="flex items-center gap-2 px-4 py-2 text-sm text-gray-300 hover:text-white bg-black/30 hover:bg-black/50 rounded-full backdrop-blur-sm border border-gray-700/30 transition-all duration-200"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Portfolio
          </motion.button>
        </Link>
      </div>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="relative z-10 max-w-4xl mx-auto bg-black/40 backdrop-blur-xl rounded-xl border border-gray-700/50 shadow-2xl overflow-hidden"
      >
        <div className="px-8 py-12 sm:px-12 sm:py-16">
          {/* Header with Photo */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="text-center mb-10"
          >
            <div className="relative w-36 h-44 mx-auto mb-6 overflow-hidden rounded-lg shadow-lg border border-gray-700/50 group">
              <Image
                src="/profile.jpg"
                alt="Professional Photo"
                width={144}
                height={176}
                priority
                onError={(e) => {
                  // Fallback to a default avatar if the image fails to load
                  const target = e.target as HTMLImageElement;
                  target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='144' height='176' viewBox='0 0 144 176'%3E%3Crect width='144' height='176' fill='%23374151'/%3E%3Cpath d='M72 88c-13.8 0-25-11.2-25-25s11.2-25 25-25 25 11.2 25 25-11.2 25-25 25zm0 12.5c16.7 0 50 8.3 50 25v12.5H22v-12.5c0-16.7 33.3-25 50-25z' fill='%236B7280'/%3E%3C/svg%3E";
                  target.style.objectFit = 'cover';
                }}
                className="transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
            </div>
            <motion.h1 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.2, delay: 0.1 }}
              className="text-3xl font-bold bg-gradient-to-r from-white via-blue-400 to-cyan-400 bg-clip-text text-transparent mb-2"
            >
              Mulani Nisarg
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.2, delay: 0.15 }}
              className="text-sm text-gray-400"
            >
              Bachelor of Computer Science — Pandit Deendayal Energy University
            </motion.p>
          </motion.div>

          {/* Meta Information */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.2 }}
            className="space-y-3 text-center mb-10"
          >
            <div className="text-gray-300">
              <span className="font-semibold text-blue-400">Academic Program:</span> Bachelor of Computer Science
            </div>
            <div className="text-gray-300">
              <span className="font-semibold text-blue-400">Institution:</span> Pandit Deendayal Energy University
            </div>
            <div className="text-gray-300">
              <span className="font-semibold text-blue-400">Submission Date:</span> November 10, 2025
            </div>
          </motion.div>

          {/* Cover Letter Content */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.3 }}
            className="space-y-6 text-gray-300 leading-relaxed"
          >
            <p>
              Dear Hiring Manager,
            </p>
            
            <p>
              I am writing to express my strong interest in applying my expertise in AI/ML development and software engineering. With a foundation in computer science and a passion for innovative technology solutions, I am eager to contribute to your organization&apos;s mission.
            </p>
            
            <p>
              Throughout my academic journey and various projects, I have developed a comprehensive skill set in:
            </p>
            <ul className="list-inside my-4 space-y-2">
              {["Advanced AI/ML model development and optimization",
                "Full-stack development with modern frameworks",
                "Leadership in technical team environments",
                "Problem-solving through competitive programming"
              ].map((skill, index) => (
                <motion.li 
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.2, delay: 0.3 + index * 0.05 }}
                  className="flex items-start"
                >
                  <span className="w-2 h-2 bg-blue-400 rounded-full mr-2 mt-2 opacity-60"></span>
                  {skill}
                </motion.li>
              ))}
            </ul>
            
            <p>
              My experience includes successful internships, leading university tech initiatives, and contributing to open-source projects. I have consistently demonstrated my ability to deliver innovative solutions while maintaining high ethical standards and promoting inclusive technology development.
            </p>
            
            <p>
              I am particularly drawn to your organization&apos;s commitment to [specific aspect of the company&apos;s mission or values]. I believe my technical expertise, combined with my passion for ethical AI development and collaborative approach, makes me an ideal candidate for your team.
            </p>
            
            <p className="mt-8">
              Best regards,<br />
              <span className="text-blue-400">Mulani Nisarg</span>
            </p>
          </motion.div>

          {/* Tagline */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.5 }}
            className="mt-12 text-center"
          >
            <p className="text-lg italic bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent">
              &ldquo;Curiosity-driven learning, applied with integrity.&rdquo;
            </p>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}