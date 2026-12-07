require("dotenv").config()
const express = require("express")
const cors = require("cors")

const contactRoutes = require("./routes/contact")

const app = express()

const allowedOrigins = (process.env.CORS_ORIGIN || "").split(",").map((s) => s.trim()).filter(Boolean)

if (!allowedOrigins.length) {
  // Falling back to "*" means any website can call this API — fine for local
  // testing, but set CORS_ORIGIN before deploying so only your own site can.
  console.warn("CORS_ORIGIN not set — allowing requests from any origin (*). Set it before deploying.")
}

app.use(
  cors({
    origin: allowedOrigins.length ? allowedOrigins : "*",
  })
)
app.use(express.json())

app.get("/api/health", (req, res) => res.json({ status: "ok" }))

app.use("/api/contact", contactRoutes)

app.use((req, res) => res.status(404).json({ error: "Not found" }))

// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error(err)
  res.status(500).json({ error: "Server error" })
})

const PORT = process.env.PORT || 5000
app.listen(PORT, () => console.log(`Server running on port ${PORT}`))
