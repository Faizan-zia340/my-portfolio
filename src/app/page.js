// "use client"

// import { useState, useEffect } from "react"
// import "./globals.css";
// import {
//   Github,
//   Linkedin,
//   Mail,
//   Download,
//   ArrowRight,
//   Code2,
//   MapPin,
//   Sun,
//   Moon,
//   Menu,
//   X,
//   Globe,
//   Star,
//   Check,
//   ArrowUpRight,
// } from "lucide-react"

// // Import new sections
// import About from "../components/about"
// import Experience from "../components/experience"
// import Projects from "../components/projects"
// import Skills from "../components/skills"
// import Contact from "../components/contact"

// export default function Home() {
//   const [isDarkMode, setIsDarkMode] = useState(false)
//   const [activeSection, setActiveSection] = useState("home")
//   const [isMenuOpen, setIsMenuOpen] = useState(false)
//   const [isVisible, setIsVisible] = useState(false)
//   const [scrollY, setScrollY] = useState(0)

//   useEffect(() => {
//     setIsVisible(true)

//     // Check system preference for dark mode
//     const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches
//     setIsDarkMode(prefersDark)

//     const handleScroll = () => {
//       setScrollY(window.scrollY)

//       // Active section detection
//       const sections = ["home", "about", "experience", "projects", "skills", "contact"]
//       const scrollPosition = window.scrollY + 100

//       for (const section of sections) {
//         const element = document.getElementById(section)
//         if (element) {
//           const offsetTop = element.offsetTop
//           const offsetHeight = element.offsetHeight

//           if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
//             setActiveSection(section)
//             break
//           }
//         }
//       }
//     }

//     window.addEventListener("scroll", handleScroll)
//     return () => window.removeEventListener("scroll", handleScroll)
//   }, [])

//   useEffect(() => {
//     if (isDarkMode) {
//       document.documentElement.classList.add("dark")
//     } else {
//       document.documentElement.classList.remove("dark")
//     }
//   }, [isDarkMode])

//   const toggleTheme = () => {
//     setIsDarkMode(!isDarkMode)
//   }

//   const scrollToSection = (sectionId) => {
//     // Removed : string type annotation
//     const element = document.getElementById(sectionId)
//     if (element) {
//       element.scrollIntoView({ behavior: "smooth" })
//       setIsMenuOpen(false)
//     }
//   }

//   const navigationItems = [
//     { id: "home", label: "Home" },
//     { id: "about", label: "About" },
//     { id: "experience", label: "Experience" },
//     { id: "projects", label: "Projects" },
//     { id: "skills", label: "Skills" },
//     { id: "contact", label: "Contact" },
//   ]

//   return (
//     <div
//       className={`min-h-screen transition-all duration-500 ${
//         isDarkMode
//           ? "bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900"
//           : "bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50"
//       }`}
//     >
//       {/* Animated Background Elements */}
//       <div className="fixed inset-0 -z-10 overflow-hidden">
//         {isDarkMode ? (
//           <>
//             <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
//             <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-pink-500/20 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
//             <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-blue-500/20 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000"></div>
//           </>
//         ) : (
//           <>
//             <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500/10 rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
//             <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-purple-500/10 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
//             <div className="absolute bottom-1/4 left-1/3 w-64 h-64 bg-pink-500/10 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000"></div>
//           </>
//         )}
//       </div>

//       {/* Header */}
//       <header
//         className={`fixed top-0 z-50 w-full border-b transition-all duration-300 ${
//           isDarkMode
//             ? "border-gray-700/50 bg-gray-900/90 backdrop-blur-xl shadow-2xl shadow-purple-500/10"
//             : "border-gray-200 bg-white/80 backdrop-blur-xl shadow-sm"
//         }`}
//       >
//         <div className="container mx-auto px-6 py-4">
//           <nav className="flex items-center justify-between">
//             {/* Logo */}
//             <div className="flex items-center space-x-3">
//               <div
//                 className={`w-10 h-10 rounded-lg flex items-center justify-center shadow-lg transition-all duration-300 group ${
//                   isDarkMode
//                     ? "bg-gradient-to-r from-purple-600 to-pink-600 shadow-purple-500/30 hover:shadow-purple-500/50"
//                     : "bg-gradient-to-r from-blue-600 to-indigo-600 shadow-blue-500/20 hover:shadow-blue-500/40"
//                 }`}
//               >
//                 <Code2 className="w-5 h-5 text-white group-hover:scale-110 transition-transform" />
//               </div>
//               <div>
//                 <h1 className={`text-xl font-bold ${isDarkMode ? "text-gray-100" : "text-gray-900"}`}>
//                   Muhammad Faizan Zia
//                 </h1>
//                 <p className={`text-sm ${isDarkMode ? "text-gray-400" : "text-gray-600"}`}>MERN Stack Developer</p>
//               </div>
//             </div>

//             {/* Desktop Navigation */}
//             <div className="hidden lg:flex items-center space-x-8">
//               {navigationItems.map(({ id, label }) => (
//                 <button
//                   key={id}
//                   onClick={() => scrollToSection(id)}
//                   className={`text-sm font-medium transition-all duration-200 relative px-2 py-1 hover:scale-105 ${
//                     activeSection === id
//                       ? `${isDarkMode ? "text-gray-100" : "text-gray-900"} after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-gradient-to-r ${isDarkMode ? "after:from-purple-500 after:to-pink-600" : "after:from-blue-600 after:to-indigo-700"}`
//                       : `${isDarkMode ? "text-gray-400 hover:text-gray-100" : "text-gray-600 hover:text-gray-900"}`
//                   }`}
//                 >
//                   {label}
//                 </button>
//               ))}
//             </div>

//             {/* Actions */}
//             <div className="flex items-center space-x-4">
//               <button
//                 onClick={toggleTheme}
//                 className={`p-2 rounded-lg transition-all duration-200 hover:scale-110 ${
//                   isDarkMode ? "text-gray-400 hover:text-gray-100" : "text-gray-600 hover:text-gray-900"
//                 }`}
//               >
//                 {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
//               </button>

//               <button
//                 className={`hidden md:flex items-center px-4 py-2 rounded-lg text-white text-sm font-medium transition-all duration-300 hover:scale-105 ${
//                   isDarkMode
//                     ? "bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 shadow-lg shadow-purple-500/25"
//                     : "bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
//                 }`}
//               >
//                 <Download className="w-4 h-4 mr-2" />
//                 Resume
//               </button>

//               {/* Mobile Menu Button */}
//               <button
//                 onClick={() => setIsMenuOpen(!isMenuOpen)}
//                 className={`lg:hidden p-2 rounded-lg ${isDarkMode ? "text-gray-400 hover:text-gray-100" : "text-gray-600 hover:text-gray-900"}`}
//               >
//                 {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
//               </button>
//             </div>
//           </nav>

