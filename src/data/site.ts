// Everything on this site comes from here. Update this file, not the pages.

export const site = {
  name: 'Rushikesh Shinde',
  fullName: 'Rushikesh Ganesh Shinde',
  role: 'Cloud Computing & DevOps',
  headline: 'Building digital experiences that matter.',
  subtitle: 'Aspiring Software Developer | Cloud & DevOps Enthusiast',
  intro:
    'I build, containerise and ship web systems — then automate the path from a commit to a running service. Currently deepening the computer-science fundamentals behind the cloud tools I use every day, and looking for a team where I can own real infrastructure.',
  resume: '/rushikesh-shinde-resume.pdf',
  location: 'Pune, Maharashtra, India',
  timezone: 'Asia/Kolkata',
  email: 'rushikeshshinde1028@gmail.com',
  phone: '+91 7038515896',
  phoneHref: '+917038515896',
  status: 'Open to Cloud, DevOps and Linux roles',
  summary:
    'BBA (Computer Applications) graduate building hands-on depth in cloud infrastructure and automation. I containerise applications, deploy them on AWS, and automate the path between a commit and a running service.',
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/rushikesh-shinde-34b867225', handle: 'rushikesh-shinde' },
    { label: 'GitHub', href: 'https://github.com/Rushikesh-shinde2004', handle: 'Rushikesh-shinde2004' },
  ],
  facts: [
    { label: 'Based in', value: 'Pune, Maharashtra' },
    { label: 'Focus', value: 'AWS · Docker · Jenkins' },
    { label: 'Education', value: 'BBA (CA) 2026 · MCA in progress' },
    { label: 'Looking for', value: 'Full-time, Cloud / DevOps' },
  ],
}

export const profile = {
  paragraphs: [
    'I came to infrastructure through a business degree, which turned out to be useful. I learned to explain technical systems to people who do not want to read a terminal — and then spent my own time learning to read the terminal anyway.',
    'Rather than wait for a role to teach me, I built the labs myself: a PHP and MySQL application split into separate containers with a network and a volume that survive a restart, an AWS environment of EC2, IAM, S3 and CloudWatch built and torn down on the free tier, and a Jenkins pipeline that builds and deploys on every push to GitHub.',
    'I am now completing an MCA to put the computer-science fundamentals — networks, operating systems, databases — underneath the tools I already use every day. I learn quickly, I document what I break, and I am comfortable being the least experienced person in a room if it means I leave less so.',
  ],
  looking: [
    'Cloud support or junior DevOps roles where Linux, AWS and CI/CD are the daily work.',
    'Teams that will hand me real infrastructure and review my pull requests.',
    'Pune, hybrid or remote. Available immediately alongside my MCA coursework.',
  ],
  strengths: [
    'Quick to pick up unfamiliar tools',
    'Comfortable across technical and non-technical audiences',
    'Methodical troubleshooting on Linux',
    'Documents what I build',
    'Business background: cost, ownership and timelines',
  ],
}

export const stack = [
  {
    title: 'Cloud & DevOps',
    note: 'Where I spend most of my time',
    items: [
      { name: 'AWS', detail: 'EC2, S3, IAM, security groups, CloudWatch' },
      { name: 'Docker', detail: 'Images, containers, Compose, volumes, bridge networks' },
      { name: 'Jenkins', detail: 'Pipelines, GitHub integration, shell build steps' },
      { name: 'Linux', detail: 'Shell scripting, users, permissions, services, logs' },
    ],
  },
  {
    title: 'Programming & web',
    note: 'Enough to build and debug the thing',
    items: [
      { name: 'Python', detail: 'Scripting and automation practice' },
      { name: 'SQL / MySQL', detail: 'Schema design, queries, backups' },
      { name: 'JavaScript', detail: 'Front-end behaviour and DOM' },
      { name: 'HTML · CSS', detail: 'Responsive layout, accessible markup' },
      { name: 'PHP', detail: 'Server-side forms and database access' },
      { name: 'C · C++', detail: 'Coursework fundamentals' },
    ],
  },
  {
    title: 'Tools & foundations',
    note: 'The unglamorous layer',
    items: [
      { name: 'Git · GitHub', detail: 'Branching, pull requests, webhooks' },
      { name: 'Docker Compose', detail: 'Multi-service local environments' },
      { name: 'Networking', detail: 'TCP/IP, DNS, subnets, ports, firewalls' },
      { name: 'MS Office', detail: 'Documentation and reporting' },
    ],
  },
]

