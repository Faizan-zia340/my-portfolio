"use client"

import { useEffect, useRef, useState } from "react"
import { motion, AnimatePresence, useScroll, useTransform, useReducedMotion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { Github, ArrowRight, Star, Box, Workflow, Cloud } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import ProjectModal from "@/components/project-modal"
import ProjectReviews from "@/components/project-reviews"

// Color tokens matching the site palette
const C = { node: "#3ECF8E", react: "#58C4DC", amber: "#E8B85C", muted: "#8B94A3", cde: "#A78BFA" }

const PROJECTS = [
  {
    category: "webdev",
    title: "Property Mesh",
    caseStudy: "property-mesh",
    description: "Canadian real estate platform where I work full stack with the team, across {pages} live landing pages for condo buildings and new homes.",
    image: "/images/property-mesh-preview.svg",
    technologies: ["Full Stack", "CMS", "Technical SEO", "Landing Pages"],
    live: "https://propertymesh.ca",
    featured: true,
    architecture: {
      nodes: [
        { id: "browser", label: "Browser", color: C.muted, position: [-3.6, 0, 0] },
        { id: "site", label: "Property Mesh Site", color: C.react, position: [-1.2, 0.4, 0] },
        { id: "condo", label: "Condo Building Pages", color: C.node, position: [1.6, 0.8, 0] },
        { id: "newhomes", label: "New Home Pages", color: C.amber, position: [1.6, -0.8, 0] },
      ],
      edges: [["browser", "site"], ["site", "condo"], ["site", "newhomes"]],
    },
  },
  {
    category: "webdev",
    title: "Penlix",
    caseStudy: "penlix",
    description: "AI content SaaS for generating, refining, organizing and exporting marketing content.",
    image: "/images/penlix-preview.svg",
    technologies: ["React.js", "Express.js", "MongoDB", "AI Generation", "RAG"],
    live: "https://penlix-ecru.vercel.app/",
    featured: true,
    architecture: {
      nodes: [
        { id: "browser", label: "Browser", color: C.muted, position: [-4.2, 0, 0] },
        { id: "react", label: "React Client", color: C.react, position: [-2.1, 0.7, 0] },
        { id: "api", label: "Express API", color: C.amber, position: [0, -0.5, 0] },
        { id: "rag", label: "RAG Retrieval", color: C.amber, position: [0, 1.3, 0.5] },
        { id: "ai", label: "AI Model", color: C.node, position: [2.2, 0.7, 0] },
        { id: "db", label: "MongoDB", color: C.node, position: [2.2, -0.9, 0] },
      ],
      edges: [["browser", "react"], ["react", "api"], ["api", "rag"], ["api", "ai"], ["api", "db"]],
    },
  },
  {
    category: "webdev",
    title: "KUCIP",
    caseStudy: "kucip",
    description: "Team project in progress on Karachi heat and where new trees should go first. My work is the frontend and the backend.",
    image: "/images/kucip-preview.svg",
    technologies: ["Frontend", "Backend", "Heat Mapping", "Team Project"],
    featured: true,
    architecture: {
      nodes: [
        { id: "heat", label: "Karachi Heat Data", color: C.amber, position: [-3.6, 0, 0] },
        { id: "team", label: "Team Data Work", color: C.muted, position: [-1.2, 0.5, 0] },
        { id: "backend", label: "Backend, My Work", color: C.node, position: [1.2, -0.3, 0] },
        { id: "frontend", label: "Frontend Map, My Work", color: C.react, position: [3.6, 0.3, 0] },
      ],
      edges: [["heat", "team"], ["team", "backend"], ["backend", "frontend"]],
    },
  },
  {
    category: "webdev",
    title: "E-Digi-Shop",
    description: "Online shop with cart, wishlist, checkout payment choices and an admin dashboard, backed by Firebase.",
    image: "/images/e-digi-shop-preview.svg",
    technologies: ["React.js", "Redux Toolkit", "Firebase", "Vite", "Tailwind CSS"],
    github: "https://github.com/Faizan-zia340/E-Digi-Shop",
    live: "https://e-digi-shop.vercel.app/",
    featured: false,
    architecture: {
      nodes: [
        { id: "browser", label: "Browser", color: C.muted, position: [-2.5, 0, 0] },
        { id: "ui", label: "React UI", color: C.react, position: [-0.5, 0.4, 0] },
        { id: "firebase", label: "Firebase SDK", color: C.amber, position: [1.2, -0.3, 0] },
        { id: "store", label: "Firestore + Auth", color: C.node, position: [3, 0.2, 0] },
      ],
      edges: [["browser", "ui"], ["ui", "firebase"], ["firebase", "store"]],
    },
  },
  {
    category: "webdev",
    title: "Qarz-e-Hasna",
    description: "Interest-free loan application platform for weddings, home construction, business and education.",
    image: "/images/qarz-e-hasna-preview.svg",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    github: "https://github.com/Faizan-zia340/Qarz-e-Hasna",
    live: "https://qarz-e-hasna.vercel.app/",
    featured: false,
    architecture: {
      nodes: [
        { id: "browser", label: "Browser", color: C.muted, position: [-2.5, 0, 0] },
        { id: "ui", label: "React UI", color: C.react, position: [-0.5, 0.4, 0] },
        { id: "form", label: "Loan Form", color: C.amber, position: [0.8, -0.5, 0] },
        { id: "api", label: "Express API", color: C.amber, position: [2.4, 0.5, 0] },
        { id: "db", label: "MongoDB", color: C.node, position: [4, -0.2, 0] },
      ],
      edges: [["browser", "ui"], ["ui", "form"], ["form", "api"], ["api", "db"]],
    },
  },

  {
    category: "webdev",
    title: "Blogging Web",
    caseStudy: "blogging-web",
    description: "Read everyone's posts without login, newest first. Write your own with login, with your name on every post, plus likes, comments, sharing and notifications.",
    image: "/images/blogging-web-preview.svg",
    technologies: ["JavaScript", "Firebase Auth", "Firestore"],
    github: "https://github.com/Faizan-zia340/blogging-web",
    live: "https://blogging-web-smoky.vercel.app/",
    featured: false,
    architecture: {
      nodes: [
        { id: "browser", label: "Browser", color: C.muted, position: [-3.6, 0, 0] },
        { id: "js", label: "JavaScript", color: C.amber, position: [-1.2, 0.4, 0] },
        { id: "auth", label: "Firebase Auth", color: C.react, position: [1.4, 0.8, 0] },
        { id: "db", label: "Firestore", color: C.node, position: [1.4, -0.8, 0] },
      ],
      edges: [["browser", "js"], ["js", "auth"], ["js", "db"]],
    },
  },
  {
    category: "webdev",
    title: "SMIT-LMS",
    caseStudy: "smit-lms",
    description: "Learning management system built with Ahad and Ghufran, with admin, teacher and student parts. I built the teacher part.",
    image: "/images/smit-lms-preview.svg",
    technologies: ["React", "JavaScript"],
    live: "https://smit-lms-ten.vercel.app",
    featured: false,
    architecture: {
      nodes: [
        { id: "browser", label: "Browser", color: C.muted, position: [-3.6, 0, 0] },
        { id: "app", label: "React App", color: C.react, position: [-1.2, 0.4, 0] },
        { id: "teacher", label: "Teacher Part, My Work", color: C.node, position: [1.6, 0.8, 0] },
        { id: "others", label: "Admin and Student Parts", color: C.amber, position: [1.6, -0.8, 0] },
      ],
      edges: [["browser", "app"], ["app", "teacher"], ["app", "others"]],
    },
  },
  // ---------- CDE (Cloud / Data Engineering) ----------
  {
    category: "cde",
    title: "Pakistan Weather Data Pipeline",
    image: "/images/cde/pakistan-weather-pipeline.png",
    description: "Serverless pipeline: OpenWeather API → S3 staging → Snowflake, scheduled by EventBridge.",
    technologies: ["AWS Lambda", "EventBridge", "S3", "Secrets Manager", "Snowflake", "Python"],
    featured: false,
    architecture: {
      nodes: [
        { id: "api", label: "OpenWeather API", color: C.muted, position: [-4, 0, 0] },
        { id: "eventbridge", label: "EventBridge (Cron)", color: C.amber, position: [-2, 0.7, 0] },
        { id: "lambda", label: "Lambda (Python)", color: C.amber, position: [0, -0.4, 0] },
        { id: "secrets", label: "Secrets Manager", color: C.muted, position: [0, 1.3, 0.6] },
        { id: "s3", label: "S3 (Raw Staging)", color: C.node, position: [2, 0.3, 0] },
        { id: "snowflake", label: "Snowflake DW", color: C.node, position: [4, 0, 0] },
      ],
      edges: [["api", "eventbridge"], ["eventbridge", "lambda"], ["lambda", "secrets"], ["lambda", "s3"], ["s3", "snowflake"]],
    },
  },
  {
    category: "cde",
    title: "Kafka Stock Market Pipeline",
    image: "/images/cde/kafka-stock-market-pipeline.png",
    description: "Real-time stock data streamed through Kafka into an S3 data lake, cataloged and queried with Glue + Athena.",
    technologies: ["Apache Kafka", "AWS EC2", "S3", "Glue", "Athena", "Python"],
    github: "https://github.com/Faizan-zia340/kafka-stock-market-pipeline",
    featured: false,
    architecture: {
      nodes: [
        { id: "source", label: "Stock Data Source", color: C.muted, position: [-4, 0, 0] },
        { id: "producer", label: "Kafka Producer", color: C.react, position: [-2.2, 0.6, 0] },
        { id: "broker", label: "Kafka Broker (EC2)", color: C.amber, position: [-0.4, -0.4, 0] },
        { id: "consumer", label: "Kafka Consumer", color: C.react, position: [1.4, 0.5, 0] },
        { id: "s3", label: "S3 Data Lake", color: C.node, position: [3, 0, 0] },
        { id: "query", label: "Glue + Athena", color: C.node, position: [4.6, 0.5, 0.3] },
      ],
      edges: [["source", "producer"], ["producer", "broker"], ["broker", "consumer"], ["consumer", "s3"], ["s3", "query"]],
    },
  },
  {
    category: "cde",
    title: "AWS Glue + Redshift ETL Pipeline",
    caseStudy: "aws-glue-redshift-etl",
    image: "/images/cde/aws-glue-redshift-etl.png",
    description: "Step Functions-orchestrated ETL: raw S3 CSVs transformed by Glue, loaded to Redshift, visualized in QuickSight.",
    technologies: ["AWS Glue", "Redshift Serverless", "Step Functions", "S3", "QuickSight", "SNS"],
    github: "https://github.com/Faizan-zia340/aws-glue-redshift-etl-pipeline",
    featured: false,
    architecture: {
      nodes: [
        { id: "s3raw", label: "S3 (Raw CSV)", color: C.muted, position: [-4, 0, 0] },
        { id: "stepfn", label: "Step Functions", color: C.amber, position: [-2, 0.7, 0] },
        { id: "glue", label: "Glue ETL Job", color: C.amber, position: [0, -0.3, 0] },
        { id: "redshift", label: "Redshift Serverless", color: C.node, position: [2, 0.4, 0] },
        { id: "s3out", label: "S3 (Processed)", color: C.node, position: [3.8, -0.2, 0] },
        { id: "quicksight", label: "QuickSight", color: C.react, position: [5.4, 0.5, 0.3] },
      ],
      edges: [["s3raw", "stepfn"], ["stepfn", "glue"], ["glue", "redshift"], ["redshift", "s3out"], ["s3out", "quicksight"]],
    },
  },
  {
    category: "cde",
    title: "Weather ETL Pipeline (Airflow + Docker)",
    image: "/images/cde/weather-airflow-pipeline.png",
    description: "Dockerized Apache Airflow DAG: extract, transform, load and report on daily weather across 4 cities.",
    technologies: ["Apache Airflow", "Docker", "Pandas", "SQLite", "Python"],
    github: "https://github.com/Faizan-zia340/weather-airflow-pipeline",
    featured: false,
    architecture: {
      nodes: [
        { id: "api", label: "Open-Meteo API", color: C.muted, position: [-3.6, 0, 0] },
        { id: "extract", label: "Airflow: Extract", color: C.react, position: [-1.8, 0.6, 0] },
        { id: "transform", label: "Airflow: Transform", color: C.amber, position: [0, -0.3, 0] },
        { id: "load", label: "Airflow: Load (SQLite)", color: C.node, position: [1.8, 0.5, 0] },
        { id: "report", label: "Airflow: Report", color: C.node, position: [3.6, 0, 0] },
      ],
      edges: [["api", "extract"], ["extract", "transform"], ["transform", "load"], ["load", "report"]],
    },
  },
  {
    category: "cde",
    title: "Snowflake SCD with Streams & Tasks",
    caseStudy: "snowflake-scd",
    image: "/images/cde/snowflake-scd.png",
    description: "CDC pipeline using Apache NiFi and Snowpipe to maintain Slowly Changing Dimensions in Snowflake.",
    technologies: ["Snowflake", "Apache NiFi", "AWS EC2", "S3", "Docker", "SQL"],
    github: "https://github.com/Faizan-zia340/snowflake-scd-data-warehousing",
    featured: false,
    architecture: {
      nodes: [
        { id: "ec2", label: "EC2 (Faker Gen)", color: C.muted, position: [-4, 0, 0] },
        { id: "nifi", label: "Apache NiFi", color: C.react, position: [-2.2, 0.6, 0] },
        { id: "s3", label: "S3 Bucket", color: C.amber, position: [-0.4, -0.4, 0] },
        { id: "snowpipe", label: "Snowpipe", color: C.amber, position: [1.4, 0.5, 0] },
        { id: "staging", label: "Staging Table", color: C.node, position: [3, 0, 0.4] },
        { id: "task", label: "Task: MERGE (CDC)", color: C.node, position: [3, -1, -0.4] },
        { id: "stream", label: "Stream + SCD Table", color: C.node, position: [4.8, 0.3, 0] },
      ],
      edges: [["ec2", "nifi"], ["nifi", "s3"], ["s3", "snowpipe"], ["snowpipe", "staging"], ["staging", "task"], ["task", "stream"]],
    },
  },
  {
    category: "cde",
    title: "On-Premise IoT Data Migration to AWS",
    image: "/images/cde/on-premise-iot-migration.png",
    description: "AWS CDK (Python) stack provisioning a VPC, EC2-hosted PostgreSQL server and S3 bucket to migrate on-premise IoT data to the cloud.",
    technologies: ["AWS CDK", "Python", "AWS EC2", "AWS S3", "AWS VPC", "PostgreSQL"],
    github: "https://github.com/Faizan-zia340/On-Premise-IoT-Data-Migration-to-AWS-Clo...",
    featured: false,
    architecture: {
      nodes: [
        { id: "iot", label: "On-Prem IoT Data", color: C.muted, position: [-3.6, 0, 0] },
        { id: "cdk", label: "AWS CDK (IaC)", color: C.amber, position: [-1.6, 0.9, 0] },
        { id: "vpc", label: "VPC", color: C.amber, position: [-1.6, -0.4, 0] },
        { id: "ec2", label: "EC2 (PostgreSQL)", color: C.cde, position: [0.8, 0, 0] },
        { id: "s3", label: "S3 Bucket", color: C.cde, position: [3, 0, 0] },
      ],
      edges: [["iot", "vpc"], ["cdk", "vpc"], ["vpc", "ec2"], ["ec2", "s3"]],
    },
  },
  {
    category: "cde",
    title: "Currency Exchange Rate Pipeline",
    image: "/images/cde/currency-exchange-pipeline.png",
    description: "Serverless ETL pipeline fetching live currency exchange rates into Snowflake, scheduled by EventBridge.",
    technologies: ["AWS Lambda", "EventBridge", "S3", "Secrets Manager", "Snowflake", "Python"],
    github: "https://github.com/Faizan-zia340/snowflake-s3-lambda-eventbridge-rule",
    featured: false,
    architecture: {
      nodes: [
        { id: "api", label: "Open Exchange Rates API", color: C.muted, position: [-4, 0, 0] },
        { id: "eventbridge", label: "EventBridge (Schedule)", color: C.amber, position: [-2, 0.7, 0] },
        { id: "lambda", label: "AWS Lambda", color: C.amber, position: [0, -0.3, 0] },
        { id: "secrets", label: "Secrets Manager", color: C.muted, position: [0, 1.3, 0.6] },
        { id: "s3", label: "S3 (Raw JSON)", color: C.cde, position: [2, 0.3, 0] },
        { id: "snowflake", label: "Snowflake", color: C.cde, position: [4, 0, 0] },
      ],
      edges: [["api", "eventbridge"], ["eventbridge", "lambda"], ["lambda", "secrets"], ["lambda", "s3"], ["s3", "snowflake"]],
    },
  },
]

// Add a tab here when a new track lands, for example Blockchain.
const TABS = [
  { id: "webdev", label: "Web Dev" },
  { id: "cde", label: "CDE" },
]

function TiltCard({ project, index, onOpen, pages }) {
  const cardRef = useRef(null)
  const imageRef = useRef(null)
  const reduceMotion = useReducedMotion()
  // Portal zoom on every project card: scrolling into the card zooms
  // its image. The image starts inset inside its frame, so the zoom
  // grows it to fill the frame without cropping the edges.
  const { scrollYProgress } = useScroll({
    target: imageRef,
    offset: ["start 0.95", "center 0.55"],
  })
  const portalScale = useTransform(scrollYProgress, [0, 1], [1, 1.24])
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const isCde = project.category === "cde"
  const description = project.description.replace(
    "{pages} ",
    pages ? `${pages.toLocaleString("en-US")} ` : ""
  )
  // If the image file isn't in /public yet, fall back to the icon placeholder.
  const [imgFailed, setImgFailed] = useState(false)
  const showImage = project.image && !imgFailed

  const handleMouseMove = (e) => {
    const el = cardRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({ x: py * -8, y: px * 8 })
  }

  const resetTilt = () => setTilt({ x: 0, y: 0 })

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.35, delay: (index % 3) * 0.06 }}
      style={{ perspective: 1000 }}
      className="h-full"
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={resetTilt}
        className="h-full"
        style={{
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transition: "transform 0.15s ease-out",
        }}
      >
        <Card className="group bg-surface border-line hover:border-amber/40 glow-hover overflow-hidden h-full">
          <CardContent className="p-6 flex flex-col h-full">
            <button
              onClick={() => onOpen({ ...project, description })}
              className="relative rounded-lg overflow-hidden mb-4 border border-line w-full block cursor-pointer"
              aria-label={`View ${project.title} architecture`}
            >
              {showImage && isCde ? (
                <div ref={imageRef} className="relative w-full aspect-[2/1] bg-surface-2 overflow-hidden">
                  <motion.div
                    className={reduceMotion ? "absolute inset-0" : "absolute inset-[10%]"}
                    style={!reduceMotion ? { scale: portalScale } : undefined}
                  >
                    <Image
                      src={project.image}
                      alt={`${project.title} pipeline diagram`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-contain p-1"
                      onError={() => setImgFailed(true)}
                    />
                  </motion.div>
                </div>
              ) : showImage ? (
                <div ref={imageRef} className="relative w-full aspect-video bg-surface-2 overflow-hidden">
                  <motion.div
                    className={reduceMotion ? "absolute inset-0" : "absolute inset-[10%]"}
                    style={!reduceMotion ? { scale: portalScale } : undefined}
                  >
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-contain"
                      onError={() => setImgFailed(true)}
                    />
                  </motion.div>
                </div>
              ) : (
                <div className="w-full aspect-[4/3] flex items-center justify-center bg-surface-2">
                  {(() => {
                    const Icon = project.icon || Workflow
                    return <Icon className="w-12 h-12 text-amber/60" />
                  })()}
                </div>
              )}
              <div className="absolute inset-0 bg-void/0 group-hover:bg-void/20 transition-colors flex items-end justify-end p-2">
                <span className="opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-2 text-xs font-display text-ink bg-surface/90 px-3 py-1.5 rounded-full border border-line">
                  <Box className="w-3.5 h-3.5 text-amber" />
                  {isCde ? "View pipeline" : "View architecture"}
                </span>
              </div>
              {project.featured && (
                <span className="absolute top-2 right-2 flex items-center gap-1 bg-void/80 backdrop-blur px-2 py-1 rounded text-xs font-display text-amber">
                  <Star className="w-3 h-3 fill-amber" /> featured
                </span>
              )}
              {isCde && (
                <span className="absolute top-2 left-2 flex items-center gap-1 bg-void/80 backdrop-blur px-2 py-1 rounded text-xs font-display text-react">
                  <Cloud className="w-3 h-3" /> CDE
                </span>
              )}
            </button>
            <h3 className="font-display font-semibold text-ink mb-2">{project.title}</h3>
            <p className="text-sm text-ink-muted mb-4 leading-relaxed">{description}</p>
            {project.caseStudy && (
              <Link
                href={`/projects/${project.caseStudy}`}
                className="inline-flex items-center gap-1 text-xs font-display text-amber hover:underline -mt-2 mb-4"
              >
                Read case study <ArrowRight className="w-3 h-3" />
              </Link>
            )}
            <div className="flex flex-wrap gap-2 mb-5">
              {project.technologies.map((tech) => (
                <Badge
                  key={tech}
                  variant="secondary"
                  className="bg-surface-2 text-ink-muted border border-line font-display text-[11px] font-normal"
                >
                  {tech}
                </Badge>
              ))}
            </div>
            <div className="flex items-center justify-between gap-3 mt-auto">
              {project.github && (
                <Button asChild variant="outline" size="sm" className="border-line text-ink-muted hover:text-ink hover:bg-surface-2 flex-1 group/btn">
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center">
                    <Github className="w-4 h-4 mr-2" />
                    Code
                  </a>
                </Button>
              )}
              {isCde ? (
                <Button
                  onClick={() => onOpen({ ...project, description })}
                  size="sm"
                  className="bg-amber text-void hover:bg-amber/90 flex-1 group/btn"
                >
                  Pipeline
                  <Workflow className="w-4 h-4 ml-2 group-hover/btn:rotate-12 transition-transform" />
                </Button>
              ) : project.live ? (
                <Button asChild size="sm" className="bg-amber text-void hover:bg-amber/90 flex-1 group/btn">
                  <a href={project.live} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center">
                    Live
                    <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                  </a>
                </Button>
              ) : (
                <Button
                  onClick={() => onOpen({ ...project, description })}
                  size="sm"
                  className="bg-amber text-void hover:bg-amber/90 flex-1 group/btn"
                >
                  Architecture
                  <Workflow className="w-4 h-4 ml-2 group-hover/btn:rotate-12 transition-transform" />
                </Button>
              )}
            </div>
            <ProjectReviews project={project} />
          </CardContent>
        </Card>
      </div>
    </motion.div>
  )
}

