"use client"

import { CheckCircle } from "lucide-react"
import { useState, useEffect } from "react"

export default function Skills({ isDarkMode }) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const skills = [
    { name: "JavaScript", proficiency: 90 },
    { name: "React.js", proficiency: 85 },
    { name: "Node.js", proficiency: 80 },
    { name: "Express.js", proficiency: 75 },
    { name: "MongoDB", proficiency: 80 },
    { name: "Next.js", proficiency: 70 },
    { name: "Tailwind CSS", proficiency: 90 },
    { name: "HTML5", proficiency: 95 },
    { name: "CSS3", proficiency: 90 },
    { name: "Git & GitHub", proficiency: 85 },
    { name: "RESTful APIs", proficiency: 80 },
    { name: "Redux", proficiency: 70 },
  ]

  return (
    <section id="skills" className="py-20 px-6">
      <div className="container mx-auto">
        <h2
          className={`text-4xl font-bold text-center mb-12 ${
            isDarkMode ? "text-gray-100" : "text-gray-900"
          } ${isVisible ? "animate-fade-in" : "opacity-0"}`}
        >
          My Skills
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skill, index) => (
            <div
              key={index}
              className={`rounded-lg p-6 shadow-lg transition-all duration-300 hover:scale-[1.02] ${
                isDarkMode
                  ? "bg-gray-800/90 backdrop-blur-xl border border-gray-700/50 hover:border-purple-500/50"
                  : "bg-white/80 backdrop-blur-xl border border-gray-200 hover:border-blue-500"
              } ${isVisible ? "animate-fade-in" : "opacity-0"}`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className={`text-xl font-semibold ${isDarkMode ? "text-gray-100" : "text-gray-900"}`}>
                  {skill.name}
                </h3>
                <CheckCircle className={`w-6 h-6 ${isDarkMode ? "text-purple-400" : "text-blue-600"}`} />
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-700">
                <div
                  className={`h-2.5 rounded-full ${
                    isDarkMode
                      ? "bg-gradient-to-r from-purple-500 to-pink-600"
                      : "bg-gradient-to-r from-blue-500 to-indigo-600"
                  } progress-bar`}
                  style={{ width: `${skill.proficiency}%` }}
                ></div>
              </div>
              <p className={`text-right text-sm mt-2 ${isDarkMode ? "text-gray-400" : "text-gray-600"}`}>
                {skill.proficiency}% Proficiency
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
