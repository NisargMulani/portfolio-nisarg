"use client";

import { motion } from "framer-motion";
import { Briefcase, Users, Heart, FlaskRound, Star } from "lucide-react";

const workExperience = [
  {
    title: "AI Research Intern",
    company: "Tech Innovation Labs",
    duration: "Summer 2025",
    description: "Led research on advanced LLM applications, implemented novel architectures, and contributed to open-source AI tools.",
    achievements: [
      "Developed optimized transformer models improving inference speed by 40%",
      "Published research paper on efficient attention mechanisms",
      "Created AI development tools used by 500+ developers"
    ]
  }
];

const volunteerExperience = [
  {
    title: "Tech Mentor",
    organization: "CodePath",
    duration: "2024 - Present",
    description: "Mentoring underprivileged students in programming and AI concepts.",
    achievements: [
      "Guided 20+ students through AI/ML fundamentals",
      "Organized weekly coding workshops",
      "Created learning resources used by 100+ students"
    ]
  }
];

const extracurricularActivities = [
  {
    title: "AI/ML Club Lead",
    organization: "University Tech Club",
    duration: "2024 - Present",
    description: "Leading the university's AI/ML club initiatives and workshops.",
    achievements: [
      "Organized 10+ technical workshops",
      "Led team projects in computer vision and NLP",
      "Increased club membership by 150%"
    ]
  }
];

const leadershipExperiences = [
  {
    title: "Project Lead - AI Innovation Challenge",
    description: "Led a team of 6 developers in creating an AI-powered educational platform.",
    teamDynamics: [
      "Implemented agile methodology with weekly sprints",
      "Managed cross-functional collaboration between ML and frontend teams",
      "Successfully resolved technical conflicts through structured decision-making"
    ],
    outcomes: [
      "Completed project ahead of schedule",
      "Platform adopted by 3 educational institutions",
      "Team satisfaction score of 90%"
    ]
  },
  {
    title: "Technical Lead - Hackathon Project",
    description: "Led development of an AI-driven healthcare solution during a 48-hour hackathon.",
    teamDynamics: [
      "Coordinated remote team across multiple time zones",
      "Established clear communication channels and protocols",
      "Mentored junior developers in AI implementation"
    ],
    outcomes: [
      "Won first place in healthcare track",
      "Solution featured in university innovation showcase",
      "Team members continued collaboration on extended project"
    ]
  }
];

const interdisciplinaryProjects = [
  {
    title: "AI in Healthcare",
    description: "Collaborated with medical researchers on ML-based diagnostic tools.",
    details: [
      "Developed ML models for early disease detection",
      "Integrated medical domain knowledge with AI solutions",
      "Published findings in medical technology conference"
    ]
  },
  {
    title: "Sustainable Tech Initiative",
    description: "Led green computing research project combining environmental science and AI.",
    details: [
      "Created energy-efficient ML deployment strategies",
      "Reduced cloud computing costs by 35%",
      "Presented findings at sustainability summit"
    ]
  }
];

type ExperienceCardProps = {
  title: string;
  organization?: string;
  duration?: string;
  description?: string;
  achievements?: string[];
};