//           {/* Mobile Menu */}
//           {isMenuOpen && (
//             <div
//               className={`lg:hidden mt-4 p-4 rounded-lg border animate-fade-in ${
//                 isDarkMode
//                   ? "bg-gray-800/90 backdrop-blur-xl border-gray-700/50 shadow-2xl shadow-purple-500/10"
//                   : "bg-white/80 backdrop-blur-xl border-gray-200 shadow-lg"
//               }`}
//             >
//               <div className="flex flex-col space-y-3">
//                 {navigationItems.map(({ id, label }) => (
//                   <button
//                     key={id}
//                     onClick={() => scrollToSection(id)}
//                     className={`text-left py-2 px-3 rounded-md transition-colors flex items-center ${
//                       activeSection === id
//                         ? `${isDarkMode ? "text-gray-100 bg-gradient-to-r from-purple-600/20 to-pink-600/20" : "text-gray-900 bg-gradient-to-r from-blue-600/10 to-indigo-600/10"}`
//                         : `${isDarkMode ? "text-gray-400 hover:text-gray-100 hover:bg-gray-800" : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"}`
//                     }`}
//                   >
//                     {label}
//                     {activeSection === id && <ArrowRight className="w-4 h-4 ml-auto" />}
//                   </button>
//                 ))}
//                 <button
//                   className={`mt-4 w-full flex items-center justify-center px-4 py-2 rounded-lg text-white text-sm font-medium ${
//                     isDarkMode
//                       ? "bg-gradient-to-r from-purple-600 to-pink-600"
//                       : "bg-gradient-to-r from-blue-600 to-indigo-600"
//                   }`}
//                 >
//                   <Download className="w-4 h-4 mr-2" />
//                   Resume
//                 </button>
//               </div>
//             </div>
//           )}
//         </div>
//       </header>

//       {/* Hero Section */}
//       <section id="home" className="pt-32 pb-16 px-6 min-h-screen flex items-center">
//         <div className="container mx-auto">
//           <div className="grid lg:grid-cols-2 gap-12 items-center">
//             {/* Left Content */}
//             <div className={`space-y-8 ${isVisible ? "animate-slide-in-left" : "opacity-0"}`}>
//               <div className="space-y-4">
//                 <div
//                   className={`flex items-center space-x-2 animate-pulse ${
//                     isDarkMode ? "text-purple-400" : "text-blue-600"
//                   }`}
//                 >
//                   <div className="w-2 h-2 bg-green-500 rounded-full"></div>
//                   <span className="text-sm font-medium">Available for opportunities</span>
//                 </div>

//                 <h1
//                   className={`text-5xl lg:text-6xl font-bold leading-tight ${
//                     isDarkMode ? "text-gray-100" : "text-gray-900"
//                   }`}
//                 >
//                   Muhammad Faizan Zia
//                   <span
//                     className={`block bg-gradient-to-r bg-clip-text text-transparent animate-gradient ${
//                       isDarkMode ? "from-purple-500 to-pink-600" : "from-blue-600 to-indigo-700"
//                     }`}
//                     style={{ backgroundSize: "200% 200%" }}
//                   >
//                     MERN Stack Developer
//                   </span>
//                 </h1>

//                 <p className={`text-xl leading-relaxed max-w-2xl ${isDarkMode ? "text-gray-300" : "text-gray-700"}`}>
//                   A passionate MERN stack developer from Pakistan, specializing in modern web applications with React,
//                   Node.js, and MongoDB. Currently working on innovative projects like SMIT-LMS and E-DIGIshop.
//                 </p>
//               </div>

//               <div className="flex flex-wrap items-center gap-6 text-sm">
//                 <div className="flex items-center space-x-2">
//                   <MapPin className={`w-4 h-4 ${isDarkMode ? "text-gray-400" : "text-gray-600"}`} />
//                   <span className={isDarkMode ? "text-gray-400" : "text-gray-600"}>Pakistan</span>
//                 </div>
//                 <div className="flex items-center space-x-2">
//                   <Globe className={`w-4 h-4 ${isDarkMode ? "text-gray-400" : "text-gray-600"}`} />
//                   <span className={isDarkMode ? "text-gray-400" : "text-gray-600"}>Remote Available</span>
//                 </div>
//               </div>

//               <div className="flex flex-col sm:flex-row gap-4">
//                 <button
//                   onClick={() => scrollToSection("contact")}
//                   className={`px-8 py-3 rounded-lg text-white font-medium transition-all duration-300 hover:scale-105 group flex items-center justify-center ${
//                     isDarkMode
//                       ? "bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 shadow-lg shadow-purple-500/25"
//                       : "bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
//                   }`}
//                 >
//                   Get In Touch
//                   <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
//                 </button>
//                 <button
//                   onClick={() => scrollToSection("projects")}
//                   className={`px-8 py-3 rounded-lg font-medium transition-all duration-300 hover:scale-105 group flex items-center justify-center border ${
//                     isDarkMode
//                       ? "border-gray-600 text-gray-300 hover:bg-gray-800 hover:text-white hover:border-purple-500"
//                       : "border-gray-300 text-gray-700 hover:bg-gray-100"
//                   }`}
//                 >
//                   View My Work
//                   <ArrowUpRight className="w-4 h-4 ml-2 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
//                 </button>
//               </div>

//               <div className="flex items-center space-x-6 pt-4">
//                 {[
//                   { icon: Github, href: "https://github.com/Faizan-zia340", label: "GitHub" },
//                   { icon: Linkedin, href: "https://www.linkedin.com/in/faizan-zia-289541255/", label: "LinkedIn" },
//                   { icon: Mail, href: "mailto:ziafaizan340@gmail.com", label: "Email" },
//                 ].map(({ icon: Icon, href, label }) => (
//                   <a
//                     key={label}
//                     href={href}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className={`transition-all duration-200 hover:scale-125 transform ${
//                       isDarkMode ? "text-gray-400 hover:text-purple-400" : "text-gray-600 hover:text-blue-600"
//                     }`}
//                     aria-label={label}
//                   >
//                     <Icon className="w-6 h-6" />
//                   </a>
//                 ))}
//               </div>
//             </div>

//             {/* Right Content - Image Placeholder */}
//             <div className={`relative ${isVisible ? "animate-slide-in-right" : "opacity-0"}`}>
//               <div className="relative">
//                 <div
//                   className={`absolute inset-0 rounded-2xl transform rotate-6 opacity-20 blur-lg bg-gradient-to-r ${
//                     isDarkMode ? "from-purple-500 to-pink-600" : "from-blue-600 to-indigo-700"
//                   }`}
//                 ></div>
//                 <div
//                   className={`relative p-8 rounded-2xl transform hover:scale-105 transition-transform duration-300 border-2 ${
//                     isDarkMode
//                       ? "bg-gray-800/90 backdrop-blur-xl border-gray-700/50 hover:border-purple-500/50 shadow-2xl shadow-purple-500/10"
//                       : "bg-white/80 backdrop-blur-xl border-gray-200 hover:border-blue-500 shadow-lg hover:shadow-xl"
//                   }`}
//                 >
//                   <div className="w-full h-96 bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-800 rounded-xl flex items-center justify-center">
//                     <div className="text-center">
//                       <div
//                         className={`w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center ${
//                           isDarkMode ? "bg-purple-600" : "bg-blue-600"
//                         }`}
//                       >
//                         <Code2 className="w-10 h-10 text-white" />
//                       </div>
//                       <p className={`text-lg font-medium ${isDarkMode ? "text-gray-300" : "text-gray-700"}`}>
//                         Professional Photo
//                       </p>
//                       <p className={`text-sm ${isDarkMode ? "text-gray-400" : "text-gray-500"}`}>Coming Soon</p>
//                     </div>
//                   </div>

