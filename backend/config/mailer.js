const nodemailer = require("nodemailer")

let transporter = null

function getTransporter() {
  if (transporter) return transporter

  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    return null
  }

  transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  })

  return transporter
}

// Sends the contact form message straight to NOTIFY_EMAIL (defaults to
// EMAIL_USER). This is the only delivery mechanism now — there's no
// database — so a failure here throws, and the route reports it as a
// failed submission rather than silently losing the message.
async function sendContactNotification(entry) {
  const t = getTransporter()
  if (!t) {
    throw new Error("Email is not configured (EMAIL_USER/EMAIL_PASS missing in .env)")
  }

  const to = process.env.NOTIFY_EMAIL || process.env.EMAIL_USER

  await t.sendMail({
    from: `"Portfolio Contact Form" <${process.env.EMAIL_USER}>`,
    to,
    replyTo: entry.email,
    subject: `New portfolio message: ${entry.subject || "No subject"}`,
    text: [
      `From: ${entry.firstName} ${entry.lastName || ""}`,
      `Email: ${entry.email}`,
      "",
      entry.message,
    ].join("\n"),
    html: `
      <p><strong>From:</strong> ${entry.firstName} ${entry.lastName || ""}</p>
      <p><strong>Email:</strong> ${entry.email}</p>
      <p><strong>Subject:</strong> ${entry.subject || "—"}</p>
      <p><strong>Message:</strong></p>
      <p>${String(entry.message).replace(/\n/g, "<br>")}</p>
    `,
  })
}

module.exports = { sendContactNotification }
