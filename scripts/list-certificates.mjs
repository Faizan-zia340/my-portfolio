// Maps certificate files in /public/certificates (by base name) to their
// file names, so the Certifications section can link to whatever you drop
// in there. Runs automatically before `npm run dev` and `npm run build`.
import { readdirSync, writeFileSync, mkdirSync, existsSync } from "node:fs"
import path from "node:path"

const dir = path.join(process.cwd(), "public", "certificates")
const out = path.join(process.cwd(), "src", "data", "certificate-files.json")
const map = {}

if (existsSync(dir)) {
  for (const f of readdirSync(dir)) {
    if (f.startsWith(".")) continue
    map[path.parse(f).name] = f
  }
}

mkdirSync(path.dirname(out), { recursive: true })
writeFileSync(out, JSON.stringify(map, null, 2) + "\n")
