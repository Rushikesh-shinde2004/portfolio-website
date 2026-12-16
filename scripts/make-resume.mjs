// Builds public/rushikesh-shinde-resume.pdf from the same facts as the site.
// No dependencies: a small PDF writer is enough for one page of Helvetica.
import { writeFileSync } from 'node:fs'

const PAGE_W = 595.28
const PAGE_H = 841.89
const MARGIN = 46
const WIDTH = PAGE_W - MARGIN * 2
const INK = '0.07 0.07 0.09'
const MUTED = '0.36 0.37 0.41'
const FAINT = '0.55 0.56 0.6'
const VIOLET = '0.42 0.24 0.72'

const ops = []
const esc = (value) => value.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)')
const y = (top) => PAGE_H - top

function text(x, top, size, font, value, color = INK, spacing = 0) {
  ops.push(
    `BT /${font} ${size} Tf ${color} rg ${spacing} Tc ${x.toFixed(2)} ${y(top).toFixed(2)} Td (${esc(value)}) Tj ET`,
  )
}

function rule(top, color = '0.86 0.86 0.88', width = WIDTH) {
  ops.push(`${color} RG 0.6 w ${MARGIN} ${y(top).toFixed(2)} m ${(MARGIN + width).toFixed(2)} ${y(top).toFixed(2)} l S`)
}

// Approximate Helvetica advance widths, which is plenty for wrapping our copy.
const narrow = new Set(['i', 'l', 'j', 't', 'f', 'r', 'I', '.', ',', ':', ';', "'", '|', '!'])
const wide = new Set(['m', 'w', 'M', 'W', '@', '%'])
function measure(value, size, bold) {
  let units = 0
  for (const char of value) {
    if (char === ' ') units += 0.28
    else if (narrow.has(char)) units += 0.3
    else if (wide.has(char)) units += 0.86
    else if (char >= 'A' && char <= 'Z') units += 0.68
    else if (char >= '0' && char <= '9') units += 0.56
    else units += 0.53
  }
  return units * size * (bold ? 1.04 : 1)
}

function wrap(value, size, maxWidth, bold = false) {
  const words = value.split(' ')
  const lines = []
  let line = ''
  for (const word of words) {
    const attempt = line ? `${line} ${word}` : word
    if (measure(attempt, size, bold) > maxWidth && line) {
      lines.push(line)
      line = word
    } else {
      line = attempt
    }
  }
  if (line) lines.push(line)
  return lines
}

function paragraph(value, top, { size = 9.2, leading = 12.6, bold = false, color = MUTED, x = MARGIN, width = WIDTH } = {}) {
  let cursor = top
  for (const line of wrap(value, size, width, bold)) {
    text(x, cursor, size, bold ? 'F2' : 'F1', line, color)
    cursor += leading
  }
  return cursor
}

function section(label, top) {
  text(MARGIN, top, 8.4, 'F2', label.toUpperCase(), VIOLET, 1.5)
  rule(top + 5)
  return top + 17
}

function bullet(value, top, { x = MARGIN, width = WIDTH, size = 8.8, leading = 11.8 } = {}) {
  text(x, top, size, 'F1', '-', FAINT)
  const lines = wrap(value, size, width - 12, false)
  let cursor = top
  for (const line of lines) {
    text(x + 12, cursor, size, 'F1', line, MUTED)
    cursor += leading
  }
  return cursor
}

/* ------------------------------------------------------------------ header */

let cursor = 46
text(MARGIN, cursor + 4, 23, 'F2', 'RUSHIKESH SHINDE', INK, -0.4)
text(MARGIN, cursor + 20, 9.4, 'F1', 'BBA (Computer Applications) Graduate / Cloud Computing & DevOps Enthusiast', MUTED)
text(MARGIN, cursor + 33, 8.2, 'F1', '+91 7038515896   |   Pune, Maharashtra, India   |   rushikeshshinde1028@gmail.com', MUTED)
text(MARGIN, cursor + 44.5, 8.2, 'F1', 'linkedin.com/in/rushikesh-shinde-34b867225   |   github.com/Rushikesh-shinde2004', MUTED)
text(MARGIN, cursor + 56, 8.2, 'F1', 'Portfolio: rushikesh-shinde-portfolio-v0ugt3.freebuff.site', VIOLET)
rule(cursor + 65, '0.42 0.24 0.72')

