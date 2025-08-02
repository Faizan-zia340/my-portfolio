"use client"

import { Github, Globe } from "lucide-react"
import { useState, useEffect } from "react"

export default function Projects({ isDarkMode }) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const projects = [
    {
      name: "SMIT-LMS",
      description: "A comprehensive Learning Management System built for students and instructors.",
      technologies: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
      github: "https://github.com/Faizan-zia340/SMIT-LMS",
      live: "#", // Placeholder for live link
    },
    {
      name: "E-DIGIshop",
      description: "An e-commerce platform for digital products with secure payment integration.",
      technologies: ["Next.js", "Node.js", "Stripe", "MongoDB", "Redux"],
      github: "https://github.com/Faizan-zia340/E-DIGIshop",
      live: "#", // Placeholder for live link
    },
    {
      name: "Portfolio Website",
      description: "My personal portfolio website showcasing my skills and projects.",
      technologies: ["Next.js", "React", "Tailwind CSS", "JavaScript"],
      github: "https://github.com/Faizan-zia340/faizan-portfolio-new",
      live: "#", // Placeholder for live link
    },
    {
      name: "Task Manager App",
      description: "A simple task management application with user authentication.",
      technologies: ["React", "Firebase", "CSS Modules"],
      github: "#",
      live: "#",
    },
  ]

  return (
    <section id="projects" className="py-20 px-6">
      <div className="container mx-auto">
        <h2
          className={`text-4xl font-bold text-center mb-12 ${
            isDarkMode ? "text-gray-100" : "text-gray-900"
          } ${isVisible ? "animate-fade-in" : "opacity-0"}`}
        >
          My Projects
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className={`rounded-lg p-6 shadow-lg transition-all duration-300 hover:scale-[1.02] ${
                isDarkMode
                  ? "bg-gray-800/90 backdrop-blur-xl border border-gray-700/50 hover:border-purple-500/50"
                  : "bg-white/80 backdrop-blur-xl border border-gray-200 hover:border-blue-500"
              } ${isVisible ? "animate-fade-in" : "opacity-0"}`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <h3 className={`text-xl font-semibold mb-3 ${isDarkMode ? "text-gray-100" : "text-gray-900"}`}>
                {project.name}
              </h3>
              <p className={`text-md ${isDarkMode ? "text-gray-300" : "text-gray-700"} mb-4`}>{project.description}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.technologies.map((tech, i) => (
                  <span
                    key={i}
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      isDarkMode ? "bg-purple-600/20 text-purple-300" : "bg-blue-100 text-blue-700"
                    }`}
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex space-x-4">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center text-sm font-medium transition-colors hover:scale-105 ${
                    isDarkMode ? "text-gray-400 hover:text-purple-400" : "text-gray-600 hover:text-blue-600"
                  }`}
                >
                  <Github className="w-4 h-4 mr-1" />
                  GitHub
                </a>
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center text-sm font-medium transition-colors hover:scale-105 ${
                      isDarkMode ? "text-gray-400 hover:text-purple-400" : "text-gray-600 hover:text-blue-600"
                    }`}
                  >
                    <Globe className="w-4 h-4 mr-1" />
                    Live Demo
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
