export interface StateCoordinator {
  id: string;
  name: string;
  zone: string;
  coordinator: string;
  role: string;
  email: string;
  activeProgrammes: string[];
}

export const NIGERIA_STATES: StateCoordinator[] = [
  { id: 'abia', name: 'Abia', zone: 'South East', coordinator: 'Chukwuemeka Nwosu', role: 'State Coordinator', email: 'abia@nigerianyouthsdgs.org', activeProgrammes: ['Youth Activators Lab', 'WorkRights Nigeria'] },
  { id: 'adamawa', name: 'Adamawa', zone: 'North East', coordinator: 'Amina Bello', role: 'State Coordinator', email: 'adamawa@nigerianyouthsdgs.org', activeProgrammes: ['Youth Voice Naija', 'Navigating the SDGs'] },
  { id: 'akwa-ibom', name: 'Akwa Ibom', zone: 'South South', coordinator: 'Idara Ekpo', role: 'State Coordinator', email: 'akwaibom@nigerianyouthsdgs.org', activeProgrammes: ['Youth Activators Lab', 'SDG Hero Nigeria'] },
  { id: 'anambra', name: 'Anambra', zone: 'South East', coordinator: 'Ngozi Okafor', role: 'State Coordinator', email: 'anambra@nigerianyouthsdgs.org', activeProgrammes: ['WorkRights Nigeria', 'Youth Voice Naija'] },
  { id: 'bauchi', name: 'Bauchi', zone: 'North East', coordinator: 'Ibrahim Musa', role: 'State Coordinator', email: 'bauchi@nigerianyouthsdgs.org', activeProgrammes: ['Navigating the SDGs', 'Youth Voice Naija'] },
  { id: 'bayelsa', name: 'Bayelsa', zone: 'South South', coordinator: 'Tariere Douye', role: 'State Coordinator', email: 'bayelsa@nigerianyouthsdgs.org', activeProgrammes: ['Climate Voices Nigeria', 'SDG Hero Nigeria'] },
  { id: 'benue', name: 'Benue', zone: 'North Central', coordinator: 'Terna Ordue', role: 'State Coordinator', email: 'benue@nigerianyouthsdgs.org', activeProgrammes: ['Youth Activators Lab', 'Youth Voice Naija'] },
  { id: 'borno', name: 'Borno', zone: 'North East', coordinator: 'Fatima Kyari', role: 'State Coordinator', email: 'borno@nigerianyouthsdgs.org', activeProgrammes: ['Navigating the SDGs', 'Youth Voice Naija'] },
  { id: 'cross-river', name: 'Cross River', zone: 'South South', coordinator: 'Ekaette Bassey', role: 'State Coordinator', email: 'crossriver@nigerianyouthsdgs.org', activeProgrammes: ['Climate Voices Nigeria', 'WorkRights Nigeria'] },
  { id: 'delta', name: 'Delta', zone: 'South South', coordinator: 'Oghenekevwe Ojo', role: 'State Coordinator', email: 'delta@nigerianyouthsdgs.org', activeProgrammes: ['Youth Activators Lab', 'SDG Hero Nigeria'] },
  { id: 'ebonyi', name: 'Ebonyi', zone: 'South East', coordinator: 'Nkechi Nweze', role: 'State Coordinator', email: 'ebonyi@nigerianyouthsdgs.org', activeProgrammes: ['Navigating the SDGs', 'Youth Voice Naija'] },
  { id: 'edo', name: 'Edo', zone: 'South South', coordinator: 'Osaze Igbinedion', role: 'State Coordinator', email: 'edo@nigerianyouthsdgs.org', activeProgrammes: ['WorkRights Nigeria', 'Youth Activators Lab'] },
  { id: 'ekiti', name: 'Ekiti', zone: 'South West', coordinator: 'Bukunmi Adeyemi', role: 'State Coordinator', email: 'ekiti@nigerianyouthsdgs.org', activeProgrammes: ['Navigating the SDGs', 'SDG Hero Nigeria'] },
  { id: 'enugu', name: 'Enugu', zone: 'South East', coordinator: 'Chidinma Eze', role: 'State Coordinator', email: 'enugu@nigerianyouthsdgs.org', activeProgrammes: ['Decent Work Workshops', 'Local Adaptation Plans of Action'] },
  { id: 'fct', name: 'FCT (Abuja)', zone: 'North Central', coordinator: 'Sadiq Abdullahi', role: 'FCT Coordinator', email: 'fct@nigerianyouthsdgs.org', activeProgrammes: ['Decent Work Workshops', 'Youth Voice Naija', 'National Youth Policy'] },
  { id: 'gombe', name: 'Gombe', zone: 'North East', coordinator: 'Zainab Usman', role: 'State Coordinator', email: 'gombe@nigerianyouthsdgs.org', activeProgrammes: ['Navigating the SDGs', 'Youth Voice Naija'] },
  { id: 'imo', name: 'Imo', zone: 'South East', coordinator: 'Kelechi Oparah', role: 'State Coordinator', email: 'imo@nigerianyouthsdgs.org', activeProgrammes: ['Youth Activators Lab', 'WorkRights Nigeria'] },
  { id: 'jigawa', name: 'Jigawa', zone: 'North West', coordinator: 'Suleiman Danladi', role: 'State Coordinator', email: 'jigawa@nigerianyouthsdgs.org', activeProgrammes: ['Navigating the SDGs', 'Youth Voice Naija'] },
  { id: 'kaduna', name: 'Kaduna', zone: 'North West', coordinator: 'Hauwa Garba', role: 'State Coordinator', email: 'kaduna@nigerianyouthsdgs.org', activeProgrammes: ['Local Adaptation Plans of Action', 'Youth Activators Lab'] },
  { id: 'kano', name: 'Kano', zone: 'North West', coordinator: 'Abubakar Sadiq', role: 'State Coordinator', email: 'kano@nigerianyouthsdgs.org', activeProgrammes: ['Decent Work Workshops', 'WorkRights Nigeria'] },
  { id: 'katsina', name: 'Katsina', zone: 'North West', coordinator: 'Maryam Lawal', role: 'State Coordinator', email: 'katsina@nigerianyouthsdgs.org', activeProgrammes: ['Navigating the SDGs', 'Youth Voice Naija'] },
  { id: 'kebbi', name: 'Kebbi', zone: 'North West', coordinator: 'Umar Farouk', role: 'State Coordinator', email: 'kebbi@nigerianyouthsdgs.org', activeProgrammes: ['Youth Voice Naija', 'SDG Hero Nigeria'] },
  { id: 'kogi', name: 'Kogi', zone: 'North Central', coordinator: 'Oluwaseun Ajayi', role: 'State Coordinator', email: 'kogi@nigerianyouthsdgs.org', activeProgrammes: ['Youth Activators Lab', 'Navigating the SDGs'] },
  { id: 'kwara', name: 'Kwara', zone: 'North Central', coordinator: 'Halimat Jimoh', role: 'State Coordinator', email: 'kwara@nigerianyouthsdgs.org', activeProgrammes: ['WorkRights Nigeria', 'SDG Hero Nigeria'] },
  { id: 'lagos', name: 'Lagos', zone: 'South West', coordinator: 'Toluwanimi Adeola', role: 'State Coordinator', email: 'lagos@nigerianyouthsdgs.org', activeProgrammes: ['Decent Work Workshops', 'Youth Activators Lab', 'WorkRights Nigeria'] },
  { id: 'nasarawa', name: 'Nasarawa', zone: 'North Central', coordinator: 'Grace Yakubu', role: 'State Coordinator', email: 'nasarawa@nigerianyouthsdgs.org', activeProgrammes: ['Youth Voice Naija', 'Navigating the SDGs'] },
  { id: 'niger', name: 'Niger', zone: 'North Central', coordinator: 'Bello Mohammed', role: 'State Coordinator', email: 'niger@nigerianyouthsdgs.org', activeProgrammes: ['Navigating the SDGs', 'Youth Voice Naija'] },
  { id: 'ogun', name: 'Ogun', zone: 'South West', coordinator: 'Damilola Ogunleye', role: 'State Coordinator', email: 'ogun@nigerianyouthsdgs.org', activeProgrammes: ['Youth Activators Lab', 'WorkRights Nigeria'] },
  { id: 'ondo', name: 'Ondo', zone: 'South West', coordinator: 'Temitope Akinola', role: 'State Coordinator', email: 'ondo@nigerianyouthsdgs.org', activeProgrammes: ['Local Adaptation Plans of Action', 'Climate Voices Nigeria'] },
  { id: 'osun', name: 'Osun', zone: 'South West', coordinator: 'Adebayo Oladipo', role: 'State Coordinator', email: 'osun@nigerianyouthsdgs.org', activeProgrammes: ['SDG Hero Nigeria', 'Navigating the SDGs'] },
  { id: 'oyo', name: 'Oyo', zone: 'South West', coordinator: 'Yetunde Balogun', role: 'State Coordinator', email: 'oyo@nigerianyouthsdgs.org', activeProgrammes: ['Youth Activators Lab', 'WorkRights Nigeria'] },
  { id: 'plateau', name: 'Plateau', zone: 'North Central', coordinator: 'Dachung Pam', role: 'State Coordinator', email: 'plateau@nigerianyouthsdgs.org', activeProgrammes: ['Climate Voices Nigeria', 'Youth Voice Naija'] },
  { id: 'rivers', name: 'Rivers', zone: 'South South', coordinator: 'Tamunoibi Briggs', role: 'State Coordinator', email: 'rivers@nigerianyouthsdgs.org', activeProgrammes: ['WorkRights Nigeria', 'Youth Activators Lab'] },
  { id: 'sokoto', name: 'Sokoto', zone: 'North West', coordinator: 'Aisha Tambuwal', role: 'State Coordinator', email: 'sokoto@nigerianyouthsdgs.org', activeProgrammes: ['Navigating the SDGs', 'Youth Voice Naija'] },
  { id: 'taraba', name: 'Taraba', zone: 'North East', coordinator: 'Daniel Jonah', role: 'State Coordinator', email: 'taraba@nigerianyouthsdgs.org', activeProgrammes: ['Youth Voice Naija', 'SDG Hero Nigeria'] },
  { id: 'yobe', name: 'Yobe', zone: 'North East', coordinator: 'Khadija Bukar', role: 'State Coordinator', email: 'yobe@nigerianyouthsdgs.org', activeProgrammes: ['Navigating the SDGs', 'Youth Voice Naija'] },
  { id: 'zamfara', name: 'Zamfara', zone: 'North West', coordinator: 'Mustapha Gusau', role: 'State Coordinator', email: 'zamfara@nigerianyouthsdgs.org', activeProgrammes: ['Youth Voice Naija', 'Navigating the SDGs'] },
];

