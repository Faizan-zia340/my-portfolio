"use client"

import { Code2, MapPin, Globe } from "lucide-react"
import { useState, useEffect } from "react"

export default function About({ isDarkMode }) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section id="about" className="py-20 px-6">
      <div className="container mx-auto">
        <h2
          className={`text-4xl font-bold text-center mb-12 ${
            isDarkMode ? "text-gray-100" : "text-gray-900"
          } ${isVisible ? "animate-fade-in" : "opacity-0"}`}
        >
          About Me
        </h2>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className={`space-y-6 ${isVisible ? "animate-slide-in-left" : "opacity-0"}`}>
            <p className={`text-lg leading-relaxed ${isDarkMode ? "text-gray-300" : "text-gray-700"}`}>
              Hello! I am Muhammad Faizan Zia, a dedicated MERN Stack Developer with a passion for building robust and
              scalable web applications. My journey in web development began with a fascination for how digital
              experiences are crafted, leading me to dive deep into JavaScript, React, Node.js, and MongoDB.
            </p>
            <p className={`text-lg leading-relaxed ${isDarkMode ? "text-gray-300" : "text-gray-700"}`}>
              I thrive on solving complex problems and continuously learning new technologies to stay at the forefront
              of the industry. I believe in writing clean, efficient, and maintainable code that delivers exceptional
              user experiences. My goal is to contribute to impactful projects and collaborate with innovative teams.
            </p>
            <div className="flex flex-wrap items-center gap-6 text-sm">
              <div className="flex items-center space-x-2">
                <MapPin className={`w-4 h-4 ${isDarkMode ? "text-gray-400" : "text-gray-600"}`} />
                <span className={isDarkMode ? "text-gray-400" : "text-gray-600"}>Based in Pakistan</span>
              </div>
              <div className="flex items-center space-x-2">
                <Globe className={`w-4 h-4 ${isDarkMode ? "text-gray-400" : "text-gray-600"}`} />
                <span className={isDarkMode ? "text-gray-400" : "text-gray-600"}>Open to Remote Work</span>
              </div>
            </div>
          </div>
          <div className={`relative ${isVisible ? "animate-slide-in-right" : "opacity-0"}`}>
            <div
              className={`relative p-8 rounded-2xl border-2 ${
                isDarkMode
                  ? "bg-gray-800/90 backdrop-blur-xl border-gray-700/50"
                  : "bg-white/80 backdrop-blur-xl border-gray-200"
              }`}
            >
              <div className="w-full h-72 bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-800 rounded-xl flex items-center justify-center">
                <div className="text-center">
                  <Code2 className={`w-12 h-12 mx-auto mb-4 ${isDarkMode ? "text-purple-400" : "text-blue-600"}`} />
                  <p className={`text-lg font-medium ${isDarkMode ? "text-gray-300" : "text-gray-700"}`}>
                    A glimpse into my coding world
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