//                   {/* Floating badges */}
//                   <div
//                     className={`absolute -top-4 -right-4 px-4 py-2 rounded-full shadow-lg transform rotate-3 hover:rotate-0 transition-transform duration-300 text-white bg-gradient-to-r ${
//                       isDarkMode ? "from-purple-500 to-pink-600" : "from-blue-600 to-indigo-700"
//                     }`}
//                   >
//                     <div className="flex items-center space-x-1">
//                       <Star className="w-4 h-4" />
//                       <span className="text-sm font-medium">Top Rated</span>
//                     </div>
//                   </div>

//                   <div className="absolute -bottom-4 -left-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white px-4 py-2 rounded-full shadow-lg transform -rotate-3 hover:rotate-0 transition-transform duration-300">
//                     <div className="flex items-center space-x-1">
//                       <Check className="w-4 h-4" />
//                       <span className="text-sm font-medium">Available</span>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* About Section */}
//       <About isDarkMode={isDarkMode} />

//       {/* Experience Section */}
//       <Experience isDarkMode={isDarkMode} />

//       {/* Projects Section */}
//       <Projects isDarkMode={isDarkMode} />

//       {/* Skills Section */}
//       <Skills isDarkMode={isDarkMode} />

//       {/* Contact Section */}
//       <Contact isDarkMode={isDarkMode} />

//       {/* Scroll to top button */}
//       <button
//         onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
//         className={`fixed bottom-6 right-6 w-12 h-12 rounded-full text-white flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-110 z-50 ${
//           scrollY > 300 ? "opacity-100" : "opacity-0 pointer-events-none"
//         } ${
//           isDarkMode
//             ? "bg-gradient-to-r from-purple-500 to-pink-600 shadow-purple-500/20 hover:shadow-purple-500/40"
//             : "bg-gradient-to-r from-blue-600 to-indigo-700 shadow-blue-500/20 hover:shadow-blue-500/40"
//         }`}
//       >
//         <ArrowUpRight className="w-6 h-6" />
//       </button>
//     </div>
//   )
// }
"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Github,
  Linkedin,
  Mail,
  Download,
  ArrowRight,
  Code2,
  Briefcase,
  GraduationCap,
  Award,
  MapPin,
  Sun,
  Moon,
  Menu,
  X,
  Phone,
  Globe,
  ChevronRight,
  Check,
  ArrowUpRight,
  Users,
  TrendingUp,
  Calendar,
} from "lucide-react"
import Image from "next/image"
import { useState, useEffect, useRef } from "react"
import { Badge } from "@/components/ui/badge"