export const SITE_CONFIG = {
  brandName: 'NGYouthSDGs',
  fullName: 'Network of Youth for Sustainable Initiative',
  email: 'info@nigerianyouthsdgs.org',
  officeAddress: '[Office address — Abuja / Lagos, Nigeria]',
  cacNumber: '[CAC Registration Number — RC / IT Placeholder]',
  copyright: '©2026 Network of Youth for Sustainable Initiative (NGYouthSDGs)',
  socials: [
    { label: 'LinkedIn', href: '#linkedin' },
    { label: 'X', href: '#x' },
    { label: 'Instagram', href: '#instagram' },
  ],
};

export const PLACEHOLDER_IMAGES = {
  heroTeam: '/images/hero-team.jpg',
  storyNetwork:
    'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=80',
  pillarEducation:
    'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1200&q=80',
  pillarEmployment:
    'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80',
  pillarCitizenship:
    'https://images.unsplash.com/photo-1577962917302-cd874c4e31d2?auto=format&fit=crop&w=1200&q=80',
  beyondAwarenessCover: '/images/beyond-awareness-cover.jpg',
  teamJoshua:
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
  teamPrecious:
    'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
};

export const PARTNERS = [
  { name: 'ILO', fullName: 'International Labour Organization' },
  { name: 'UNDP', fullName: 'United Nations Development Programme' },
  { name: 'European Union', fullName: 'European Union' },
  { name: 'MacArthur Foundation', fullName: 'MacArthur Foundation' },
  { name: 'German Embassy', fullName: 'German Embassy Abuja' },
  { name: 'TrustAfrica', fullName: 'TrustAfrica' },
  { name: 'GEF', fullName: 'Global Environment Facility' },
  { name: 'NYFF', fullName: 'Nigeria Youth Futures Fund' },
];

