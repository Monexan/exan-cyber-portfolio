export const profile = {
  academic: {
    college: 'Your Own College (YOC)', // TODO: confirm how you want this shown
    degree: 'TODO: degree program',
    classification: 'TODO: Freshman or Sophomore',
    graduation: 'TODO: Month Year',
  },

  intro: 'TODO: 1–2 short paragraphs introducing yourself and what draws you to cybersecurity.',
  goals: 'TODO: roles you are targeting and your short- and long-term career goals.',

  roleModel: {
    name: 'TODO: name and title',
    quote: 'TODO: exact quote',
    why: 'TODO: 2–4 sentences on why they inspire you.',
  },

  // Optional "Background" section: renders only if there is content
  organizations: [
    'Toastmasters International',
    'Phi Theta Kappa (PTK)',
    'Society of Eagle Ambassadors (SEA)',
    'Computer Science Association (CSA)',
    'MFD',
    'MOSSODEV',
  ],

  experience: [
    {
      role: 'Administrative Assistant to the President',
      org: 'Houston Community College',
      dates: '2025 – Present',
      summary:
        'Provide AV/IT support, Microsoft 365 training, and technology troubleshooting.',
    },
    {
      role: 'Associate Consultant',
      org: 'UNDP',
      dates: '2023 – 2024',
      summary: 'Delivered training and risk assessments.',
    },
    {
      role: 'Business Manager, Operations Manager and Consultant roles',
      org: 'Prior experience',
      dates: '',
      summary: 'Focused on controls, reporting, and operations.',
    },
    {
      role: 'Officer',
      org: 'Toastmasters International',
      dates: '13+ years',
      summary: 'Leadership, mentoring, governance, and public speaking.',
    },
  ],

  technicalHighlights: [
    'Configured Windows and Linux virtual machines',
    'Network troubleshooting with Cisco Packet Tracer',
    'Vulnerability assessment and access-control labs',
    'Built a cybersecurity home lab',
    'SIEM and incident-response projects',
    'Participated in the National Cyber League (NCL) 2026',
  ],

  skills: {
    tools: ['Cisco Packet Tracer', 'Windows & Linux VMs', 'SIEM', 'Microsoft 365', 'Cyber Skyline (NCL)'],
    technical: ['Network troubleshooting', 'Vulnerability assessment', 'Access control', 'Incident response', 'Security monitoring'],
    professional: ['Training & mentoring', 'Risk assessment', 'Public speaking', 'Governance', 'Technology troubleshooting'],
    // TODO: 2–3 notes linking skills to specific course projects
    notes: [] as string[],
  },
};