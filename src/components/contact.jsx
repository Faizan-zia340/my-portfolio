"use client"

import { Mail, Phone, MapPin, ArrowRight } from "lucide-react"
import { useState, useEffect } from "react"

export default function Contact({ isDarkMode }) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section id="contact" className="py-20 px-6">
      <div className="container mx-auto">
        <h2
          className={`text-4xl font-bold text-center mb-12 ${
            isDarkMode ? "text-gray-100" : "text-gray-900"
          } ${isVisible ? "animate-fade-in" : "opacity-0"}`}
        >
          Get In Touch
        </h2>
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div className={`space-y-8 ${isVisible ? "animate-slide-in-left" : "opacity-0"}`}>
            <p className={`text-lg leading-relaxed ${isDarkMode ? "text-gray-300" : "text-gray-700"}`}>
              Have a project in mind or just want to say hello? Feel free to reach out! I am always open to discussing
              new opportunities and collaborations.
            </p>
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <Mail className={`w-6 h-6 ${isDarkMode ? "text-purple-400" : "text-blue-600"}`} />
                <a
                  href="mailto:ziafaizan340@gmail.com"
                  className={`text-lg ${isDarkMode ? "text-gray-300" : "text-gray-700"} hover:underline`}
                >
                  ziafaizan340@gmail.com
                </a>
              </div>
              <div className="flex items-center space-x-4">
                <Phone className={`w-6 h-6 ${isDarkMode ? "text-purple-400" : "text-blue-600"}`} />
                <span className={`text-lg ${isDarkMode ? "text-gray-300" : "text-gray-700"}`}>+92 3408730384</span>
              </div>
              <div className="flex items-center space-x-4">
                <MapPin className={`w-6 h-6 ${isDarkMode ? "text-purple-400" : "text-blue-600"}`} />
                <span className={`text-lg ${isDarkMode ? "text-gray-300" : "text-gray-700"}`}>Pakistan</span>
              </div>
            </div>
          </div>

          <div className={`relative ${isVisible ? "animate-slide-in-right" : "opacity-0"}`}>
            <div
              className={`relative p-8 rounded-2xl shadow-lg border-2 ${
                isDarkMode
                  ? "bg-gray-800/90 backdrop-blur-xl border-gray-700/50"
                  : "bg-white/80 backdrop-blur-xl border-gray-200"
              }`}
            >
              <form className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className={`block text-sm font-medium mb-2 ${isDarkMode ? "text-gray-300" : "text-gray-700"}`}
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    className={`w-full p-3 rounded-md border ${
                      isDarkMode
                        ? "bg-gray-700 border-gray-600 text-gray-100 focus:border-purple-500"
                        : "bg-gray-50 border-gray-300 text-gray-900 focus:border-blue-500"
                    } focus:ring-2 focus:ring-offset-2 ${
                      isDarkMode ? "focus:ring-purple-500/50" : "focus:ring-blue-500/50"
                    } outline-none`}
                    placeholder="Your Name"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className={`block text-sm font-medium mb-2 ${isDarkMode ? "text-gray-300" : "text-gray-700"}`}
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    className={`w-full p-3 rounded-md border ${
                      isDarkMode
                        ? "bg-gray-700 border-gray-600 text-gray-100 focus:border-purple-500"
                        : "bg-gray-50 border-gray-300 text-gray-900 focus:border-blue-500"
                    } focus:ring-2 focus:ring-offset-2 ${
                      isDarkMode ? "focus:ring-purple-500/50" : "focus:ring-blue-500/50"
                    } outline-none`}
                    placeholder="Your Email"
                  />
                </div>
                <div>
                  <label
                    htmlFor="message"
                    className={`block text-sm font-medium mb-2 ${isDarkMode ? "text-gray-300" : "text-gray-700"}`}
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows="5"
                    className={`w-full p-3 rounded-md border ${
                      isDarkMode
                        ? "bg-gray-700 border-gray-600 text-gray-100 focus:border-purple-500"
                        : "bg-gray-50 border-gray-300 text-gray-900 focus:border-blue-500"
                    } focus:ring-2 focus:ring-offset-2 ${
                      isDarkMode ? "focus:ring-purple-500/50" : "focus:ring-blue-500/50"
                    } outline-none`}
                    placeholder="Your Message"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className={`w-full px-6 py-3 rounded-lg text-white font-medium transition-all duration-300 hover:scale-105 group flex items-center justify-center ${
                    isDarkMode
                      ? "bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 shadow-lg shadow-purple-500/25"
                      : "bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
                  }`}
                >
                  Send Message
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