export interface Project {
  slug: string
  index: string
  title: string
  kind: string
  year: string
  stack: string[]
  summary: string
  highlights: string[]
  body: string[]
  decisions: { title: string; detail: string }[]
  learned: string
  thumb: string
  repo?: string
  link?: string
  linkLabel?: string
}

export const projects: Project[] = [
  {
    slug: 'dockerized-web-app',
    thumb: '/work/docker.jpg',
    index: '01',
    title: 'Dockerized multi-container web application',
    kind: 'Containers & data persistence',
    year: '2025',
    stack: ['Docker', 'Docker Compose', 'PHP', 'MySQL', 'Linux'],
    summary:
      'A PHP and MySQL application taken from a single machine and split into separate services, with the database kept on a volume so a container restart does not lose data.',
    highlights: [
      'Separated the application and database into distinct containers defined in one Compose file.',
      'Configured a bridge network so the app reaches MySQL by service name instead of a hardcoded IP.',
      'Mounted a named volume for the MySQL data directory and verified persistence across restarts.',
      'Moved credentials out of source and into environment configuration.',
    ],
    body: [
      'The starting point was the usual setup: PHP installed on the host, MySQL installed on the host, and a database that lived in a directory nobody thought about until it disappeared. The goal was to make the whole application reproducible from one command and to prove that the database could survive the kind of restart that normally eats it.',
      'The application and the database became two services in a single Compose file. Docker’s bridge network gave them private name resolution, so the PHP service connects to the hostname "mysql" rather than an IP address that changes every time the container is recreated. The database data directory is a named volume rather than a container layer, which is the difference between a restart and data loss.',
      'The final check was deliberately destructive: bring the stack down, bring it back up, and confirm the rows are still there. They were. That one test taught me more about how containers handle state than any tutorial did.',
    ],
    decisions: [
      { title: 'Two services, not one image', detail: 'Keeping the database separate means it can be upgraded, backed up or replaced without rebuilding the application image.' },
      { title: 'Named volume over bind mount', detail: 'A named volume is managed by Docker, survives container removal, and behaves the same on any machine that runs the stack.' },
      { title: 'Service-name resolution', detail: 'On a user-defined bridge network Docker runs an internal DNS server, so containers find each other by service name. Hardcoded IPs break on every recreate.' },
      { title: 'Configuration by environment', detail: 'Database host, name, user and password come from environment variables so the same images run locally and anywhere else.' },
    ],
    learned:
      'Containers are stateless by default, and that is the feature, not the bug. Deciding explicitly which directories hold state is now the first question I ask of any containerised service.',
  },
  {
    slug: 'aws-infrastructure',
    thumb: '/work/aws.jpg',
    index: '02',
    title: 'AWS cloud infrastructure lab',
    kind: 'Compute, identity, storage & monitoring',
    year: '2025',
    stack: ['AWS EC2', 'IAM', 'S3', 'CloudWatch', 'Security Groups'],
    summary:
      'A working AWS environment built from the console on the free tier: a Linux server reachable only through the ports it needs, least-privilege access, object storage, and metrics and alarms on the instance.',
    highlights: [
      'Launched and configured an EC2 Linux instance, including key pair, storage and bootstrapping.',
      'Wrote security group rules that expose SSH and HTTP only, to specific sources.',
      'Created an IAM role and policy scoped to a single S3 bucket instead of using broad access keys.',
      'Enabled CloudWatch metrics for CPU and network, with an alarm on sustained high CPU.',
    ],
    body: [
      'This lab existed to answer a specific question: what does it actually take to run a server in the cloud responsibly? The answer turned out to be less about launching the instance and more about everything around it — who can reach it, what it is allowed to talk to, and how anyone would notice if it fell over.',
      'The instance itself is unremarkable. The interesting work was the perimeter: security group rules limited to the ports a web server needs, an IAM role attached to the instance so the application can write to one S3 bucket and nothing else, and CloudWatch metrics with an alarm so a problem is a notification rather than a surprise bill.',
      'Building it on the free tier kept a second lesson in view: cloud resources cost money while they exist. Tearing the environment down properly at the end was part of the exercise, not an afterthought.',
    ],
    decisions: [
      { title: 'IAM role on the instance', detail: 'A role issues temporary credentials automatically. No long-lived access keys to leak, rotate or accidentally commit.' },
      { title: 'Least privilege from the start', detail: 'The policy grants actions on one bucket rather than a wildcard, which is the habit that matters once a real account is involved.' },
      { title: 'Alarms, not just dashboards', detail: 'A dashboard nobody opens is decoration. A CloudWatch alarm on sustained CPU turns an unknown into an email.' },
      { title: 'Cost as a design constraint', detail: 'Free tier limits, right-sized instances and a written teardown checklist keep the lab affordable and repeatable.' },
    ],
    learned:
      'On AWS, the default is public and the default is expensive. Both are fixed with the same discipline: decide deliberately what exists, who can reach it, and what it costs to leave running.',
  },
  {
    slug: 'jenkins-pipeline',
    thumb: '/work/jenkins.jpg',
    index: '03',
    title: 'Jenkins CI/CD pipeline automation',
    kind: 'Build, test, deploy',
    year: '2025',
    stack: ['Jenkins', 'GitHub', 'Shell scripting', 'Linux', 'Docker'],
    summary:
      'A local Jenkins server wired to a GitHub repository so that a push triggers the full build, test and deploy sequence without a human in the middle.',
    highlights: [
      'Installed and configured Jenkins on Linux, including plugins, tools and a dedicated build user.',
      'Connected the repository with a deploy key and a webhook so pushes start the job automatically.',
      'Wrote a pipeline with separate build, test and deploy stages and shell steps that fail loudly.',
      'Added console logging and build status so every run is traceable to a commit.',
    ],
    body: [
      'The most useful thing about this project was the failure. The pipeline ran green on the first manual build, then broke the moment it was triggered by a real push — because the environment Jenkins saw was not the environment I had been testing in. Fixing that was the whole point.',
      'The job has three stages. Build prepares the application and its dependencies. Test runs the checks and stops the pipeline if any of them fail. Deploy only runs if both passed, and it reports its exit status rather than continuing regardless. A red build now means something specific.',
      'GitHub is connected with a deploy key and a webhook; the shell steps run as a dedicated user with the permissions it needs and no more. The pipeline is deliberately plain — I wanted to understand each stage before letting a tool generate them for me.',
    ],
    decisions: [
      { title: 'Stages that can fail', detail: 'Each stage returns a real exit code. A pipeline that continues after a failed test is worse than no pipeline.' },
      { title: 'Webhook over polling', detail: 'GitHub notifies Jenkins on push, so builds start immediately instead of on a polling delay.' },
      { title: 'A dedicated build user', detail: 'Jenkins runs as its own Linux user with a limited path and permission set, which contains the damage from a bad build script.' },
      { title: 'Logs first', detail: 'Console output and per-build status make a failure a two-minute investigation instead of a guess.' },
    ],
    learned:
      'Automation does not remove work, it moves it earlier. Every problem I had was a problem I could have caught before pushing if I had been honest about the differences between my machine and the build environment.',
  },
  {
    slug: 'portfolio',
    thumb: '/work/portfolio.jpg',
    index: '04',
    title: 'This portfolio',
    kind: 'Front-end build & deployment',
    year: '2026',
    stack: ['HTML', 'CSS', 'JavaScript', 'PHP', 'Python', 'React', 'TypeScript'],
    summary:
      'The site you are reading: originally a responsive HTML, CSS and JavaScript build with a PHP contact backend, now rebuilt in React and TypeScript and deployed to Cloudflare’s edge.',
    highlights: [
      'Designed and built a responsive layout with no UI framework dependency.',
      'Built the original version’s PHP contact form backend.',
      'Rebuilt the front end in React and TypeScript with a small, typed content model.',
      'Deployed as a Cloudflare Worker serving static assets from the edge.',
      'Wrote a Python build script that audits the content and generates the metrics shown on the home page.',
    ],
    body: [
      'The first version of this site was written by hand in HTML, CSS and JavaScript, with a PHP script handling the contact form. It was a useful exercise in understanding what a framework does for you, because for a while I was doing all of it myself.',
      'This version keeps the same editorial approach — typography, rules, numbered sections — but moves the content into a single typed data file so the pages cannot drift out of sync with each other. The build is Vite; the output is a Worker.',
      'Python enters at build time. scripts/site_audit.py reads the data file before Vite runs, checks every project, skill and file for gaps, counts the content, and writes the numbers shown under the hero. If a check fails, the build stops before anything is deployed.',
    ],
    decisions: [
      { title: 'Content in one file', detail: 'Every project, skill and credential lives in a typed data module. Adding a project is one object, not three pages of markup.' },
      { title: 'Type-checked at build time', detail: 'TypeScript catches the broken links and missing fields that plain JavaScript only reveals in production.' },
      { title: 'Edge-deployed static output', detail: 'The whole site is static assets served by a Worker, so there is no server to patch and no cold start to explain.' },
      { title: 'Python as a build check', detail: 'A standard-library-only script runs before Vite. It fails the build on missing content or a missing file and writes one JSON file the page imports, so the numbers on screen are never typed by hand.' },
    ],
    learned:
      'A portfolio is a product with one user and a very short attention span. Clarity beats cleverness, and the fastest way to lose a recruiter is a page that makes them work to find your email.',
  },
]

