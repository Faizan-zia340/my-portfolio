"use client"

import { Briefcase, Calendar, MapPin } from "lucide-react"
import { useState, useEffect } from "react"

export default function Experience({ isDarkMode }) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const experiences = [
    {
      title: "MERN Stack Developer",
      company: "Tech Solutions Inc.",
      duration: "Jan 2023 - Present",
      location: "Remote",
      description: [
        "Developed and maintained full-stack web applications using React, Node.js, Express, and MongoDB.",
        "Implemented RESTful APIs and integrated third-party services.",
        "Collaborated with cross-functional teams to define, design, and ship new features.",
        "Optimized application performance and ensured responsiveness across devices.",
      ],
    },
    {
      title: "Junior Web Developer",
      company: "Innovate Digital",
      duration: "Jul 2021 - Dec 2022",
      location: "Lahore, Pakistan",
      description: [
        "Assisted in the development of front-end components using React and Redux.",
        "Contributed to database design and management with MongoDB.",
        "Participated in code reviews and learned best practices in web development.",
      ],
    },
  ]

  return (
    <section id="experience" className="py-20 px-6">
      <div className="container mx-auto">
        <h2
          className={`text-4xl font-bold text-center mb-12 ${
            isDarkMode ? "text-gray-100" : "text-gray-900"
          } ${isVisible ? "animate-fade-in" : "opacity-0"}`}
        >
          Professional Experience
        </h2>
        <div className="relative">
          {/* Vertical Line */}
          <div
            className={`absolute left-1/2 transform -translate-x-1/2 h-1 w-1 ${
              isDarkMode ? "bg-purple-600/50" : "bg-blue-600/50"
            } hidden md:block`}
          ></div>

          {experiences.map((exp, index) => (
            <div
              key={index}
              className={`mb-12 flex flex-col md:flex-row items-center ${
                index % 2 === 0 ? "md:flex-row-reverse" : ""
              } ${isVisible ? "animate-fade-in" : "opacity-0"}`}
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="md:w-1/2 p-4">
                <div
                  className={`relative rounded-lg p-6 shadow-lg transition-all duration-300 hover:scale-[1.02] ${
                    isDarkMode
                      ? "bg-gray-800/90 backdrop-blur-xl border border-gray-700/50 hover:border-purple-500/50"
                      : "bg-white/80 backdrop-blur-xl border border-gray-200 hover:border-blue-500"
                  }`}
                >
                  <h3 className={`text-xl font-semibold mb-2 ${isDarkMode ? "text-gray-100" : "text-gray-900"}`}>
                    {exp.title}
                  </h3>
                  <p className={`text-md font-medium ${isDarkMode ? "text-purple-400" : "text-blue-600"} mb-2`}>
                    {exp.company}
                  </p>
                  <div
                    className={`flex items-center space-x-4 text-sm ${isDarkMode ? "text-gray-400" : "text-gray-600"} mb-4`}
                  >
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-4 h-4" />
                      <span>{exp.duration}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <MapPin className="w-4 h-4" />
                      <span>{exp.location}</span>
                    </div>
                  </div>
                  <ul className={`list-disc pl-5 space-y-2 ${isDarkMode ? "text-gray-300" : "text-gray-700"}`}>
                    {exp.description.map((desc, i) => (
                      <li key={i}>{desc}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="md:w-1/2 p-4 flex justify-center md:justify-start">
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center shadow-lg ${
                    isDarkMode
                      ? "bg-gradient-to-r from-purple-600 to-pink-600"
                      : "bg-gradient-to-r from-blue-600 to-indigo-600"
                  }`}
                >
                  <Briefcase className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

