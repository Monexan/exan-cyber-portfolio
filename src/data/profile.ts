export const profile = {
  academic: {
    college: "Houston City College",
    degree: "Associate of Applied Science (AAS) in Computer Systems Networking (Cybersecurity)",
    classification: "Sophomore (final semester)",
    graduation: "December 2026 (Highest Honors)",
    priorDegree: "Bachelor of Science in Economics, Université d'État d'Haïti",
  },

  intro: [
    "I am an early-career IT and cybersecurity professional graduating with Highest Honors in December 2026 with an Associate of Applied Science (AAS) in Computer Systems Networking (Cybersecurity) from Houston City College. I have earned Dean's List recognition across multiple semesters and I am a member of Phi Theta Kappa. Alongside my technical studies, I hold a Bachelor of Science in Economics from Université d'État d'Haïti and bring over 10 years of professional experience in operations management, internal controls, training facilitation, and stakeholder engagement.",
    "My hands-on technical background spans Windows and Linux system administration, network design and troubleshooting, vulnerability assessment, SIEM log analysis, and end-user AV/IT technical support. Certified in ISACA AI Fundamentals, ISACA IT Audit Fundamentals, and Google Cybersecurity, I combine practical defensive security operations with strong governance, risk, and compliance (GRC) discipline.",
  ],

  goals:
    "I am targeting entry-level roles in Cybersecurity Analysis, Junior SOC Operations, IT Audit / GRC Analysis, and IT/Technical Support where I can protect enterprise systems, monitor threats, and strengthen operational controls. In the short term, I aim to apply my hands-on lab experience in SIEM monitoring, endpoint hardening, and technical troubleshooting to support a security operations or IT governance team. Long term, I plan to grow into a senior security governance, risk, and compliance (GRC) or IT audit specialist bridging technical defense with organizational resilience.",

  roleModel: {
    name: "Steve Jobs",
    title: "Co-founder and Former CEO of Apple",
    quote: "You can’t connect the dots looking forward; you can only connect them looking backwards.",
    source: "Stanford Commencement Speech, 2005",
    why: "When I heard Steve Jobs say this, I realized that the road to success is rarely straight. You may feel lost at times, and that is okay because you cannot see what the future holds for you. His words remind me to stay confident, trusting that once the storm passes, I will see how every step led me to where I wanted to go.",
  },

  // Optional "Background" section: renders only if it has content.
  organizations: [
    { name: "Phi Theta Kappa Honor Society", detail: "Houston City College" },
    { name: "Society of Eagle Ambassadors", detail: "Houston City College" },
    {
      name: "Toastmasters International",
      detail: "Club Officer: President, VP of Education, Secretary (13+ years of leadership, governance, speech contest administration, and mentoring)",
    },
    { name: "Mont-Organisé Forum de Développement (MFD) & MOSSODEV", detail: "" },
  ],

  experience: [
    {
      role: "Administrative & Technical Support Assistant to the President",
      org: "Houston City College",
      dates: "Nov 2025 – Present",
      summary: "Delivered AV/IT infrastructure troubleshooting for executive operations and facilitated hands-on Microsoft 365/Office staff training.",
    },
    {
      role: "Associate Consultant / Field Coordinator",
      org: "United Nations Development Programme (UNDP)",
      dates: "Oct 2023 – Jun 2024",
      summary: "Facilitated 5 training workshops for 40+ business leaders and conducted technical risk assessments for 20 micro-enterprises and 5 associations.",
    },
    {
      role: "Business Manager",
      org: "ARKAD",
      dates: "Mar 2019 – Feb 2023",
      summary: "Administered a $50K operating budget, drove $120K in revenue, and established market risk analysis and inventory auditing procedures.",
    },
    {
      role: "Operations Manager (IT & Business Operations)",
      org: "Action et Coopération en Développement (ACOD)",
      dates: "",
      summary: "Managed a $300K operational budget, implemented internal control frameworks and SOPs for 100% audit readiness, and oversaw device lifecycle management.",
    },
    {
      role: "Associate Consultant (Ex-Post Project Evaluation)",
      org: "CEHPAPE",
      dates: "",
      summary: "Executed compliance and performance evaluations, stakeholder audit interviews, and risk remediation reporting.",
    },
  ],

  education: [
    {
      degree: "Associate of Applied Science (AAS) in Computer Systems Networking (Cybersecurity)",
      school: "Houston City College, Houston, TX",
      date: "December 2026",
      note: "Dean's List (Spring 2025, Fall 2025, Spring 2026); Phi Theta Kappa",
    },
    {
      degree: "Bachelor of Science in Economics",
      school: "Université d'État d'Haïti, Port-au-Prince, Haiti",
      date: "",
      note: "",
    },
  ],

  skills: {
    tools: [
      "Windows 10/11", "Linux CLI", "Cisco Packet Tracer", "VirtualBox / VMware",
      "SIEM platforms (Splunk / log analysis)", "Cyber Skyline / NCL", "XP Cyber Range",
      "Microsoft 365 & Office", "Python (basic)", "SQL (basic)", "KoboCollect",
    ],
    technical: [
      "Security monitoring & SIEM analysis", "Incident response workflows", "Vulnerability assessment",
      "Access controls & endpoint hardening", "Network security (TCP/IP, subnetting, VLANs, routing & switching)",
      "IT audit fundamentals", "Risk assessment & internal controls", "AI governance", "Security awareness training",
    ],
    professional: [
      "Technical documentation & SOP drafting", "Audit & compliance reporting", "AV/IT end-user troubleshooting",
      "Training & workshop facilitation", "Stakeholder communication", "Root-cause problem solving",
      "Cross-functional teamwork", "Multilingual: English, French, Haitian Creole, functional Spanish",
    ],
    notes: [
      "Used SIEM log analysis and incident response workflows during ITSY 2472, ITSY 2330, and Google Cybersecurity labs to investigate alerts, trace threat indicators, and document remediation steps.",
      "Applied Cisco Packet Tracer, TCP/IP subnetting, and VLAN configuration in ITNW 1425 to diagnose connectivity bottlenecks and segment simulated enterprise networks.",
      "Combined Windows/Linux system administration (ITMT 1357, ITNW 1313) with access-control and vulnerability-assessment labs (ITSY 1342) to harden endpoints in a personal cybersecurity home lab.",
    ],
  },
};