function ExperienceCard({ title, organization, duration, description, achievements = [] }: ExperienceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="relative overflow-hidden rounded-xl p-6 group"
      style={{
        background: 'linear-gradient(135deg, rgba(0,0,0,0.7) 0%, rgba(20,40,60,0.8) 50%, rgba(0,0,0,0.9) 100%)',
        border: '1px solid rgba(59, 130, 246, 0.2)',
        boxShadow: '0 8px 32px rgba(59, 130, 246, 0.1)'
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-transparent to-indigo-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      
      <div className="relative z-10">
        <h4 className="text-xl font-semibold text-white mb-2 group-hover:text-blue-300 transition-colors duration-300">{title}</h4>
        <p className="text-blue-400 mb-2">{organization}</p>
        <p className="text-gray-400 mb-4">{duration}</p>
        <p className="text-gray-300 mb-4">{description}</p>
        <ul className="space-y-2">
          {achievements.map((achievement: string, index: number) => (
            <li key={index} className="text-gray-400 flex items-start group-hover:text-gray-300 transition-colors duration-300">
              <span className="w-2 h-2 bg-blue-400 rounded-full mr-2 mt-2 opacity-60 group-hover:opacity-100 transition-opacity duration-300"></span>
              {achievement}
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}

export function WorkExperienceSection() {
  return (
    <section id="experience" className="py-12 relative overflow-hidden">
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
            Professional <span className="bg-gradient-to-r from-white via-blue-400 to-indigo-400 bg-clip-text text-transparent">Experience</span>
          </h2>
        </motion.div>

        {/* Work Experience */}
        <div className="mb-16">
          <div className="flex items-center mb-8">
            <Briefcase className="w-6 h-6 text-blue-400 mr-3" />
            <h3 className="text-2xl font-semibold text-white">Work Experience</h3>
          </div>
          <div className="grid gap-6">
            {workExperience.map((exp, index) => (
              <ExperienceCard key={index} {...exp} />
            ))}
          </div>
        </div>

        {/* Volunteer Experience */}
        <div className="mb-16">
          <div className="flex items-center mb-8">
            <Heart className="w-6 h-6 text-blue-400 mr-3" />
            <h3 className="text-2xl font-semibold text-white">Volunteer Experience</h3>
          </div>
          <div className="grid gap-6">
            {volunteerExperience.map((exp, index) => (
              <ExperienceCard key={index} {...exp} />
            ))}
          </div>
        </div>

        {/* Extracurricular Activities */}
        <div className="mb-16">
          <div className="flex items-center mb-8">
            <Star className="w-6 h-6 text-blue-400 mr-3" />
            <h3 className="text-2xl font-semibold text-white">Extracurricular Activities</h3>
          </div>
          <div className="grid gap-6">
            {extracurricularActivities.map((exp, index) => (
              <ExperienceCard key={index} {...exp} />
            ))}
          </div>
        </div>

        {/* Interdisciplinary Projects */}
        <div className="mb-16">
          <div className="flex items-center mb-8">
            <FlaskRound className="w-6 h-6 text-blue-400 mr-3" />
            <h3 className="text-2xl font-semibold text-white">Interdisciplinary Projects</h3>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {interdisciplinaryProjects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative overflow-hidden rounded-xl p-6 group"
                style={{
                  background: 'linear-gradient(135deg, rgba(0,0,0,0.7) 0%, rgba(20,40,60,0.8) 50%, rgba(0,0,0,0.9) 100%)',
                  border: '1px solid rgba(59, 130, 246, 0.2)',
                  boxShadow: '0 8px 32px rgba(59, 130, 246, 0.1)'
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-transparent to-indigo-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <div className="relative z-10">
                  <h4 className="text-xl font-semibold text-white mb-2 group-hover:text-blue-300 transition-colors duration-300">{project.title}</h4>
                  <p className="text-gray-300 mb-4">{project.description}</p>
                  <ul className="space-y-2">
                    {project.details.map((detail: string, i: number) => (
                      <li key={i} className="text-gray-400 flex items-start group-hover:text-gray-300 transition-colors duration-300">
                        <span className="w-2 h-2 bg-blue-400 rounded-full mr-2 mt-2 opacity-60 group-hover:opacity-100 transition-opacity duration-300"></span>
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Leadership Experience */}
        <div>
          <div className="flex items-center mb-8">
            <Users className="w-6 h-6 text-blue-400 mr-3" />
            <h3 className="text-2xl font-semibold text-white">Leadership & Team Collaboration</h3>
          </div>
          <div className="grid gap-6">
            {leadershipExperiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative overflow-hidden rounded-xl p-6 group"
                style={{
                  background: 'linear-gradient(135deg, rgba(0,0,0,0.7) 0%, rgba(20,40,60,0.8) 50%, rgba(0,0,0,0.9) 100%)',
                  border: '1px solid rgba(59, 130, 246, 0.2)',
                  boxShadow: '0 8px 32px rgba(59, 130, 246, 0.1)'
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-transparent to-indigo-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <div className="relative z-10">
                  <h4 className="text-xl font-semibold text-white mb-2 group-hover:text-blue-300 transition-colors duration-300">{exp.title}</h4>
                  <p className="text-gray-300 mb-4">{exp.description}</p>
                  
                  <h5 className="text-blue-400 mb-2">Team Dynamics & Management</h5>
                  <ul className="space-y-2 mb-4">
                    {exp.teamDynamics.map((item: string, i: number) => (
                      <li key={i} className="text-gray-400 flex items-start group-hover:text-gray-300 transition-colors duration-300">
                        <span className="w-2 h-2 bg-blue-400 rounded-full mr-2 mt-2 opacity-60 group-hover:opacity-100 transition-opacity duration-300"></span>
                        {item}
                      </li>
                    ))}
                  </ul>
                  
                  <h5 className="text-blue-400 mb-2">Key Outcomes</h5>
                  <ul className="space-y-2">
                    {exp.outcomes.map((item: string, i: number) => (
                      <li key={i} className="text-gray-400 flex items-start group-hover:text-gray-300 transition-colors duration-300">
                        <span className="w-2 h-2 bg-blue-400 rounded-full mr-2 mt-2 opacity-60 group-hover:opacity-100 transition-opacity duration-300"></span>
                        {item}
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