export default function Home() {
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [activeSection, setActiveSection] = useState("home")
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const [scrollY, setScrollY] = useState(0)
  const [isHeaderVisible, setIsHeaderVisible] = useState(true)
  const lastScrollY = useRef(0)

  useEffect(() => {
    setIsVisible(true)
    // Check system preference
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches
    setIsDarkMode(prefersDark)

    const handleScroll = () => {
      const currentScrollY = window.scrollY
      // Hide/show header based on scroll direction
      if (currentScrollY > lastScrollY.current + 10) {
        setIsHeaderVisible(false)
      } else if (currentScrollY < lastScrollY.current - 10) {
        setIsHeaderVisible(true)
      }
      lastScrollY.current = currentScrollY
      setScrollY(currentScrollY)

      // Active section detection
      const sections = ["home", "about", "experience", "projects", "skills", "contact"]
      const scrollPosition = window.scrollY + 100
      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const offsetTop = element.offsetTop
          const offsetHeight = element.offsetHeight
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
            break
          }
        }
      }
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, [isDarkMode])

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode)
  }

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      setIsMenuOpen(false)
    }
  }

  const themeClasses = {
    background: isDarkMode
      ? "bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900"
      : "bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50",
    text: isDarkMode ? "text-slate-100" : "text-gray-900",
    textSecondary: isDarkMode ? "text-slate-300" : "text-gray-700",
    textMuted: isDarkMode ? "text-slate-400" : "text-gray-600",
    card: isDarkMode
      ? "bg-slate-800/90 backdrop-blur-xl border-slate-700/50 hover:bg-slate-800/95 shadow-2xl shadow-purple-500/10"
      : "bg-white/80 backdrop-blur-xl border-gray-200 hover:bg-white/90 shadow-lg hover:shadow-xl",
    header: isDarkMode
      ? "border-slate-700/50 bg-slate-900/90 backdrop-blur-xl shadow-2xl shadow-purple-500/10"
      : "border-gray-200 bg-white/80 backdrop-blur-xl shadow-sm",
    button: isDarkMode
      ? "bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 shadow-lg shadow-purple-500/25"
      : "bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700",
    buttonOutline: isDarkMode
      ? "border-slate-600 text-slate-300 hover:bg-slate-800 hover:text-white hover:border-purple-500"
      : "border-gray-300 text-gray-700 hover:bg-gray-100",
    highlight: isDarkMode ? "text-purple-400" : "text-blue-600",
    accent: isDarkMode ? "from-purple-500 to-pink-600" : "from-blue-600 to-indigo-700",
    accentText: isDarkMode ? "text-purple-400" : "text-blue-600",
    cardHover: isDarkMode ? "hover:border-purple-500/50" : "hover:border-blue-500",
    sectionBg: isDarkMode ? "bg-slate-800/30" : "bg-gray-50",
  }

  const navigationItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "experience", label: "Experience" },
    { id: "projects", label: "Projects" },
    { id: "skills", label: "Skills" },
    { id: "contact", label: "Contact" },
  ]

  return (
    <div className={`min-h-screen ${themeClasses.background} transition-all duration-500`}>
      {/* Enhanced Animated Background Elements */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        {isDarkMode ? (
          <>
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
            <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-pink-500/20 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
            <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-blue-500/20 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000"></div>
          </>
        ) : (
          <>
            <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500/10 rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
            <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-purple-500/10 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
            <div className="absolute bottom-1/4 left-1/3 w-64 h-64 bg-pink-500/10 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000"></div>
          </>
        )}
      </div>
      {/* Professional Header with Enhanced Dark Mode */}
      <header
        className={`fixed top-0 z-50 w-full border-b ${themeClasses.header} transition-all duration-300 transform ${
          isHeaderVisible ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <div className="container mx-auto px-6 py-4">
          <nav className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div
                className={`w-10 h-10 bg-gradient-to-r ${themeClasses.accent} rounded-lg flex items-center justify-center shadow-lg ${isDarkMode ? "shadow-purple-500/30" : "shadow-blue-500/20"} hover:${isDarkMode ? "shadow-purple-500/50" : "shadow-blue-500/40"} transition-all duration-300 group`}
              >
                <Code2 className="w-5 h-5 text-white group-hover:scale-110 transition-transform" />
              </div>
              <div>
                <h1 className={`text-xl font-bold ${themeClasses.text}`}>Your Name</h1>
                <p className={`text-sm ${themeClasses.textMuted}`}>Your Job Title</p>
              </div>
            </div>
            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-8">
              {navigationItems.map(({ id, label }) => (
                <button
                  key={id}
                  onClick={() => scrollToSection(id)}
                  className={`text-sm font-medium transition-all duration-200 relative px-2 py-1 hover:scale-105 ${
                    activeSection === id
                      ? `${themeClasses.text} after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-gradient-to-r after:${themeClasses.accent}`
                      : `${themeClasses.textMuted} hover:${themeClasses.text}`
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
            {/* Actions */}
            <div className="flex items-center space-x-4">
              <Button
                onClick={toggleTheme}
                variant="ghost"
                size="sm"
                className={`${themeClasses.textMuted} hover:${themeClasses.text} hover:scale-110 transition-transform`}
              >
                {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </Button>
              <Button
                size="sm"
                className={`${themeClasses.button} text-white hidden md:flex transition-all duration-300 hover:scale-105`}
              >
                <Download className="w-4 h-4 mr-2" />
                Resume
              </Button>
              {/* Mobile Menu Button */}
              <Button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                variant="ghost"
                size="sm"
                className={`lg:hidden ${themeClasses.textMuted} hover:${themeClasses.text}`}
              >
                {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </Button>
            </div>
          </nav>
          {/* Mobile Menu */}
          {isMenuOpen && (
            <div
              className={`lg:hidden mt-4 p-4 rounded-lg ${themeClasses.card} border animate-in slide-in-from-top duration-300`}
            >
              <div className="flex flex-col space-y-3">
                {navigationItems.map(({ id, label }) => (
                  <button
                    key={id}
                    onClick={() => scrollToSection(id)}
                    className={`text-left py-2 px-3 rounded-md transition-colors flex items-center ${
                      activeSection === id
                        ? `${themeClasses.text} bg-gradient-to-r ${isDarkMode ? "from-purple-600/20 to-pink-600/20" : "from-blue-600/10 to-indigo-600/10"}`
                        : `${themeClasses.textMuted} hover:${themeClasses.text} hover:${isDarkMode ? "bg-slate-800" : "bg-gray-100"}`
                    }`}
                  >
                    {label}
                    {activeSection === id && <ChevronRight className="w-4 h-4 ml-auto" />}
                  </button>
                ))}
                <Button size="sm" className={`${themeClasses.button} text-white mt-4 w-full`}>
                  <Download className="w-4 h-4 mr-2" />
                  Resume
                </Button>
              </div>
            </div>
          )}
        </div>
      </header>
      {/* Hero Section with Enhanced Dark Mode */}
      <section id="home" className="pt-32 pb-16 px-6 min-h-screen flex items-center">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className={`space-y-8 ${isVisible ? "animate-in slide-in-from-left duration-700" : "opacity-0"}`}>
              <div className="space-y-4">
                <div className={`flex items-center space-x-2 ${themeClasses.accentText} animate-pulse`}>
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm font-medium">Available for opportunities</span>
                </div>
                <h1 className={`text-5xl lg:text-6xl font-bold ${themeClasses.text} leading-tight`}>
                  MUHAMMAD FAIZAN ZIA
                  <span
                    className={`block bg-gradient-to-r ${themeClasses.accent} bg-clip-text text-transparent animate-gradient`}
                  >
                    MERN STACK DEVELOPER
                  </span>
                </h1>
                <p className={`text-xl ${themeClasses.textSecondary} leading-relaxed max-w-2xl`}>
                  Motivated Computer Science student with practical experience in front-end and full stack development.
                  Skilled in React, Firebase, JavaScript, and Tailwind CSS. Eager to secure an on-site developer role to
                  grow professionally and contribute effectively.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-6 text-sm">
                <div className="flex items-center space-x-2">
                  <MapPin className={`w-4 h-4 ${themeClasses.textMuted}`} />
                  <span className={themeClasses.textMuted}>Karachi, Pakistan</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Globe className={`w-4 h-4 ${themeClasses.textMuted}`} />
                  <span className={themeClasses.textMuted}>Remote Available</span>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  className={`${themeClasses.button} text-white px-8 transition-all duration-300 hover:scale-105 group`}
                  onClick={() => scrollToSection("contact")}
                >
                  Get In Touch
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className={`${themeClasses.buttonOutline} px-8 transition-all duration-300 hover:scale-105 group`}
                  onClick={() => scrollToSection("projects")}
                >
                  View My Work
                  <ArrowUpRight className="w-4 h-4 ml-2 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
              <div className="flex items-center space-x-6 pt-4">
                {[
                  { icon: Github, href: "https://github.com/Faizan-zia340", label: "GitHub" },
                  { icon: Linkedin, href: "https://www.linkedin.com/in/faizan-zia-289541255/", label: "LinkedIn" }, // Keeping placeholder as specific LinkedIn not provided
                  { icon: Mail, href: "mailto:ziafaizan340@gmail.com", label: "Email" },
                ].map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${themeClasses.textMuted} hover:${themeClasses.accentText} transition-all duration-200 hover:scale-125 transform`}
                    aria-label={label}
                  >
                    <Icon className="w-6 h-6" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* About Section */}
      <section id="about" className="py-20 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className={`text-4xl font-bold ${themeClasses.text} mb-4 relative inline-block`}>
              About Me
              <span
                className={`absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r ${themeClasses.accent} transform scale-x-50 group-hover:scale-x-100 transition-transform`}
              ></span>
            </h2>
            <p className={`text-xl ${themeClasses.textMuted} max-w-3xl mx-auto`}>
              Passionate about creating digital solutions that make a difference
            </p>
          </div>
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div className="space-y-6 reveal-on-scroll">
              <p className={`text-lg ${themeClasses.textSecondary} leading-relaxed`}>
                Motivated Computer Science student with practical experience in front-end and full stack development.
                Skilled in React, Firebase, JavaScript, and Tailwind CSS. Eager to secure an on-site developer role to
                grow professionally and contribute effectively.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6">
                <div
                  className={`p-4 rounded-lg border ${isDarkMode ? "border-slate-700 hover:border-purple-500" : "border-gray-200 hover:border-blue-500"} transition-colors duration-300`}
                >
                  <h4 className={`font-semibold ${themeClasses.text} mb-2`}>Education</h4>
                  <p className={themeClasses.textSecondary}>BS Computer Science</p>
                  <p className={`text-sm ${themeClasses.textMuted}`}>FUUAST, Karachi (Nov 2022 - Feb 2027)</p>
                </div>
                <div
                  className={`p-4 rounded-lg border ${isDarkMode ? "border-slate-700 hover:border-purple-500" : "border-gray-200 hover:border-blue-500"} transition-colors duration-300`}
                >
                  <h4 className={`font-semibold ${themeClasses.text} mb-2`}>Experience</h4>
                  <p className={themeClasses.textSecondary}>Personal Projects</p>
                  <p className={`text-sm ${themeClasses.textMuted}`}>Full Stack Web Development</p>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 reveal-on-scroll">
              {[
                {
                  icon: Code2,
                  title: "Clean Code",
                  desc: "Writing maintainable, scalable solutions",
                  color: isDarkMode ? "bg-purple-500/20 text-purple-400" : "bg-blue-100 text-blue-600",
                },
                {
                  icon: Briefcase,
                  title: "Business Focus",
                  desc: "Aligning tech with business goals",
                  color: isDarkMode ? "bg-green-500/20 text-green-400" : "bg-green-100 text-green-600",
                },
                {
                  icon: GraduationCap,
                  title: "Continuous Learning",
                  desc: "Staying updated with latest trends",
                  color: isDarkMode ? "bg-pink-500/20 text-pink-400" : "bg-purple-100 text-purple-600",
                },
                {
                  icon: Award,
                  title: "Quality Delivery",
                  desc: "Delivering projects on time, every time",
                  color: isDarkMode ? "bg-orange-500/20 text-orange-400" : "bg-orange-100 text-orange-600",
                },
              ].map(({ icon: Icon, title, desc, color }, index) => (
                <Card
                  key={title}
                  className={`${themeClasses.card} hover:scale-105 transition-all duration-300 border-2 ${themeClasses.cardHover} group`}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <CardContent className="p-6 text-center">
                    <div
                      className={`w-12 h-12 ${color.split(" ")[0]} rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}
                    >
                      <Icon className={`w-6 h-6 ${color.split(" ")[1]}`} />
                    </div>
                    <h4 className={`font-semibold ${themeClasses.text} mb-2`}>{title}</h4>
                    <p className={`text-sm ${themeClasses.textMuted}`}>{desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>
      {/* Enhanced Professional Experience Section */}
      <section id="experience" className={`py-20 px-6 ${themeClasses.sectionBg}`}>
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className={`text-4xl font-bold ${themeClasses.text} mb-4 relative inline-block`}>
              Professional Journey
              <span
                className={`absolute -bottom-2 left-0 w- h-1 bg-gradient-to-r ${themeClasses.accent} transform scale-x-50 group-hover:scale-x-100 transition-transform`}
              ></span>
            </h2>
            <p className={`text-xl ${themeClasses.textMuted}`}>Building the future, one project at a time</p>
          </div>
          <div className="max-w-6xl mx-auto">
            {/* Experience Timeline */}
            <div className="relative">
              {/* Timeline line - Hidden on mobile, visible on desktop */}
              <div
                className={`absolute left-8 md:left-1/2 transform md:-translate-x-1/2 top-0 bottom-0 w-1 bg-gradient-to-b ${themeClasses.accent} hidden md:block`}
              ></div>
              {[
                {
                  title: "Full-Stack Developer (Personal Projects)",
                  company: "Self-Projects",
                  companyIcon: Code2, // Using Code2 for personal projects
                  period: "2024 – Present",
                  duration: "Present",
                  location: "Remote",
                  type: "Personal Projects",
                  description:
                    "Developed and maintained various web applications, focusing on practical skills and problem-solving:",
                  technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "Vite", "Firebase"],
                  achievements: [
                    {
                      icon: TrendingUp,
                      text: "Solar Saver Dashboard: React-based solar energy dashboard with optimized build (Vite).",
                    },
                    { icon: Users, text: "SMIT-LMS Front-End: Responsive course listings and sidebar in React." },
                    { icon: Award, text: "Budget Tracker: Expense tracker with local storage and validation." },
                    {
                      icon: Code2,
                      text: "Mini JavaScript Apps: Stopwatch, clock, calculator, and timer using DOM and events.",
                    },
                  ],
                  metrics: {
                    projects: "4+",
                    technologies: "8+",
                    impact: "Learning & Growth",
                    efficiency: "Optimized Builds",
                  },
                  position: "right",
                  featured: true,
                },
                {
                  title: "BS Computer Science",
                  company: "FUUAST, Karachi",
                  companyIcon: GraduationCap,
                  period: "Nov 2022 - Feb 2027",
                  duration: "Ongoing",
                  location: "Karachi, Pakistan",
                  type: "Education",
                  description:
                    "Currently pursuing a Bachelor of Science in Computer Science, building a strong foundation in software development and computer science principles.",
                  technologies: ["Data Structures", "Algorithms", "Programming Fundamentals"],
                  achievements: [
                    { icon: Check, text: "Intermediate (Pre-Medical) - Jinnah Govt College, Karachi (2020 - 2022)" },
                    { icon: Check, text: "Matriculation - Iqra Hufaz Boys Secondary School (2018 - 2020)" },
                    { icon: Check, text: "Hifz-e-Quran - Completed full memorization of the Holy Quran" },
                  ],
                  metrics: {
                    courses: "Many",
                    projects: "Academic",
                    knowledge: "Expanding",
                    skills: "Developing",
                  },
                  position: "left",
                  featured: false,
                },
                {
                  title: "Full Stack Web Development",
                  company: "Saylani Mass IT Program",
                  companyIcon: Award,
                  period: "2024",
                  duration: "Certification",
                  location: "Online",
                  type: "Certification",
                  description:
                    "Completed an intensive program covering comprehensive full stack web development concepts and practices.",
                  technologies: ["React.js", "Node.js", "Express.js", "MongoDB"],
                  achievements: [
                    { icon: Check, text: "Gained practical experience in building full-stack applications." },
                    { icon: Check, text: "Developed proficiency in MERN stack technologies." },
                  ],
                  metrics: {
                    modules: "Comprehensive",
                    projects: "Practical",
                    skills: "Enhanced",
                    completion: "100%",
                  },
                  position: "right",
                  featured: false,
                },
                {
                  title: "Javascript Essential 1",
                  company: "CISCO",
                  companyIcon: Award,
                  period: "May/2025",
                  duration: "Certification",
                  location: "Online",
                  type: "Certification",
                  description:
                    "Acquired fundamental JavaScript programming skills through the CISCO certification program.",
                  technologies: ["JavaScript"],
                  achievements: [
                    { icon: Check, text: "Mastered essential JavaScript concepts and syntax." },
                    { icon: Check, text: "Developed problem-solving abilities using JavaScript." },
                  ],
                  metrics: {
                    concepts: "Core",
                    proficiency: "Foundational",
                    learning: "Continuous",
                    certification: "Achieved",
                  },
                  position: "left",
                  featured: false,
                },
                {
                  title: "Intro to Python Programming",
                  company: "Bano Qabil 2.0",
                  companyIcon: Award,
                  period: "2024",
                  duration: "Certification",
                  location: "Online",
                  type: "Certification",
                  description:
                    "Completed an introductory course to Python programming, covering basic syntax and concepts.",
                  technologies: ["Python"],
                  achievements: [
                    { icon: Check, text: "Learned Python basics for scripting and data handling." },
                    { icon: Check, text: "Gained exposure to a versatile programming language." },
                  ],
                  metrics: {
                    fundamentals: "Strong",
                    applications: "Basic",
                    versatility: "Explored",
                    knowledge: "Expanded",
                  },
                  position: "right",
                  featured: false,
                },
              ].map((job, index) => (
                <div key={index} className="mb-16 md:mb-24 relative reveal-on-scroll">
                  {/* Timeline dot */}
                  <div
                    className={`absolute left-8 md:left-1/2 transform md:-translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-gradient-to-r ${themeClasses.accent} z-10 shadow-lg ${isDarkMode ? "shadow-purple-500/50" : "shadow-blue-500/30"} hidden md:block`}
                  >
                    <div className="w-full h-full rounded-full bg-white dark:bg-slate-900 flex items-center justify-center">
                      <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${themeClasses.accent}`}></div>
                    </div>
                  </div>
                  <div
                    className={`md:w-1/2 ${job.position === "right" ? "md:ml-auto md:pl-12" : "md:mr-auto md:pr-12"} px-0`}
                  >
                    <Card
                      className={`${themeClasses.card} hover:scale-[1.02] transition-all duration-300 border-2 ${themeClasses.cardHover} ${job.featured ? "ring-2 ring-purple-500/20" : ""} overflow-hidden max-w-lg`}
                    >
                      {job.featured && (
                        <div className={`bg-gradient-to-r ${themeClasses.accent} p-1`}>
                          <div className="bg-white dark:bg-slate-800 px-4 py-2 text-center">
                            <span className={`text-sm font-medium ${themeClasses.accentText}`}>
                              ⭐ Current Position
                            </span>
                          </div>
                        </div>
                      )}
                      <CardContent className="p-8">
                        {/* Header */}
                        <div className="flex items-start justify-between mb-6">
                          <div className="flex-1">
                            <div className="flex items-center space-x-3 mb-2">
                              <div
                                className={`w-12 h-12 bg-gradient-to-r ${themeClasses.accent} rounded-xl flex items-center justify-center shadow-lg`}
                              >
                                <job.companyIcon className="w-6 h-6 text-white" />
                              </div>
                              <div>
                                <h3 className={`text-xl font-bold ${themeClasses.text}`}>{job.title}</h3>
                                <p className={`text-lg ${themeClasses.accentText} font-medium`}>{job.company}</p>
                              </div>
                            </div>
                            <div className="flex flex-wrap gap-4 text-sm mb-4">
                              <div
                                className={`flex items-center ${themeClasses.textMuted} bg-gray-100 dark:bg-slate-700 px-3 py-1 rounded-full`}
                              >
                                <Calendar className="w-4 h-4 mr-2" />
                                <span>{job.period}</span>
                              </div>
                              <div
                                className={`flex items-center ${themeClasses.textMuted} bg-gray-100 dark:bg-slate-700 px-3 py-1 rounded-full`}
                              >
                                <MapPin className="w-4 h-4 mr-2" />
                                <span>{job.location}</span>
                              </div>
                              <Badge
                                variant="outline"
                                className={`${isDarkMode ? "border-slate-600 text-slate-300" : "border-gray-300 text-gray-700"}`}
                              >
                                {job.duration}
                              </Badge>
                            </div>
                          </div>
                        </div>
                        {/* Description */}
                        <p className={`${themeClasses.textSecondary} mb-6 leading-relaxed text-base`}>
                          {job.description}
                        </p>
                        {/* Key Metrics */}
                        <div
                          className={`grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 p-4 rounded-lg ${isDarkMode ? "bg-slate-700/50" : "bg-gray-100"}`}
                        >
                          {Object.entries(job.metrics).map(([key, value]) => (
                            <div key={key} className="text-center">
                              <div className={`font-bold text-lg ${themeClasses.accentText}`}>{value}</div>
                              <div className={`text-xs ${themeClasses.textMuted} capitalize`}>{key}</div>
                            </div>
                          ))}
                        </div>
                        {/* Achievements */}
                        <div className="mb-6">
                          <h4 className={`font-semibold ${themeClasses.text} mb-3 flex items-center`}>
                            <Award className="w-5 h-5 mr-2" />
                            Key Achievements
                          </h4>
                          <div className="grid md:grid-cols-2 gap-3">
                            {job.achievements.map(({ icon: Icon, text }, i) => (
                              <div
                                key={i}
                                className={`flex items-start space-x-3 p-3 rounded-lg ${isDarkMode ? "bg-slate-700/30" : "bg-gray-50"} hover:scale-105 transition-transform duration-200`}
                              >
                                <div
                                  className={`w-8 h-8 bg-gradient-to-r ${themeClasses.accent} rounded-lg flex items-center justify-center flex-shrink-0`}
                                >
                                  <Icon className="w-4 h-4 text-white" />
                                </div>
                                <span className={`text-sm ${themeClasses.textSecondary} leading-relaxed`}>{text}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                        {/* Technologies */}
                        <div>
                          <h4 className={`font-semibold ${themeClasses.text} mb-3`}>Technologies Used</h4>
                          <div className="flex flex-wrap gap-2">
                            {job.technologies.map((tech) => (
                              <Badge
                                key={tech}
                                variant="secondary"
                                className={`${isDarkMode ? "bg-slate-700 text-slate-300 hover:bg-slate-600" : "bg-blue-100 text-blue-800 hover:bg-blue-200"} hover:scale-105 transition-all duration-200 cursor-default`}
                              >
                                {tech}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      {/* Projects Section with Enhanced Dark Mode */}
      <section id="projects" className="py-20 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className={`text-4xl font-bold ${themeClasses.text} mb-4 relative inline-block`}>
              Featured Projects
              <span
                className={`absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r ${themeClasses.accent} transform scale-x-50 group-hover:scale-x-100 transition-transform`}
              ></span>
            </h2>
            <p className={`text-xl ${themeClasses.textMuted}`}>Some of my recent work</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Solar Saver Dashboard",
                description: "React-based solar energy dashboard with optimized build (Vite).",
                image: "/placeholder.svg?height=300&width=400&text=Solar+Saver+Dashboard",
                technologies: ["React.js", "Vite", "Tailwind CSS"],
                github: "https://github.com/Faizan-zia340/Solar-Saver-Dashboard", // Placeholder, update if specific link exists
                live: "#", // Placeholder for live link
                featured: true,
                stats: {
                  optimization: "High",
                  performance: "Fast",
                  design: "Modern",
                  usability: "Intuitive",
                },
              },
              {
                title: "SMIT-LMS Front-End",
                description: "Responsive course listings and sidebar in React.",
                image: "/placeholder.svg?height=300&width=400&text=SMIT-LMS+Front-End",
                technologies: ["React.js", "Tailwind CSS"],
                github: "https://github.com/Faizan-zia340/SMIT-LMS-Front-End", // Placeholder, update if specific link exists
                live: "#", // Placeholder for live link
                featured: false,
                stats: {
                  responsiveness: "Excellent",
                  components: "Modular",
                  ui: "Clean",
                  scalability: "Good",
                },
              },
              {
                title: "Budget Tracker",
                description: "Expense tracker with local storage and validation.",
                image: "/placeholder.svg?height=300&width=400&text=Budget+Tracker",
                technologies: ["JavaScript", "HTML", "CSS", "Local Storage"],
                github: "https://github.com/Faizan-zia340/Budget-Tracker", // Placeholder, update if specific link exists
                live: "#", // Placeholder for live link
                featured: false,
                stats: {
                  data: "Persistent",
                  validation: "Robust",
                  usability: "Simple",
                  functionality: "Core",
                },
              },
              {
                title: "Mini JavaScript Apps",
                description:
                  "Collection of small JavaScript applications: Stopwatch, clock, calculator, and timer using DOM and events.",
                image: "/placeholder.svg?height=300&width=400&text=Mini+JS+Apps",
                technologies: ["JavaScript", "HTML", "CSS", "DOM Manipulation"],
                github: "https://github.com/Faizan-zia340/Mini-JavaScript-Apps", // Placeholder, update if specific link exists
                live: "#", // Placeholder for live link
                featured: false,
                stats: {
                  interactivity: "High",
                  fundamentals: "Strong",
                  learning: "Practical",
                  variety: "Diverse",
                },
              },
            ].map((project, index) => (
              <Card
                key={index}
                className={`group ${themeClasses.card} hover:scale-105 transition-all duration-300 border-2 ${themeClasses.cardHover} overflow-hidden reveal-on-scroll`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-8">
                  <Image
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    width={400}
                    height={300}
                    className="rounded-xl w-full h-auto mb-4"
                  />
                  <h3 className={`text-xl font-bold ${themeClasses.text} mb-2`}>{project.title}</h3>
                  <p className={`text-sm ${themeClasses.textSecondary} mb-4`}>{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech) => (
                      <Badge
                        key={tech}
                        variant="secondary"
                        className={`${isDarkMode ? "bg-slate-700 text-slate-300 hover:bg-slate-600" : "bg-blue-100 text-blue-800 hover:bg-blue-200"} hover:scale-105 transition-all duration-200 cursor-default`}
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex items-center justify-between">
                    <Button variant="outline" size="sm" className={`${themeClasses.buttonOutline} group`}>
                      <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex items-center">
                        GitHub
                        <Github className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                      </a>
                    </Button>
                    <Button size="sm" className={themeClasses.button}>
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white flex items-center"
                      >
                        Live Demo
                        <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
      {/* Skills Section with Enhanced Dark Mode */}
      <section id="skills" className={`py-20 px-6 ${themeClasses.sectionBg}`}>
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className={`text-4xl font-bold ${themeClasses.text} mb-4 relative inline-block`}>
              Skills & Technologies
              <span
                className={`absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r ${themeClasses.accent} transform scale-x-50 group-hover:scale-x-100 transition-transform`}
              ></span>
            </h2>
            <p className={`text-xl ${themeClasses.textMuted}`}>Technologies I work with</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                category: "Frontend",
                skills: [
                  { name: "React.js", level: 90 },
                  { name: "Tailwind CSS", level: 95 },
                  { name: "Bootstrap", level: 85 },
                  { name: "Next.js", level: 70 }, // Basic
                  { name: "HTML5", level: 98 },
                  { name: "CSS3", level: 95 },
                ],
                icon: Code2,
                color: isDarkMode ? "from-purple-500 to-pink-500" : "from-blue-500 to-cyan-500",
              },
              {
                category: "Backend & Database",
                skills: [
                  { name: "Node.js", level: 88 },
                  { name: "Express.js", level: 85 },
                  { name: "Firebase", level: 80 },
                  { name: "MongoDB", level: 75 }, // Basic
                  { name: "Mongoose", level: 78 },
                  { name: "Oracle (Basic SQL)", level: 65 },
                ],
                icon: Briefcase,
                color: "from-green-500 to-emerald-500",
              },
              {
                category: "Tools",
                skills: [
                  { name: "Git", level: 92 },
                  { name: "GitHub", level: 90 },
                  { name: "VS Code", level: 95 },
                  { name: "Firebase Console", level: 80 },
                ],
                icon: Award, // Using Award for tools category
                color: "from-orange-500 to-red-500",
              },
            ].map(({ category, skills, icon: Icon, color }, index) => (
              <Card
                key={category}
                className={`${themeClasses.card} hover:scale-105 transition-all duration-300 border-2 ${themeClasses.cardHover} reveal-on-scroll`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardHeader className="text-center pb-4">
                  <div
                    className={`w-16 h-16 bg-gradient-to-r ${color} rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg transition-all duration-300`}
                  >
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <CardTitle className={`${themeClasses.text} text-xl`}>{category}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {skills.map(({ name, level }) => (
                      <div key={name} className="skill-bar">
                        <div className="flex justify-between items-center mb-2">
                          <span className={`text-sm font-medium ${themeClasses.textSecondary}`}>{name}</span>
                          <span className={`text-xs ${themeClasses.textMuted}`}>{level}%</span>
                        </div>
                        <div
                          className={`w-full h-2 ${isDarkMode ? "bg-slate-700" : "bg-gray-200"} rounded-full overflow-hidden`}
                        >
                          <div
                            className={`h-full bg-gradient-to-r ${color} rounded-full transition-all duration-1000 ease-out progress-bar`}
                            style={{ width: `${level}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
      {/* Contact Section with Enhanced Dark Mode */}
      <section id="contact" className="py-20 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className={`text-4xl font-bold ${themeClasses.text} mb-4 relative inline-block`}>
              Let's Work Together
              <span
                className={`absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r ${themeClasses.accent} transform scale-x-50 group-hover:scale-x-100 transition-transform`}
              ></span>
            </h2>
            <p className={`text-xl ${themeClasses.textMuted} max-w-2xl mx-auto`}>
              I'm always interested in new opportunities and exciting projects. Let's discuss how we can bring your
              ideas to life.
            </p>
          </div>
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
            <div className="space-y-8 reveal-on-scroll">
              <div>
                <h3 className={`text-2xl font-bold ${themeClasses.text} mb-6`}>Get in touch</h3>
                <div className="space-y-6">
                  {[
                    {
                      icon: Mail,
                      label: "Email",
                      value: "ziafaizan340@gmail.com",
                      href: "mailto:ziafaizan340@gmail.com",
                    },
                    { icon: Phone, label: "Phone", value: "+92 340 8730384", href: "tel:+923408730384" },
                    { icon: MapPin, label: "Location", value: "Karachi, Pakistan", href: "#" },
                    { icon: Globe, label: "Website", value: "yourwebsite.com", href: "https://yourwebsite.com" }, // Keep placeholder or remove if no website
                  ].map(({ icon: Icon, label, value, href }) => (
                    <a
                      key={label}
                      href={href}
                      className={`flex items-center space-x-4 p-4 rounded-lg ${isDarkMode ? "hover:bg-slate-800" : "hover:bg-gray-100"} transition-colors duration-200 group border border-transparent hover:${isDarkMode ? "border-purple-500" : "border-blue-500"}`}
                    >
                      <div
                        className={`w-12 h-12 ${isDarkMode ? "bg-slate-700" : "bg-blue-100"} rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg ${isDarkMode ? "shadow-purple-500/10 group-hover:shadow-purple-500/20" : "shadow-blue-500/20 group-hover:shadow-blue-500/40"}`}
                      >
                        <Icon className={`w-6 h-6 ${isDarkMode ? "text-purple-400" : "text-blue-600"}`} />
                      </div>
                      <div>
                        <p className={`font-medium ${themeClasses.text}`}>{label}</p>
                        <p className={themeClasses.textMuted}>{value}</p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
              <div className="flex space-x-6">
                {[
                  { icon: Github, href: "https://github.com/Faizan-zia340" },
                  { icon: Linkedin, href: "https://www.linkedin.com/in/faizan-zia-289541255/" }, // Keeping placeholder
                  { icon: Mail, href: "mailto:ziafaizan340@gmail.com" },
                ].map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-12 h-12 ${isDarkMode ? "bg-slate-700 hover:bg-slate-600" : "bg-gray-100 hover:bg-blue-100"} rounded-lg flex items-center justify-center transition-all duration-200 hover:scale-110 group shadow-lg hover:shadow-xl`}
                  >
                    <Icon className={`w-6 h-6 ${themeClasses.textMuted} group-hover:${themeClasses.accentText}`} />
                  </a>
                ))}
              </div>
            </div>
            <Card className={`${themeClasses.card} shadow-xl border-2 ${themeClasses.cardHover} reveal-on-scroll`}>
              <CardContent className="p-8">
                <form className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={`block text-sm font-medium ${themeClasses.text} mb-2`}>First Name</label>
                      <input
                        type="text"
                        className={`w-full px-4 py-3 border ${isDarkMode ? "border-slate-600 bg-slate-700 text-white focus:border-purple-500" : "border-gray-300 bg-white focus:border-blue-500"} rounded-lg focus:ring-2 focus:ring-opacity-50 transition-all duration-200`}
                        placeholder="John"
                      />
                    </div>
                    <div>
                      <label className={`block text-sm font-medium ${themeClasses.text} mb-2`}>Last Name</label>
                      <input
                        type="text"
                        className={`w-full px-4 py-3 border ${isDarkMode ? "border-slate-600 bg-slate-700 text-white focus:border-purple-500" : "border-gray-300 bg-white focus:border-blue-500"} rounded-lg focus:ring-2 focus:ring-opacity-50 transition-all duration-200`}
                        placeholder="Doe"
                      />
                    </div>
                  </div>
                  <div>
                    <label className={`block text-sm font-medium ${themeClasses.text} mb-2`}>Email</label>
                    <input
                      type="email"
                      className={`w-full px-4 py-3 border ${isDarkMode ? "border-slate-600 bg-slate-700 text-white focus:border-purple-500" : "border-gray-300 bg-white focus:border-blue-500"} rounded-lg focus:ring-2 focus:ring-opacity-50 transition-all duration-200`}
                      placeholder="john@example.com"
                    />
                  </div>
                  <div>
                    <label className={`block text-sm font-medium ${themeClasses.text} mb-2`}>Subject</label>
                    <input
                      type="text"
                      className={`w-full px-4 py-3 border ${isDarkMode ? "border-slate-600 bg-slate-700 text-white focus:border-purple-500" : "border-gray-300 bg-white focus:border-blue-500"} rounded-lg focus:ring-2 focus:ring-opacity-50 transition-all duration-200`}
                      placeholder="Project Discussion"
                    />
                  </div>
                  <div>
                    <label className={`block text-sm font-medium ${themeClasses.text} mb-2`}>Message</label>
                    <textarea
                      rows={5}
                      className={`w-full px-4 py-3 border ${isDarkMode ? "border-slate-600 bg-slate-700 text-white focus:border-purple-500" : "border-gray-300 bg-white focus:border-blue-500"} rounded-lg focus:ring-2 focus:ring-opacity-50 resize-none transition-all duration-200`}
                      placeholder="Tell me about your project..."
                    ></textarea>
                  </div>
                  <Button
                    className={`w-full ${themeClasses.button} text-white py-3 transition-all duration-300 hover:scale-105 group`}
                  >
                    Send Message
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
      {/* Footer with Enhanced Design */}
      <footer className={`${isDarkMode ? "bg-slate-900" : "bg-gray-900"} text-white py-12 px-6`}>
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="lg:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <div
                  className={`w-10 h-10 bg-gradient-to-r ${isDarkMode ? "from-purple-600 to-pink-600" : "from-blue-600 to-indigo-600"} rounded-lg flex items-center justify-center shadow-lg transition-all duration-300`}
                >
                  <Code2 className="w-5 h-5 text-white group-hover:scale-110 transition-transform" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">MUHAMMAD FAIZAN ZIA</h3>
                  <p className="text-gray-400">MERN STACK DEVELOPER</p>
                </div>
              </div>
              <p className="text-gray-400 leading-relaxed max-w-md mb-6">
                Creating exceptional digital experiences through clean code, innovative solutions, and user-centered
                design.
              </p>
              <div className="flex space-x-4">
                {[
                  { icon: Github, href: "https://github.com/Faizan-zia340" },
                  { icon: Linkedin, href: "https://www.linkedin.com/in/faizan-zia-289541255/" }, // Keeping placeholder
                  { icon: Mail, href: "mailto:ziafaizan340@gmail.com" },
                ].map(({ icon: Icon, href }, index) => (
                  <a
                    key={index}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-10 h-10 bg-gray-800 hover:bg-gradient-to-r hover:${isDarkMode ? "from-purple-600 hover:to-pink-600" : "from-blue-600 hover:to-indigo-600"} rounded-lg flex items-center justify-center transition-all duration-200 hover:scale-110 shadow-lg hover:shadow-xl`}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-lg">Quick Links</h4>
              <div className="space-y-2">
                {navigationItems.slice(1).map(({ id, label }) => (
                  <button
                    key={id}
                    onClick={() => scrollToSection(id)}
                    className="block text-gray-400 hover:text-white transition-colors duration-200 hover:translate-x-1 transform flex items-center group"
                  >
                    <ChevronRight className="w-4 h-4 mr-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {label}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-lg">Services</h4>
              <div className="space-y-2">
                {["Web Development", "Mobile Apps", "UI/UX Design", "Consulting", "Code Review"].map((service) => (
                  <p
                    key={service}
                    className="text-gray-400 hover:text-white transition-colors duration-200 hover:translate-x-1 transform flex items-center group"
                  >
                    <ChevronRight className="w-4 h-4 mr-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {service}
                  </p>
                ))}
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 mb-4 md:mb-0">
              &copy; 2024 Muhammad Faizan Zia. All rights reserved. Built with Next.js and Tailwind CSS.
            </p>
            <div className="flex space-x-6 text-sm text-gray-400">
              <a href="#" className="hover:text-white transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </footer>
      {/* Scroll to top button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={`fixed bottom-6 right-6 w-12 h-12 rounded-full bg-gradient-to-r ${themeClasses.accent} text-white flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-110 z-50 ${scrollY > 300 ? "opacity-100" : "opacity-0 pointer-events-none"} ${isDarkMode ? "shadow-purple-500/20 hover:shadow-purple-500/40" : "shadow-blue-500/20 hover:shadow-blue-500/40"}`}
      >
        <ArrowUpRight className="w-6 h-6" />
      </button>
    </div>
  )
}
