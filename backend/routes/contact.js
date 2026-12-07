const express = require("express")
const rateLimit = require("express-rate-limit")
const { sendContactNotification } = require("../config/mailer")

const router = express.Router()

const contactLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 10,
  message: { error: "Too many messages sent. Please try again later." },
})

// POST /api/contact — public. Validates the message and emails it to you
// via Nodemailer. Nothing is stored in a database; the email itself is
// the record.
router.post("/", contactLimiter, async (req, res) => {
  const { firstName, lastName, email, subject, message } = req.body
  if (!firstName || !email || !message) {
    return res.status(400).json({ error: "First name, email and message are required" })
  }

  try {
    await sendContactNotification({ firstName, lastName, email, subject, message })
    res.status(201).json({ success: true })
  } catch (err) {
    res.status(500).json({ error: "Could not send your message. Please try again." })
  }
})

module.exports = router
