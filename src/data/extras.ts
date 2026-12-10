export const reflections = [
  {
    heading: "Important skills developed",
    body: "During ITSY 2472, my biggest areas of growth were technical documentation and structured Incident Response. Through the XP Cyber Range reports and SOC simulations, I learned how to write clear, repeatable technical notes so teammates can understand my findings and replicate my steps in my absence. Participating in SOC Tier 1 and Tier 2 workflows, as well as the Crisis Decision Room, also deepened my grasp of incident handling. Above all, these exercises reinforced that effective incident response depends on making decisions based on verified facts rather than assumptions.",
  },
  {
    heading: "Challenges encountered and how I resolved them",
    body: "While I encountered several roadblocks this semester, the Malicious Mail Management exercise stood out the most. I initially expected a single quick fix to restore email scanning, but each layer of the Postfix, MailScanner, and ClamAV pipeline uncovered another misconfiguration. Through methodical inspection of the service statuses and configuration files, I traced the breakdown to a typo in /etc/postfix/header_checks (Recieved instead of Received) that kept Postfix from holding mail, alongside MailScanner.conf having MTA set to sendmail, Virus Scanners set to none, Scan Messages disabled, and the {Scanned} subject suffix rule misconfigured. After correcting each directive with sed, restarting the services, and monitoring /var/log/maillog in real time, I verified that incoming attachments were properly scanned and tagged with {Scanned} or {Virus?}.",
  },
  {
    heading: "How my understanding of cybersecurity has changed",
    body: "At the start of the semester, I viewed cybersecurity largely through the lens of following established best practices and checklists. Through hands-on labs, I realized that while standard procedures provide a baseline, critical thinking is what actually drives real security operations. Every alert requires gathering concrete facts before taking action; acting on assumptions without evidence is a recipe for disaster.",
  },
  {
    heading: "Areas I want to improve and career preparation",
    body: "Moving forward, I want to gain more hands-on incident handling experience so I can respond to live alerts with greater confidence. I also plan to deepen my understanding of networking and core protocols, since the shift to cloud environments makes network-level visibility critical for spotting threats. ITSY 2472 prepared me for entry-level roles by teaching me how to document technical evidence clearly and think critically about risk, which directly supports my interest in Security Awareness Training, GRC/Security Analysis, and IT Auditing.",
  },
];

// Only files that actually exist in public/docs/ are shown on the site.
export const documents = [
  { title: "ISACA AI Fundamentals Certificate (Nov 2026)", file: "isaca-ai-fundamentals.pdf" },
  { title: "ISACA IT Audit Fundamentals Certificate (Sept 2026)", file: "isaca-it-audit-fundamentals.pdf" },
  { title: "Google Cybersecurity Professional Certificate (Oct 2024)", file: "google-cybersecurity-cert.pdf" },
  { title: "XP Cyber Range: Malicious Mail Management (redacted report)", file: "Malicious_mail.pdf" },
  { title: "XP Cyber Range: Helpdesk Fun, User Workstation Nightmares (submission report)", file: "xp-helpdesk-workstation-report.pdf" },
  { title: "XP Cyber Range: Security Begins and Never Ends with Updates (submission report)", file: "xp-security-updates-report.pdf" },
  { title: "XP Cyber Range: Interns and HR on the Domain Controller (submission report)", file: "xp-interns-hr-domain-report.pdf" },
  { title: "XP Cyber Range: Strengthening System Security (submission report)", file: "xp-strengthening-security-report.pdf" },
];
