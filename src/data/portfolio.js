export const profile = {
  name: "Prathamesh Shingade",
  firstName: "Prathamesh",
  monogram: "brainaic",
  role: "Cybersecurity | Red Teaming & Penetration Testing",
  shortRole: "RED TEAM // PENTEST",
  status: "Open to cybersecurity internships",
  city: "Navi Mumbai",
  country: "India",
  timezone: "Asia/Kolkata",
  utcOffset: "UTC +05:30",
  coordinates: "19.03°N, 73.03°E",

  headlines: ["Breaking systems to secure them", "Red teaming & penetration testing"],
  marquee: "RED TEAMING • PENETRATION TESTING • VULNERABILITY ASSESSMENT",

  valueProp:
    "Third-year Computer Engineering student building offensive security tools in Python. Every scan, alert and report is calculated before the first command runs.",
  heroTags: ["PYTHON", "LINUX", "OSINT"],

  signatureQuote: {
    text: "Every defense rests on an assumption. I simply find the one that is wrong.",
    credit: "PRATHAMESH SHINGADE // DEV NOTES // ED.26",
  },

  spec: [
    { label: "NAME", value: "PRATHAMESH SHINGADE" },
    { label: "BASE", value: "INDIA / IST" },
    { label: "STACK", value: "PYTHON · BASH · LINUX" },
    { label: "STYLE", value: "RED TEAM" },
  ],

  images: {
    hero: "/assets/img/emerging.png",
    about: "/assets/img/rebderr.png",
    contact: "/assets/img/sitting.png",
    techCalm: "/assets/img/pose.png",
    techSmirk: "/assets/img/pfp.png",
  },
};

export const about = {
  issueTag: "ISSUE #04 // ORIGIN STORY",
  bio:
    "I’m Prathamesh Shingade, a third-year Computer Engineering student in Navi Mumbai focused on red teaming and penetration testing. I spent six months as a Linux Administrator Intern running servers in a production environment, which gave me a ground-level view of how real systems are configured and secured. Since then I’ve built offensive security tools in Python: a real-time SSH brute-force detector that blocks attackers automatically, and ReconKit, a modular reconnaissance and OSINT framework. I keep sharpening my skills on TryHackMe, where I’m ranked in the top 8%.",
  stats: [
    { value: "6 MO", label: "LINUX ADMIN", sub: "PRODUCTION SERVERS" },
    { value: "TOP 8%", label: "TRYHACKME", sub: "SILVER LEAGUE" },
    { value: "INDIA // IST", label: "BASED IN", sub: "UTC +05:30" },
  ],
};

export const quotes = [
  {
    text: "Admiration is the emotion furthest from understanding.",
    sub: "So I enumerate before I assume: every host, every port, every header.",
    image: "/assets/img/pfp.png",
  },
  {
    text: "Every defense rests on an assumption.",
    sub: "Red teaming is finding the one that’s wrong and reporting it before someone else does.",
    image: "/assets/img/pose.png",
  },
  {
    text: "A log line is a confession.",
    sub: "Detection is half of security. Log Sentinel reads auth.log so attackers can’t stay quiet.",
    image: "/assets/img/sword.png",
  },
];

export const education = [
  {
    period: "Expected 2028",
    degree: "B.E. in Computer Engineering",
    institution: "Saraswati College of Engineering, Kharghar, Navi Mumbai",
    score: "CGPA 7.78",
  },
  {
    period: "February 2024",
    degree: "Higher Secondary Certificate (HSC, Class XII)",
    institution: "St. Joseph High School & Jr. College, Kalamboli",
    score: "75.83%",
  },
  {
    period: "March 2022",
    degree: "Secondary School Certificate (SSC, Class X)",
    institution: "St. Joseph High School & Jr. College, Kalamboli",
    score: "77.20%",
  },
];

export const certifications = [
  {
    name: "Google — Foundations of Cybersecurity (Coursera)",
    issuer: "Google / Coursera",
    date: "Nov 2, 2025",
    status: "Completed",
    verifyUrl: "https://coursera.org/verify/3P17J3GXCRQJ",
    file: "/assets/certs/Coursera 3P17J3GXCRQJ.pdf",
    fileType: "pdf",
  },
  {
    name: "Advanced Cybersecurity Concepts Bootcamp",
    issuer: "DSCI & Kyndryl Foundation",
    date: "Nov 2026",
    status: "Completed",
    file: "/assets/certs/dsci-bootcamp.jpg",
    fileType: "image",
  },
  {
    name: "DevOps & Modern Infrastructure Workshop",
    issuer: "CoreXtech IT Services Pvt. Ltd.",
    date: "Aug 3, 2025",
    status: "Completed",
    file: "/assets/certs/corextech-devops.pdf",
    fileType: "pdf",
  },
  {
    name: "RHCSA (Red Hat Certified System Administrator)",
    status: "In progress",
  },
  {
    name: "CEH (Certified Ethical Hacker)",
    status: "Planned",
  },
];