export default function Projects() {
  const [activeProject, setActiveProject] = useState(null)
  const [tab, setTab] = useState(TABS[0].id)
  const [pages, setPages] = useState(null)

  useEffect(() => {
    fetch("/api/property-mesh-pages")
      .then((r) => r.json())
      .then((d) => {
        if (d.live && Number.isInteger(d.pages) && d.pages > 0) setPages(d.pages)
      })
      .catch(() => {})
  }, [])

  const filtered = PROJECTS.filter((p) => p.category === tab)

  return (
    <section id="projects" className="py-24 px-6">
      <div className="container mx-auto">
        <div className="mb-12 max-w-2xl">
          <p className="font-display text-xs text-amber mb-3 section-eyebrow">03 / projects</p>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-ink mb-4">
            Things I&apos;ve shipped
          </h2>
          <p className="text-ink-muted text-lg leading-relaxed">
            Web apps with live demos, and cloud data pipelines with flow diagrams.
          </p>
        </div>

        <div className="flex gap-2 mb-10" role="tablist" aria-label="Project categories">
          {TABS.map(({ id, label }) => (
            <button
              key={id}
              role="tab"
              aria-selected={tab === id}
              onClick={() => setTab(id)}
              className={`px-4 py-2 rounded-md text-sm font-display transition-colors ${
                tab === id ? "bg-amber text-void font-semibold" : "bg-surface-2 text-ink-muted hover:text-ink border border-line"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, index) => (
              <TiltCard key={project.title} project={project} index={index} onOpen={setActiveProject} pages={pages} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {activeProject && (
        <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
      )}
    </section>
  )
}