export const HOME_DATA = {
  hero: {
    eyebrow: 'YOUTH-LED • ALL 36 STATES AND THE FCT',
    headlineStart: 'We help ',
    headlineHighlight: 'young Nigerians',
    headlineEnd: ' learn, lead, find decent work and shape the decisions that affect them.',
    subheadline:
      'NGYouthSDGs is a youth-led organisation working in all 36 states and the FCT, through three areas of work.',
    primaryCta: 'See our work',
    secondaryCta: 'Partner with us',
  },
  pillars: [
    {
      id: 'education-leadership',
      title: 'Education and Leadership Development',
      description:
        "We build young people's skills to lead change in their communities, through the Youth Activators Lab and our Navigating the SDGs course, taken by more than 2,000 people.",
      color: '#0099E5',
    },
    {
      id: 'employment-livelihoods',
      title: 'Employment and Livelihoods',
      description:
        'We help young people find and keep decent work and know their rights at work, through WorkRights Nigeria and Decent Work Workshops in Lagos, Kano, Enugu and Abuja. Backed by Beyond Awareness, our national study of 2,149 young Nigerians.',
      color: '#FF8A22',
    },
    {
      id: 'active-citizenship',
      title: 'Active Citizenship',
      description:
        'We help young people take part in governance and hold leaders to account, through SDG Hero Nigeria and youth consultations on the National Youth Policy.',
      color: '#22C55E',
    },
  ],
  howWeWork: {
    eyebrow: 'HOW WE WORK',
    headline: "Nigeria's challenge is not the absence of ideas. It is the absence of accountable execution.",
    steps: [
      {
        number: '01',
        title: 'Evidence',
        description: 'We ask young people about their lives and work, and publish what they tell us.',
      },
      {
        number: '02',
        title: 'Youth voice',
        description:
          'We train young people and connect them through our network in every state, so they can speak for themselves.',
      },
      {
        number: '03',
        title: 'Policy change',
        description: 'We take that evidence to government and partners, and follow up on what they commit to.',
      },
    ],
  },
  featuredResearch: {
    eyebrow: 'FEATURED RESEARCH',
    title: 'Beyond Awareness',
    body: 'Our national participatory study of 2,149 young Nigerians on their rights at work, with technical comments from the International Labour Organization.',
    callout: '[One headline finding, with its percentage — e.g. 68% of young workers surveyed lacked formal written contracts]',
    cta: 'Download the report',
    reportUrl: '#download-beyond-awareness',
  },
  featuredResearches: [
    {
      number: '1',
      title: 'Beyond Awareness',
      description:
        'Our national participatory study of 2,149 young Nigerians on their rights at work, with technical comments from the International Labour Organization.',
      url: '#download-beyond-awareness',
      external: false,
    },
    {
      number: '2',
      title: 'A Gap Analysis and Forward Agenda',
      description:
        'Examining key policy and implementation gaps affecting young Nigerians and setting out a forward agenda for youth-centred action.',
      url: 'https://nigerianyouthsdgs.org/wp-content/uploads/2026/03/A-Gap-Analysis-and-Forward-Agenda.pdf',
      external: true,
    },
    {
      number: '3',
      title: '2025 Youth Lens Report on SDGs Progress in Nigeria',
      description:
        "Young people's assessment of Nigeria's progress across the Sustainable Development Goals, grounded in youth-led evidence.",
      url: 'https://nigerianyouthsdgs.org/wp-content/uploads/2025/10/2025-Youth-Lens-Report-on-SDGs-Progress-in-Nigeriapdf.pdf',
      external: true,
    },
  ],
  workingOnNow: {
    eyebrow: "WHAT WE'RE WORKING ON NOW",
    title: "Putting young people's voices into the National Youth Policy 2027-2031",
    body: "Through Youth Voice Naija, our Youth Researchers are gathering young people's views across the country to feed into Nigeria's next National Youth Policy.",
    cta: 'Read more',
  },
  testimonial: {
    eyebrow: 'IN THEIR WORDS',
    quote: '"[A quote from a real participant, used with their consent.]"',
    name: '[Participant Name]',
    role: '[Programme and year, e.g. Youth Activators Lab Associate, 2025]',
  },
  testimonials: [
    {
      quote:
        '"[A quote from a real participant, used with their consent — sharing how Youth Activators Lab or WorkRights Nigeria shaped their leadership and career.]"',
      name: '[Participant Name]',
      role: 'Youth Activators Lab Associate, 2025',
      image:
        'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=800&q=80',
    },
    {
      quote:
        '"[A quote from a state coordinator or partner organisation on collaborating with NGYouthSDGs across Nigeria.]"',
      name: '[Stakeholder Name]',
      role: 'State Coordinator, Abuja',
      image:
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80',
    },
    {
      quote:
        '"[A quote from a Youth Voice Naija researcher on gathering young people\'s views for the National Youth Policy 2027-2031.]"',
      name: '[Researcher Name]',
      role: 'Youth Researcher, Youth Voice Naija',
      image:
        'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80',
    },
  ],
  acrossNigeria: {
    eyebrow: 'ACROSS NIGERIA',
    title: 'A network in every state',
    metrics: [
      { value: '36 + FCT', label: 'States where we have state coordinators and youth champions' },
      { value: '193+', label: 'Partner civil society organisations' },
      { value: '2,149', label: 'Young Nigerians who took part in Beyond Awareness' },
      { value: '2,000+', label: 'Learners on our Navigating the SDGs course' },
    ],
  },
  pathways: [
    {
      title: "I'm a young person",
      description: 'Join the network, take a course or apply for our next programme.',
      cta: 'Join the network',
      hash: '#young-people',
    },
    {
      title: "I'm an organisation",
      description: 'Partner with us on research, programmes or advocacy in your state.',
      cta: 'Partner with us',
      hash: '#organisations',
    },
    {
      title: "I'm a funder",
      description: 'Support work that puts young Nigerians at the centre of decisions.',
      cta: 'Support our work',
      hash: '#donate',
    },
  ],
};