export const bySlug = (slug: string) => projects.find((project) => project.slug === slug)

export const certifications = [
  { title: 'AWS Cloud Practitioner Essentials', source: 'AWS Skill Builder, self-paced', year: '2025' },
  { title: 'Computer Networking Concepts', source: 'Cisco Networking Academy / self-study', year: '2025' },
  { title: 'Linux, Docker & Jenkins Fundamentals', source: 'Official documentation and hands-on labs', year: '2025' },
  { title: 'Python Automation', source: 'Self-paced learning and practice projects', year: '2024' },
]

export const education = [
  {
    period: 'In progress',
    title: 'Master of Computer Applications (MCA)',
    place: 'Asma Institute of Management, Pune',
    detail: 'Admitted through DTE Maharashtra CAP. Focus on computer-science fundamentals alongside the tools I use daily.',
  },
  {
    period: 'Graduated 2026',
    title: 'BBA (Computer Applications)',
    place: 'New Arts, Commerce & Science College, Ahmednagar',
    detail: 'CGPA 6.05 / 10. Coursework: computer networks, database management systems, web technologies, software engineering.',
  },
]

export const languages = [
  { name: 'English', level: 'Professional working proficiency' },
  { name: 'Hindi', level: 'Fluent' },
  { name: 'Marathi', level: 'Native' },
]