/* ----------------------------------------------------------------- summary */

cursor = section('Summary', 130)
cursor = paragraph(
  'BBA (Computer Applications) graduate with hands-on, self-driven experience in cloud computing, Linux systems, containerization and CI/CD automation. Combines a business and communication background with practical exposure to AWS, Docker, Jenkins and scripting through independent projects and certifications. Currently pursuing an MCA to deepen core computer-science fundamentals. Fast learner, comfortable picking up new tools and working with technical and non-technical stakeholders.',
  cursor,
  { width: WIDTH },
)

/* ------------------------------------------------------------------ skills */

cursor = section('Technical Skills', cursor + 12)
const skillRows = [
  ['Cloud & DevOps', 'AWS (EC2, S3, IAM, Security Groups, CloudWatch), Docker, Docker Compose, Jenkins, CI/CD, Linux, Shell Scripting'],
  ['Programming & Web', 'Python, C, C++, Java (coursework), JavaScript, HTML, CSS, PHP, SQL / MySQL'],
  ['Tools & Platforms', 'Git, GitHub, Computer Networking fundamentals, MS Office'],
]
for (const [label, value] of skillRows) {
  text(MARGIN, cursor, 8.8, 'F2', label, INK)
  const lines = wrap(value, 8.8, WIDTH - 108)
  let lineTop = cursor
  for (const line of lines) {
    text(MARGIN + 108, lineTop, 8.8, 'F1', line, MUTED)
    lineTop += 11.8
  }
  cursor = lineTop + 2.4
}

/* ---------------------------------------------------------------- projects */

cursor = section('Projects', cursor + 6)
const projectRows = [
  {
    title: 'Dockerized Multi-Container Web Application',
    stack: 'Docker, Docker Compose, PHP, MySQL',
    points: [
      'Containerized a PHP + MySQL application and configured container networking and persistent storage so data survived container restarts.',
      'Split the application and database into separate services, with credentials moved out of source into environment configuration.',
    ],
  },
  {
    title: 'AWS Cloud Infrastructure Lab',
    stack: 'AWS EC2, IAM, S3, CloudWatch',
    points: [
      'Deployed and configured EC2 instances, security groups and IAM roles; set up S3 storage and CloudWatch monitoring on the AWS Free Tier.',
      'Applied least-privilege access with an instance role scoped to a single bucket, plus alarms on sustained high CPU.',
    ],
  },
  {
    title: 'Jenkins CI/CD Pipeline Automation',
    stack: 'Jenkins, GitHub, Shell Scripting',
    points: [
      'Configured a local Jenkins server integrated with GitHub to simulate an automated build-test-deploy workflow.',
      'Wrote separate build, test and deploy stages with real exit codes, webhook triggers and console logging.',
    ],
  },
  {
    title: 'Personal Portfolio Website',
    stack: 'React, TypeScript, Three.js, PHP',
    points: [
      'Built a responsive personal portfolio with a PHP-based contact-form backend, later rebuilt in React and TypeScript with an interactive 3D hero; deployed on Cloudflare Workers.',
    ],
  },
]
for (const project of projectRows) {
  text(MARGIN, cursor, 9.4, 'F2', project.title, INK)
  const stackWidth = measure(project.stack, 7.8, false)
  text(MARGIN + WIDTH - stackWidth, cursor, 7.8, 'F1', project.stack, FAINT)
  cursor += 12.2
  for (const point of project.points) cursor = bullet(point, cursor, { width: WIDTH })
  cursor += 3
}