export const ABOUT_DATA = {
  story: {
    paragraph1:
      '[How and when NGYouthSDGs started, in two or three sentences.] The organisation was legally registered in 2021 as the Network of Youth for Sustainable Initiative.',
    paragraph2:
      'Today it is a network of state coordinators, youth champions and more than 193 partner civil society organisations across Nigeria.',
  },
  mission:
    '[Mission statement, one or two sentences — equipping young Nigerians with the skills, evidence, and platforms to lead sustainable change.]',
  vision:
    '[Vision statement, one sentence — a Nigeria where every young person can learn, earn, and lead.]',
  team: [
    {
      name: 'Joshua Alade',
      role: 'Founder and Executive Director',
      bio: "Chevening Scholar with an MSc in Sustainable Development from the University of Bradford and a Social Sector MBA from On Purpose London. He has advised the ILO and UN DESA on Nigeria's Youth Employment Action Plan.",
      image: PLACEHOLDER_IMAGES.teamJoshua,
    },
    {
      name: 'Precious Ebere-Chinonso Obi',
      role: 'Gender and Social Inclusion Specialist',
      bio: '[Short bio — Gender and Social Inclusion Specialist leading inclusive youth programming and community engagement.]',
      image: PLACEHOLDER_IMAGES.teamPrecious,
    },
    {
      name: '[Team Member 3]',
      role: 'Programmes Manager',
      bio: '[Short bio]',
      image: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=600&q=80',
    },
    {
      name: '[Team Member 4]',
      role: 'Research & Policy Lead',
      bio: '[Short bio]',
      image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80',
    },
    {
      name: '[Team Member 5]',
      role: 'Communications & Advocacy Lead',
      bio: '[Short bio]',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
    },
    {
      name: '[Team Member 6]',
      role: 'Monitoring & Evaluation Officer',
      bio: '[Short bio]',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
    },
    {
      name: '[Team Member 7]',
      role: 'State Network Coordinator',
      bio: '[Short bio]',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80',
    },
    {
      name: '[Team Member 8]',
      role: 'Finance & Operations Officer',
      bio: '[Short bio]',
      image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80',
    },
  ],
  advisoryBoard:
    "Our Youth Advisory Board keeps the organisation accountable to the young people it serves. [Members' names]",
  youthAdvisoryBoard: [
    {
      name: '[Youth Advisor 1]',
      role: 'Youth Advisory Board Member',
      image: PLACEHOLDER_IMAGES.teamPrecious,
    },
    {
      name: '[Youth Advisor 2]',
      role: 'Youth Advisory Board Member',
      image: PLACEHOLDER_IMAGES.teamJoshua,
    },
    {
      name: '[Youth Advisor 3]',
      role: 'Youth Advisory Board Member',
      image: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=600&q=80',
    },
    {
      name: '[Youth Advisor 4]',
      role: 'Youth Advisory Board Member',
      image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80',
    },
    {
      name: '[Youth Advisor 5]',
      role: 'Youth Advisory Board Member',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
    },
    {
      name: '[Youth Advisor 6]',
      role: 'Youth Advisory Board Member',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
    },
    {
      name: '[Youth Advisor 7]',
      role: 'Youth Advisory Board Member',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80',
    },
    {
      name: '[Youth Advisor 8]',
      role: 'Youth Advisory Board Member',
      image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80',
    },
    {
      name: '[Youth Advisor 9]',
      role: 'Youth Advisory Board Member',
      image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80',
    },
  ],
  advisoryBoardMembers: [
    {
      name: '[Board Member 1]',
      role: 'Advisory Board Chair',
      image: PLACEHOLDER_IMAGES.teamJoshua,
    },
    {
      name: '[Board Member 2]',
      role: 'Advisory Board Member',
      image: PLACEHOLDER_IMAGES.teamPrecious,
    },
    {
      name: '[Board Member 3]',
      role: 'Advisory Board Member',
      image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80',
    },
    {
      name: '[Board Member 4]',
      role: 'Advisory Board Member',
      image: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=600&q=80',
    },
    {
      name: '[Board Member 5]',
      role: 'Advisory Board Member',
      image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80',
    },
  ],
  credentials: [
    {
      title: 'Registered in Nigeria',
      description: `Network of Youth for Sustainable Initiative, registered 2021. ${SITE_CONFIG.cacNumber}`,
    },
    {
      title: 'UN Global Marketplace',
      description: 'Registered vendor on UNGM.',
    },
    {
      title: 'UN Partner Portal',
      description: 'Listed on the UN Partner Portal used by UN agencies.',
    },
  ],
  policies: [
    { title: 'Safeguarding Policy', href: '#policy-safeguarding' },
    { title: 'Data Protection Policy', href: '#policy-data-protection' },
    { title: 'Anti-Fraud Policy', href: '#policy-anti-fraud' },
  ],
};

