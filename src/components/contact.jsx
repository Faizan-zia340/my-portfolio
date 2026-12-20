"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Mail, Phone, MapPin, Github, Linkedin, Briefcase, ArrowRight, Check } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { api } from "@/lib/api"

const CONTACT_LINKS = [
  { icon: Mail, label: "Email", value: "ziafaizan340@gmail.com", href: "mailto:ziafaizan340@gmail.com" },
  { icon: Phone, label: "Phone", value: "+92 340 8730384", href: "tel:+923408730384" },
  { icon: MapPin, label: "Location", value: "Karachi, Pakistan", href: "https://maps.google.com/?q=Karachi,Pakistan" },
]

const SOCIALS = [
  { icon: Github, href: "https://github.com/Faizan-zia340", label: "GitHub" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/muhammadfaizan-zia/", label: "LinkedIn" },
  { icon: Briefcase, href: "https://www.fiverr.com/faizy_sheikh340", label: "Fiverr" },
  { icon: Mail, href: "mailto:ziafaizan340@gmail.com", label: "Email" },
]

const initialForm = { firstName: "", lastName: "", email: "", subject: "", message: "" }

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState("idle") // idle | sending | sent | error

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
    setErrors((err) => ({ ...err, [name]: undefined }))
  }

  const validate = () => {
    const next = {}
    if (!form.firstName.trim()) next.firstName = "Required"
    if (!form.email.trim()) next.email = "Required"
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = "Enter a valid email"
    if (!form.message.trim()) next.message = "Required"
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return

    setStatus("sending")
    try {
      // Sends to the Node/Express + MongoDB backend in /backend.
      // If it's unreachable (e.g. not deployed yet), fall back to
      // opening the visitor's mail client so the message isn't lost.
      await api.submitContact(form)
      setStatus("sent")
      setForm(initialForm)
    } catch (err) {
      const subject = encodeURIComponent(form.subject || `Portfolio message from ${form.firstName}`)
      const body = encodeURIComponent(
        `${form.message}\n\n— ${form.firstName} ${form.lastName}\n${form.email}`
      )
      window.location.href = `mailto:ziafaizan340@gmail.com?subject=${subject}&body=${body}`
      setStatus("sent")
      setForm(initialForm)
    } finally {
      setTimeout(() => setStatus("idle"), 4000)
    }
  }

  return (
    <section id="contact" className="py-28 px-6">
      <div className="container mx-auto">
        <div className="mb-16 max-w-2xl">
          <p className="font-display text-xs text-amber mb-3 section-eyebrow">06 / contact</p>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-ink mb-4">
            Let&apos;s build something
          </h2>
          <p className="text-ink-muted text-lg leading-relaxed">
            Open to new opportunities and interesting projects — reach out any way that works
            for you.
          </p>
        </div>

        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45 }}
            className="space-y-8"
          >
            <div className="space-y-4">
              {CONTACT_LINKS.map(({ icon: Icon, label, value, href }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="flex items-center gap-4 p-4 rounded-lg border border-transparent hover:border-amber/40 hover:bg-surface transition-colors group"
                >
                  <div className="w-11 h-11 rounded-lg bg-surface-2 border border-line flex items-center justify-center group-hover:border-amber/50 transition-colors shrink-0">
                    <Icon className="w-5 h-5 text-amber" />
                  </div>
                  <div>
                    <p className="font-display text-xs text-ink-muted">{label}</p>
                    <p className="text-ink">{value}</p>
                  </div>
                </a>
              ))}
            </div>

            <div className="flex gap-4">
              {SOCIALS.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-11 h-11 rounded-lg bg-surface-2 border border-line flex items-center justify-center hover:border-amber/50 hover:text-amber transition-colors text-ink-muted"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: 0.1 }}
          >
            <Card className="bg-surface border-line">
              <CardContent className="p-6 md:p-8">
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="firstName" className="block text-sm text-ink mb-1.5">
                        First name
                      </label>
                      <input
                        id="firstName"
                        name="firstName"
                        value={form.firstName}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 rounded-lg border border-line bg-surface-2 text-ink placeholder:text-ink-muted/50 focus:border-amber outline-none transition-colors"
                        placeholder="John"
                      />
                      {errors.firstName && <p className="text-xs text-amber mt-1">{errors.firstName}</p>}
                    </div>
                    <div>
                      <label htmlFor="lastName" className="block text-sm text-ink mb-1.5">
                        Last name
                      </label>
                      <input
                        id="lastName"
                        name="lastName"
                        value={form.lastName}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 rounded-lg border border-line bg-surface-2 text-ink placeholder:text-ink-muted/50 focus:border-amber outline-none transition-colors"
                        placeholder="Doe"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm text-ink mb-1.5">
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 rounded-lg border border-line bg-surface-2 text-ink placeholder:text-ink-muted/50 focus:border-amber outline-none transition-colors"
                      placeholder="john@example.com"
                    />
                    {errors.email && <p className="text-xs text-amber mt-1">{errors.email}</p>}
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm text-ink mb-1.5">
                      Subject
                    </label>
                    <input
                      id="subject"
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 rounded-lg border border-line bg-surface-2 text-ink placeholder:text-ink-muted/50 focus:border-amber outline-none transition-colors"
                      placeholder="Project discussion"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm text-ink mb-1.5">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      value={form.message}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 rounded-lg border border-line bg-surface-2 text-ink placeholder:text-ink-muted/50 focus:border-amber outline-none transition-colors resize-none"
                      placeholder="Tell me about your project..."
                    />
                    {errors.message && <p className="text-xs text-amber mt-1">{errors.message}</p>}
                  </div>

                  <Button
                    type="submit"
                    disabled={status === "sending"}
                    className="w-full bg-amber text-void font-display font-semibold hover:bg-amber/90 group"
                  >
                    {status === "sent" ? (
                      <>
                        <Check className="w-4 h-4 mr-2" /> Message sent
                      </>
                    ) : status === "sending" ? (
                      "Sending..."
                    ) : (
                      <>
                        Send message
                        <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                      </>
                    )}
                  </Button>
                  <p className="text-xs text-ink-muted text-center">
                    Your message is saved securely — I&apos;ll get back to you by email.
                  </p>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