/* --------------------------------------------------------------- education */

cursor = section('Education', cursor + 3)
const educationRows = [
  {
    title: 'Master of Computer Applications (MCA)',
    place: 'Asma Institute of Management, Pune',
    period: 'In progress',
    detail: 'Admitted through DTE Maharashtra CAP. Focus on computer-science fundamentals alongside applied cloud and DevOps work.',
  },
  {
    title: 'Bachelor of Business Administration (Computer Applications)',
    place: 'New Arts, Commerce & Science College, Ahmednagar',
    period: 'Graduated 2026',
    detail:
      'CGPA 6.05/10. Relevant coursework: Computer Networks, Database Management Systems, Web Technologies, Software Engineering.',
  },
]
for (const entry of educationRows) {
  text(MARGIN, cursor, 9.2, 'F2', entry.title, INK)
  const periodWidth = measure(entry.period, 7.8, false)
  text(MARGIN + WIDTH - periodWidth, cursor, 7.8, 'F1', entry.period, VIOLET)
  cursor += 10.8
  text(MARGIN, cursor, 8.4, 'F1', entry.place, MUTED)
  cursor += 10.4
  cursor = paragraph(entry.detail, cursor, { size: 8.4, leading: 10.8 })
  cursor += 3
}

/* ---------------------------------------------------------- certifications */

cursor = section('Certifications & Self-Learning', cursor + 2)
for (const cert of [
  'AWS Cloud Practitioner Essentials - AWS Skill Builder (self-paced)',
  'Computer Networking Concepts - Cisco Networking Academy / self-study',
  'Linux, Docker & Jenkins Fundamentals - official documentation and hands-on labs',
  'Python Automation - self-paced learning and practice projects',
]) {
  cursor = bullet(cert, cursor, { size: 8.6, leading: 11.2 })
}

/* ------------------------------------------------------ strengths / extras */

cursor = section('Additional', cursor + 4)
text(MARGIN, cursor, 8.6, 'F2', 'Strengths', INK)
cursor = paragraph(
  'Quick learner, adaptable, problem-solving mindset, comfortable learning new tools, team- and customer-oriented.',
  cursor,
  { x: MARGIN + 74, width: WIDTH - 74, size: 8.5, leading: 11 },
)
text(MARGIN, cursor + 1.4, 8.6, 'F2', 'Languages', INK)
cursor = paragraph('English (Professional Working Proficiency), Hindi (Fluent), Marathi (Native).', cursor + 1.4, {
  x: MARGIN + 74,
  width: WIDTH - 74,
  size: 8.5,
  leading: 11,
})

rule(cursor + 12)
text(MARGIN, cursor + 24, 7.6, 'F1', 'Portfolio and project write-ups: rushikesh-shinde-portfolio-v0ugt3.freebuff.site', FAINT)

/* ------------------------------------------------------------------ writer */

const stream = ops.join('\n')
const objects = [
  '<< /Type /Catalog /Pages 2 0 R >>',
  '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
  `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE_W} ${PAGE_H}] /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> /Contents 4 0 R >>`,
  `<< /Length ${Buffer.byteLength(stream, 'latin1')} >>\nstream\n${stream}\nendstream`,
  '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>',
  '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>',
]

let pdf = '%PDF-1.4\n'
const offsets = [0]
objects.forEach((object, index) => {
  offsets.push(Buffer.byteLength(pdf, 'latin1'))
  pdf += `${index + 1} 0 obj\n${object}\nendobj\n`
})
const xref = Buffer.byteLength(pdf, 'latin1')
pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`
for (let i = 1; i <= objects.length; i += 1) {
  pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`
}
pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`

const target = new URL('../public/rushikesh-shinde-resume.pdf', import.meta.url)
writeFileSync(target, Buffer.from(pdf, 'latin1'))
console.log(`wrote ${target.pathname} (${Buffer.byteLength(pdf, 'latin1')} bytes, content height ~${Math.round(cursor)}pt)`)