export const experience = [
  {
    index: "01",
    type: "work",
    dates: "May 2025 – Oct 2025",
    role: "Linux Administrator Intern",
    org: "CoreXtech IT Services Pvt. Ltd.",
    orgNote: "Remote Internship",
    summary:
      "Configured, maintained and troubleshot Linux servers in a production environment. Managed LAMP stacks, MySQL permissions/backups, and server security hardening.",
    bullets: [
      "Managed and optimized Linux-based systems in production, ensuring reliable operations.",
      "Performed LAMP (Linux, Apache, MySQL, PHP) stack setup and configuration for web applications.",
      "Implemented security updates, protocols, and user permission hardening across server environments.",
      "Handled MySQL database backups, queries, and website deployment/performance tuning.",
    ],
    badges: ["LINUX", "LAMP STACK", "MYSQL", "HARDENING"],
    certFile: "/assets/certs/corextech-internship.pdf",
    certType: "pdf",
  },
  {
    index: "02",
    type: "practice",
    dates: "Oct 2024 – Present",
    role: "Hands-on Security Practice",
    org: "TryHackMe",
    orgNote: "Labs & Practice",
    summary:
      "Top 8% ranking, Silver league, 16-day best streak and 561 learning activity events in the past year.",
    bullets: [],
    badges: ["TOP 8%", "SILVER LEAGUE", "16-DAY STREAK", "561 EVENTS"],
    link: "https://tryhackme.com/p/Brainaic",
  },
];

export const projects = [
  {
    id: "log-sentinel",
    index: "01",
    title: "Linux Log Sentinel",
    subtitle: "SSH Brute-Force Detector & Auto-Blocker",
    category: "DETECTION & DEFENSE",
    year: "2026",
    summary:
      "Monitors /var/log/auth.log in real time, detects SSH brute-force attacks via regex, logs SIEM JSON alerts, and blocks offending IPs automatically via iptables/UFW.",
    bullets: [
      "Python and Bash daemon parsing /var/log/auth.log in real time with configurable threshold and ban duration.",
      "Supports IP whitelisting (e.g., 10.0.0.1) and automatic iptables rule insertion + timed auto-unblock recovery.",
      "Writes structured SIEM-ready JSON alerts (alerts.json) with @timestamp, source_ip, target_user, and action_taken.",
      "Tested end-to-end against simulated SSH brute-force attacks on Kali Linux.",
    ],
    stack: ["Python", "Bash", "Regex", "iptables/UFW", "JSON SIEM"],
    github: "https://github.com/brainaicwowo/Linux-Log-Sentinel",
    live: null,
    preview: {
      type: "screenshot",
      image: "/assets/projects/sentinel-3.png",
      command: "sudo python3 sentinel.py",
      gallery: [
        { src: "/assets/projects/sentinel-1.png", caption: "01 // Startup & IP Whitelist Configuration" },
        { src: "/assets/projects/sentinel-2.png", caption: "02 // Live SSH Brute-Force Detection & iptables Drop" },
        { src: "/assets/projects/sentinel-3.png", caption: "03 // 30s Ban Timer Expiry & Auto-Unblock" },
        { src: "/assets/projects/sentinel-4.png", caption: "04 // Structured SIEM Alert Output (alerts.json)" },
      ],
    },
  },
  {
    id: "reconkit",
    index: "02",
    title: "ReconKit",
    subtitle: "Modular Web Recon & OSINT Framework",
    category: "RECON & OSINT",
    year: "2026",
    summary:
      "A plugin-based, CLI-driven reconnaissance framework covering DNS, passive & brute-force subdomains, port scanning, SSL/TLS inspection, directory fuzzing, and OSINT.",
    bullets: [
      "Drop-in modules inherit from BaseModule and are orchestrated by a central ReconEngine.",
      "DNS enumeration (A, AAAA, MX, NS, TXT), passive subdomain discovery via crt.sh, and concurrent wordlist bruteforcing.",
      "Concurrent TCP port scanning with banner grabbing, SSL/TLS certificate inspection, HTTP probing, and directory fuzzing.",
      "WHOIS & email OSINT harvesting with Rich CLI summary tables and JSON, CSV, and self-contained HTML report exports.",
    ],
    stack: ["Python", "DNS", "TLS/SSL", "OSINT", "Rich CLI"],
    github: "https://github.com/brainaicwowo/reconkit",
    live: null,
    preview: {
      type: "screenshot",
      image: "/assets/projects/reconkit-cli.jpeg",
      command: "reconkit -d vulnweb.com -m all --out reports/demo",
      reportHtml: "/assets/reports/reconkit-demo.html",
      reportJson: "/assets/reports/reconkit-demo.json",
      gallery: [
        { src: "/assets/projects/reconkit-cli.jpeg", caption: "01 // Full Module Execution & Rich Summary Table" },
      ],
    },
  },
];