export const nav = [
  { href: '/#about', label: 'About' },
  { href: '/#skills', label: 'Skills' },
  { href: '/#work', label: 'Work' },
  { href: '/#process', label: 'Process' },
  { href: '/#education', label: 'Education' },
  { href: '/#contact', label: 'Contact' },
]

export interface Skill {
  name: string
  category: string
  note: string
  where: string
}

export const skills: Skill[] = [
  { name: 'Python', category: 'Programming', note: 'Scripting, automation tasks and small utilities.', where: 'Labs' },
  { name: 'C / C++', category: 'Programming', note: 'Program logic, memory and data structures.', where: 'Coursework' },
  { name: 'Java', category: 'Programming', note: 'Object-oriented fundamentals and core syntax.', where: 'Coursework' },
  { name: 'JavaScript', category: 'Web', note: 'DOM, events and browser behaviour.', where: 'Daily' },
  { name: 'HTML / CSS', category: 'Web', note: 'Responsive layout and accessible markup.', where: 'Daily' },
  { name: 'SQL / MySQL', category: 'Data', note: 'Schema design, joins, queries and backups.', where: 'Labs' },
  { name: 'Linux', category: 'Systems', note: 'Shell, users, permissions, services and logs.', where: 'Daily' },
  { name: 'Networking', category: 'Systems', note: 'TCP/IP, DNS, subnets, ports and firewalls.', where: 'Coursework' },
  { name: 'Git / GitHub', category: 'Workflow', note: 'Branching, pull requests and webhooks.', where: 'Daily' },
  { name: 'AWS', category: 'Cloud', note: 'EC2, S3, IAM, security groups and CloudWatch.', where: 'Labs' },
  { name: 'Docker', category: 'Cloud', note: 'Images, Compose, volumes and bridge networks.', where: 'Labs' },
  { name: 'Jenkins', category: 'Cloud', note: 'Pipelines, GitHub triggers and build stages.', where: 'Labs' },
]