export const RESOURCES_DATA = {
  featured: {
    eyebrow: 'FEATURED RESEARCH',
    title: 'Beyond Awareness',
    description:
      'A national participatory study of 2,149 young Nigerians on their rights at work. Co-authored by Joshua Alade and Michael Meduye, with technical comments from the International Labour Organization.',
    statsPlaceholder: '[Publication date • two headline findings]',
  },
  guides: [
    {
      title: 'How to get a job',
      description: 'How to stand out when you apply, and how to get selected.',
      href: '#guide-get-job',
      image:
        'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=800&q=80',
    },
    {
      title: 'How to keep a job',
      description: 'The skills you need to hold on to your job.',
      href: '#guide-keep-job',
      image:
        'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80',
    },
    {
      title: 'How to grow in the workplace',
      description: 'The skills you need to keep growing at work.',
      href: '#guide-grow-job',
      image:
        'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80',
    },
  ],
  otherResources: [
    {
      eyebrow: 'NEWSLETTER',
      title: 'The Green Letters',
      description: 'Our newsletter on youth, policy and sustainable development in Nigeria.',
      cta: 'Read on Substack',
      href: '#substack',
    },
    {
      eyebrow: 'COURSE',
      title: 'Navigating the SDGs',
      description: 'A video course on the Sustainable Development Goals, taken by more than 2,000 people.',
      cta: 'Take the course',
      href: '#course',
    },
    {
      eyebrow: 'CLIMATE PLANS',
      title: 'Local Adaptation Plans of Action',
      description: 'Plans for Ondo, Enugu and Kaduna states.',
      cta: 'Download',
      href: '#lapa-download',
    },
  ],
};