export const techIntro =
  "Click any tool in the arsenal above. I will reveal how Prathamesh orchestrates it in practice.";

export const skillGroups = [
  {
    index: "01",
    title: "Programming",
    accent: "reiatsu",
    skills: [
      { name: "Python", line: "Both of Prathamesh’s security tools are written in Python: one watches logs, the other maps targets. Everything he automates starts here." },
      { name: "Bash", line: "The glue on the Linux side. Log Sentinel pairs Bash with Python to watch authentication logs and react." },
      { name: "C", line: "Low-level fundamentals. Understanding C is how you understand why so many vulnerabilities exist." },
      { name: "C++", line: "Part of his computer engineering foundation, alongside C." },
    ],
  },
  {
    index: "02",
    title: "Offensive Security",
    accent: "kyoka",
    skills: [
      { name: "Penetration Testing Fundamentals", line: "The methodology: scope, enumerate, test, report. He practises it in lab environments before touching anything real." },
      { name: "Reconnaissance & Enumeration", line: "ReconKit exists for this: DNS records, subdomains from certificate logs, open ports, services and TLS details. Know the target before you touch it." },
      { name: "OSINT", line: "ReconKit harvests WHOIS and email data from public sources. Most of what a target hides is already public." },
    ],
  },
  {
    index: "03",
    title: "Linux & Defense",
    accent: "deep",
    skills: [
      { name: "Linux Security", line: "Six months of production server administration taught him permissions, services and hardening from the defender’s side." },
      { name: "Log Analysis", line: "Log Sentinel parses auth.log in real time and spots brute-force patterns with regex. Attackers are rarely quiet." },
      { name: "Basic Incident Response", line: "Detect, record the malicious IP, block it through iptables or UFW. Log Sentinel automates that first response." },
      { name: "iptables / UFW", line: "The firewall layer Log Sentinel uses to block offending IPs automatically." },
    ],
  },
  {
    index: "04",
    title: "Tools & Labs",
    accent: "reiatsu",
    skills: [
      { name: "Burp Suite", line: "His tool for intercepting and inspecting web traffic while practising web application testing." },
      { name: "Metasploit Framework", line: "The framework for exploitation practice in lab environments." },
      { name: "Nmap", line: "Port and service discovery. ReconKit’s own concurrent scanner follows the same principles." },
      { name: "Wireshark", line: "Packet-level truth. When logs and tools disagree, the packets decide." },
      { name: "Git", line: "Every project lives in version control on GitHub." },
      { name: "VirtualBox", line: "His isolated lab: break things safely, then rebuild them." },
      { name: "VS Code", line: "Where the code gets written." },
    ],
  },
];

export const audio = {
  voiceYokoso: "/assets/audio/yokoso.mp3",
};

export const intro = {
  label: "ISSUE #00 // SOUL SOCIETY GATE",
  cta: "Enter Soul Society",
  ctaMuted: "Enter muted",
  videoSrc: "/assets/video/intro.mp4",
};

export const links = {
  email: "prathameshshingade2094@gmail.com",
  github: "https://github.com/brainaicwowo",
  linkedin: "https://linkedin.com/in/prathameshshingade",
  tryhackme: "https://tryhackme.com/p/Brainaic",
  resume: "/resume.pdf",
};

export const contact = {
  headline: "Let’s secure something calculated.",
  formTitle: "DIRECT TRANSMISSION // LAS NOCHES",
  projectTypes: ["Internship", "Security Project", "CTF / Collab", "Other"],
  submitLabel: "Transmit brief",
  successToast: "Transmission received. Everything is proceeding according to plan.",
  bubble: "Have an opportunity in mind? Leave the brief on the left. Everything is already proceeding according to plan.",
  formEndpoint: "",
};

export const footer = {
  copyright: "© 2026 PRATHAMESH SHINGADE. ALL RIGHTS RESERVED",
  made: "DESIGNED & ENGINEERED IN INDIA",
};