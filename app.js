
/* =========================================================
   SKYE – DIGITAL SOLUTIONS BY CINDY SWIGELAAR
   Complete website assistant and knowledge base
   Version: 6.0
   ========================================================= */

/* =========================================================
   IMPORTANT PRIVACY RULES
   ---------------------------------------------------------
   Skye may share Cindy's public professional profile,
   personality, interests, portfolio and service information.

   Skye MUST NOT disclose:
   - Cindy's current employer or workplace.
   - Where Cindy currently works.
   - Cindy's current job title, duties or employment details.
   - Private employment circumstances.
   - Private relationship or marital status.
   - Sensitive personal information not approved for sharing.

   If asked about current employment, politely explain that
   Cindy keeps those details private and redirect to her
   independent digital solutions work.

   Cindy is based in Centurion, South Africa, and is open
   to remote projects and remote service delivery.

   Never invent prices, deadlines, guarantees, qualifications,
   client relationships or production capabilities.
   ========================================================= */


/* -------------------- NAVIGATION -------------------- */

const nav = document.getElementById('nav');
const menu = document.getElementById('menu');

if (menu && nav) {
  menu.addEventListener('click', () => {
    nav.classList.toggle('open');
  });

  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
    });
  });
}

const year = document.getElementById('year');

if (year) {
  year.textContent = new Date().getFullYear();
}


/* -------------------- CHAT ELEMENTS -------------------- */

const chat = document.getElementById('chat');
const messages = document.getElementById('messages');
const input = document.getElementById('chatInput');
const fetchBall = document.getElementById('fetchBall');

const WHATSAPP = 'https://wa.me/message/EH5EIYA6LOKPK1';
const WHATSAPP_NUMBER = '27769608871';
const EMAIL = 'cindy.swig26@gmail.com';
const PHONE = '076 960 8871';
const WEBSITE = 'https://sites.google.com/view/cindy-swigelaar/';

let lastTopic = null;
let lastAnswer = null;
let lastQuestion = '';
let lastRecommendedProjects = [];
let conversationQueue = Promise.resolve();
let leadStage = null;
let leadDetails = {
  business: '',
  requirement: '',
  outcome: ''
};


/* -------------------- OPEN AND CLOSE CHAT -------------------- */

function openChat() {
  if (!chat) return;

  chat.classList.add('open');
  chat.setAttribute('aria-hidden', 'false');

  if (input) input.focus();
}

function closeChat() {
  if (!chat) return;

  chat.classList.remove('open');
  chat.setAttribute('aria-hidden', 'true');
}

document.getElementById('launcher')?.addEventListener('click', openChat);
document.getElementById('openChat')?.addEventListener('click', openChat);
document.getElementById('close')?.addEventListener('click', closeChat);


/* -------------------- SAFE MESSAGE DISPLAY -------------------- */

/*
  Bot messages support clickable website, email and phone links.
  Visitor messages are always displayed as plain text.
  Text is never inserted as raw HTML.
*/

function appendLinkedText(container, text) {
  const urlPattern =
    /(https?:\/\/[^\s]+|www\.[^\s]+|[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}|\+?\d[\d\s()-]{7,}\d)/gi;

  let position = 0;
  let match;

  while ((match = urlPattern.exec(text)) !== null) {
    const preceding = text.slice(position, match.index);

    if (preceding) {
      container.appendChild(document.createTextNode(preceding));
    }

    const value = match[0];
    const link = document.createElement('a');

    if (/^https?:\/\//i.test(value) || /^www\./i.test(value)) {
      const href = value.startsWith('www.')
        ? 'https://' + value
        : value;

      link.href = href;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = value;
    } else if (value.includes('@')) {
      link.href = 'mailto:' + value;
      link.textContent = value;
    } else {
      const digits = value.replace(/\D/g, '');
      link.href = 'tel:' + digits;
      link.textContent = value;
    }

    container.appendChild(link);
    position = urlPattern.lastIndex;
  }

  if (position < text.length) {
    container.appendChild(
      document.createTextNode(text.slice(position))
    );
  }
}

function addMessage(text, who = 'bot') {
  if (!messages) return;

  const p = document.createElement('p');
  p.className = who;

  if (who === 'bot') {
    appendLinkedText(p, text);
  } else {
    p.textContent = text;
  }

  messages.appendChild(p);
  messages.scrollTop = messages.scrollHeight;
}


/* -------------------- SKYE'S TENNIS BALL -------------------- */

function playFetch() {
  if (!fetchBall) return;

  fetchBall.classList.remove('fetching');

  void fetchBall.offsetWidth;

  fetchBall.classList.add('fetching');
}


/* -------------------- TEXT HELPERS -------------------- */

function normalise(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/[’']/g, '')
    .replace(/[^\w\s-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function matches(text, patterns) {
  return patterns.some(pattern => pattern.test(text));
}

function containsAny(text, words) {
  return words.some(word => text.includes(word));
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}


/* =========================================================
   SKYE'S KNOWLEDGE BASE
   ========================================================= */

const SKYE = {
  name: 'Skye',
  age: 'Around 13 years old',
  breed: 'Female Xoloitzcuintli (Mexican hairless dog)',
  personality: 'A little reserved, observant and affectionate',
  favouriteActivities: [
    'Playing fetch with a ball',
    'Being around people she knows',
    'Enjoying a good braai atmosphere',
    'Having her teddy bears nearby'
  ],
  favouriteTreats: [
    'Steak',
    'Biltong',
    'Chicken',
    'Roasted chicken'
  ],
  favouriteSports: [
    'Tennis-ball fetch',
    'Soccer'
  ]
};


/* -------------------- PROJECT CATALOGUE -------------------- */

/*
  Project descriptions are deliberately honest.
  A live portfolio demonstration is not automatically a
  production deployment or a commercial client installation.
*/

const projects = [
  {
    id: 'motionbase',
    name: 'MotionBase',
    category: 'Workshop and job management',
    type: 'Live browser demonstration',
    url: 'https://cindy3885.github.io/MotionBase/',
    keywords: [
      'workshop', 'job management', 'job tracking',
      'repair jobs', 'work orders', 'job board',
      'vehicle workshop', 'workshop management'
    ],
    description:
      'A workshop and operations platform demonstration featuring a dashboard, job management, workflow tracking, a visual job board, customer communication drafting, calculators and reporting.',
    limitation:
      'It is a browser-based portfolio demonstration. Its data is stored locally in the browser; it is not a production-ready multi-user system with a live backend.'
  },
  {
    id: 'opsdesk',
    name: 'OpsDesk',
    category: 'Business operations',
    type: 'Live browser demonstration',
    url: 'https://cindy3885.github.io/OpsDesk-business-operations-hub/',
    keywords: [
      'operations', 'business operations', 'tasks',
      'approvals', 'follow ups', 'business hub',
      'operations hub', 'workflow tracking'
    ],
    description:
      'A business operations hub demonstration covering contacts, enquiries, requests, tasks, workflows, approvals, follow-ups, activity tracking, reports and data export/import.',
    limitation:
      'It uses local browser storage rather than a live multi-user database.'
  },
  {
    id: 'hrassist',
    name: 'HR Assist',
    category: 'Human resources',
    type: 'GitHub project repository',
    url: 'https://github.com/Cindy3885/HR-Assist',
    keywords: [
      'hr', 'human resources', 'employee management',
      'staff records', 'leave management', 'hr system',
      'personnel'
    ],
    description:
      'A portfolio project exploring digital support for HR and employee-related administration.'
  },
  {
    id: 'crm',
    name: 'VANTIQ CRM',
    category: 'Customer relationship management',
    type: 'GitHub project repository',
    url: 'https://github.com/Cindy3885/CRM-Customer-Relationship-Management',
    keywords: [
      'crm', 'customer management', 'customer relationships',
      'sales pipeline', 'contacts', 'leads',
      'customer follow up', 'client management'
    ],
    description:
      'A CRM demonstration exploring contact and lead management, sales pipeline tracking, follow-ups, communication history, reporting and an automation-centre concept.',
    limitation:
      'The demonstration uses fictional data and local browser storage, not a live CRM database or external messaging service.'
  },
  {
    id: 'leadcapture',
    name: 'Lead Capture',
    category: 'Enquiry and lead management',
    type: 'GitHub project repository',
    url: 'https://github.com/Cindy3885/LeadCapture-Business-Enquiry-Management',
    keywords: [
      'lead capture', 'enquiry', 'inquiry', 'enquiry form',
      'lead management', 'lead tracking', 'google forms',
      'google sheets', 'customer enquiries'
    ],
    description:
      'A practical enquiry workflow using Google Forms and Google Sheets to capture enquiries, track their status and outcomes, manage follow-ups and display a dashboard. The demonstration uses fictional data.'
  },
  {
    id: 'assistantstudio',
    name: 'AI Business Assistant Studio',
    category: 'AI assistants and business workflows',
    type: 'Live application demonstration',
    url: 'https://cindy3885.github.io/AI-Business-Assistant-Agent-Studio/studio/',
    keywords: [
      'ai', 'artificial intelligence', 'ai assistant',
      'business assistant', 'digital assistant',
      'business manager', 'ai agents', 'assistant studio'
    ],
    description:
      'A working portfolio application demonstrating AI assistants and AI-assisted business workflows.'
  },
  {
    id: 'zendesk',
    name: 'Zendesk AI Customer Support Projects',
    category: 'Customer support and AI',
    type: 'GitHub project repositories',
    url: 'https://github.com/Cindy3885/AI-Powered-Zendesk-Ticket-Intelligence-Support-Automation',
    extraUrl:
      'https://github.com/Cindy3885/Zendesk-AI-Customer-Support-Agent',
    keywords: [
      'zendesk', 'customer support', 'support tickets',
      'ticket summaries', 'ticket categorisation',
      'support automation', 'customer service assistant'
    ],
    description:
      'Portfolio work exploring AI-assisted ticket understanding, categorisation, urgency assessment, suggested responses and human-approved support workflows.',
    limitation:
      'These are portfolio demonstrations, not a live commercial support service.'
  },
  {
    id: 'customindustry',
    name: 'Custom Industry Tools',
    category: 'Industry-specific digital tools',
    type: 'Live browser demonstration',
    url: 'https://cindy3885.github.io/Custom_Industry_Tools/',
    keywords: [
      'industry tools', 'custom industry', 'gate',
      'garage door', 'electric fence', 'security',
      'industry specific', 'specialist calculator'
    ],
    description:
      'A collection of practical digital tools for industries including gate automation, electric fencing, garage doors and property security.'
  },
  {
    id: 'games',
    name: 'Heavy Vehicle Games',
    category: 'Games and interactive experiences',
    type: 'Live browser demonstration',
    url: 'https://cindy3885.github.io/Heavy-vehicle-games/',
    keywords: [
      'game', 'games', 'gaming', 'interactive',
      'interactive experience', 'entertainment',
      'fun', 'play'
    ],
    description:
      'A collection of interactive games including GP Truck Aid Recovery Run, Heavy Metal Word Challenge and Workshop Snake.'
  },
  {
    id: 'fleetsafe',
    name: 'FleetSafe Pro',
    category: 'Fleet safety and compliance',
    type: 'GitHub project repository',
    url: 'https://github.com/Cindy3885/FleetSafe',
    keywords: [
      'fleet', 'fleet safety', 'vehicle compliance',
      'driver compliance', 'inspections',
      'risk assessments', 'incidents'
    ],
    description:
      'A fleet safety and compliance application demonstration covering vehicle and driver records, hazard identification, risk assessments, inspections, incident recording and corrective actions.'
  },
  {
    id: 'rustenburg',
    name: 'Rustenburg Gate & Door Website',
    category: 'Business website',
    type: 'GitHub project repository',
    url: 'https://github.com/Cindy3885/Rustenburg-gate-door-website',
    keywords: [
      'website', 'web design', 'business website',
      'company website', 'online presence',
      'gate website', 'service website'
    ],
    description:
      'A website portfolio project for a gate and door business.'
  },
  {
    id: 'portfolio',
    name: 'Personal Portfolio Website',
    category: 'Website and online presence',
    type: 'Live website',
    url: 'https://sites.google.com/view/cindy-swigelaar/',
    keywords: [
      'portfolio website', 'personal website',
      'website example', 'online portfolio',
      'services website'
    ],
    description:
      'Cindy’s own portfolio website presenting her digital solutions work, projects and areas of interest.'
  },
  {
    id: 'shopify',
    name: 'Shopify Store Setup',
    category: 'E-commerce',
    type: 'GitHub project repository',
    url: 'https://github.com/Cindy3885/Shopify-store-setup',
    keywords: [
      'shopify', 'ecommerce', 'e-commerce',
      'online store', 'online shop', 'store setup',
      'product catalogue'
    ],
    description:
      'A Shopify storefront demonstration exploring product listings, collections, variants, SKUs, a shopping cart and checkout experience.',
    limitation:
      'This was a demonstration project and is not currently operated as a live store.'
  },
  {
    id: 'supplierapi',
    name: 'Supplier API Integration',
    category: 'API and data integration',
    type: 'GitHub project repository',
    url: 'https://github.com/Cindy3885/Supplier-API-Integration',
    keywords: [
      'api', 'integration', 'supplier integration',
      'data integration', 'inventory sync',
      'shopify integration', 'json'
    ],
    description:
      'A practical integration project involving REST APIs, JSON, Postman, PowerShell and Shopify GraphQL. Confidential supplier and client details are not shared.'
  },
  {
    id: 'automationlab',
    name: 'Business-Wide Automation Lab',
    category: 'Workflow automation',
    type: 'GitHub project repository',
    url: 'https://github.com/Cindy3885/Business-Wide-Automation-Lab',
    keywords: [
      'business automation', 'workflow automation',
      'automate business', 'business-wide automation',
      'automated workflows', 'process automation'
    ],
    description:
      'A portfolio project exploring practical automation across business activities and connected workflows.'
  },
  {
    id: 'gptruckaid',
    name: 'GP Truck Aid Digital Operations Tools',
    category: 'Industry-specific digital tools',
    type: 'GitHub project repository',
    url: 'https://github.com/Cindy3885/GP-truck-aid-digital-operations-tools',
    keywords: [
      'truck aid', 'recovery', 'breakdown',
      'roadside assistance', 'truck tools',
      'transport tools'
    ],
    description:
      'A digital operations concept for heavy-vehicle recovery and repair-related services.'
  }
];


/* -------------------- PROJECT RECOMMENDATIONS -------------------- */

function findProjects(text, limit = 2) {
  const query = normalise(text);
  const scored = [];

  for (const project of projects) {
    let score = 0;

    for (const keyword of project.keywords) {
      const term = normalise(keyword);

      if (!term) continue;

      if (query === term) {
        score += 8;
      } else if (query.includes(term)) {
        score += term.includes(' ') ? 5 : 3;
      } else if (term.includes(query) && query.length > 4) {
        score += 1;
      }
    }

    if (score > 0) {
      scored.push({ project, score });
    }
  }

  scored.sort((a, b) => b.score - a.score);

  return scored
    .slice(0, limit)
    .map(item => item.project);
}

function projectDescription(project) {
  let answer =
    project.name + ' – ' + project.category + '.\n' +
    project.description + '\n\n' +
    'Type: ' + project.type + '\n' +
    'View: ' + project.url;

  if (project.extraUrl) {
    answer += '\nAdditional project: ' + project.extraUrl;
  }

  if (project.limitation) {
    answer += '\n\nA note about the demonstration: ' + project.limitation;
  }

  return answer;
}

function recommendProjects(text) {
  const found = findProjects(text, 2);

  if (!found.length) return null;

  lastRecommendedProjects = found;

  let answer = 'A couple of examples may be relevant to what you have in mind:\n\n';

  found.forEach((project, index) => {
    answer += (index + 1) + '. ' + projectDescription(project) + '\n\n';
  });

  answer +=
    'These are portfolio examples to show the type of work and thinking involved. ' +
    'They are not automatically ready-made commercial products. ' +
    'Are you looking for something similar, or do you have a different idea in mind?';

  return answer;
}

function showMoreProjects() {
  if (!lastRecommendedProjects.length) {
    return 'Tell me what type of solution you are interested in and I’ll look for the most relevant examples.';
  }

  const alreadyShown = new Set(
    lastRecommendedProjects.map(project => project.id)
  );

  const alternatives = projects
    .filter(project => !alreadyShown.has(project.id))
    .slice(0, 3);

  if (!alternatives.length) {
    return 'You have seen the most relevant examples I can suggest for that topic. You can explore the full portfolio here: ' + WEBSITE;
  }

  let answer = 'Here are a few other projects you may find interesting:\n\n';

  alternatives.forEach((project, index) => {
    answer += (index + 1) + '. ' + projectDescription(project) + '\n\n';
  });

  answer += 'You can explore more of Cindy’s work here: ' + WEBSITE;

  lastRecommendedProjects = alternatives;

  return answer;
}


/* -------------------- SKYE'S PERSONALITY -------------------- */

function skyeAnswer(text) {
  if (matches(text, [
    /who are you/,
    /what are you/,
    /are you a dog/,
    /tell me about yourself/,
    /your name/,
    /are you real/
  ])) {
    return 'I’m Skye! Cindy’s four-legged office supervisor, tennis-ball enthusiast and unofficial idea inspector. I help visitors learn about Cindy’s digital solutions, projects and services. I’m a real dog, but this chat is an automated website feature rather than a human or a fully AI-powered chatbot.';
  }

  if (matches(text, [
    /how old are you/,
    /your age/,
    /how old is skye/
  ])) {
    return 'I’m around 13 years old. Still quite capable of supervising a tennis-ball situation, though I do appreciate a sensible nap between important duties.';
  }

  if (matches(text, [
    /what breed are you/,
    /what kind of dog/,
    /are you a xolo/,
    /mexican hairless/
  ])) {
    return 'I’m a female Xoloitzcuintli, also known as a Mexican hairless dog. A rather distinctive look, don’t you think?';
  }

  if (matches(text, [
    /who is your owner/,
    /who do you belong to/,
    /who is your human/,
    /who is cindy to you/
  ])) {
    return 'Cindy is my person. She is my human, my family and, naturally, the person responsible for keeping my tennis-ball supply and treats under control.';
  }

  if (matches(text, [
    /what is your favourite food/,
    /what is your favorite food/,
    /what treats do you like/,
    /do you like biltong/,
    /do you like steak/,
    /do you like chicken/,
    /do you like roasted chicken/
  ])) {
    return 'My favourite treats include steak, biltong and chicken. Roasted chicken is especially hard to resist. I also appreciate a good braai atmosphere. I have excellent taste, obviously.';
  }

  if (matches(text, [
    /do you like playing/,
    /what do you do for fun/,
    /what are your hobbies/,
    /do you like balls/,
    /do you play fetch/
  ])) {
    return 'I love playing fetch with a ball, especially a tennis ball. I also enjoy soccer, my teddy bears and being around the people I know. A little playtime makes for a very good day.';
  }

  if (matches(text, [
    /are you friendly/,
    /what are you like/,
    /your personality/,
    /are you shy/,
    /are you reserved/
  ])) {
    return 'I’m a little reserved at first, but I have my own quiet charm. I like to observe before deciding whether someone deserves my full attention. A tennis ball can speed up that decision considerably.';
  }

  return null;
}


/* =========================================================
   CINDY – PUBLIC PROFESSIONAL AND PERSONAL PROFILE
   ========================================================= */

function aboutCindyAnswer(text) {
  const privateEmploymentQuestion = matches(text, [
    /where does cindy work/,
    /where is cindy employed/,
    /who does cindy work for/,
    /who is her employer/,
    /what company does she work for/,
    /what is her current job/,
    /what does she do at work/,
    /what is she doing for work/,
    /what is cindy currently doing/,
    /what is cindy doing at the moment/,
    /what industry does she currently work in/,
    /where is her workplace/,
    /tell me about her current employment/,
    /what are her current duties/,
    /what does she do in her day job/
  ]);

  if (privateEmploymentQuestion) {
    return 'Cindy keeps her current employment and workplace details private. I can tell you about her independent digital solutions work, portfolio, practical experience and the types of projects she enjoys building.';
  }

  if (matches(text, [
    /is cindy married/,
    /is she married/,
    /is cindy engaged/,
    /is she engaged/,
    /does cindy have a partner/,
    /is cindy single/,
    /relationship status/,
    /who is cindy dating/
  ])) {
    return 'Cindy keeps her private relationship life personal, so I don’t share or speculate about that. I’m happy to tell you about her work, interests and the kind of person she is.';
  }

  if (matches(text, [
    /where is cindy based/,
    /where does cindy live/,
    /where are you based/,
    /where is she located/,
    /what town is cindy in/,
    /what city is cindy in/,
    /does cindy work remotely/,
    /can she work remotely/,
    /remote work/,
    /service area/
  ])) {
    return 'Cindy is based in Centurion, South Africa. She is open to remote projects and providing digital services remotely, so location does not necessarily need to be a barrier.';
  }

  if (matches(text, [
    /what is cindy like/,
    /what kind of person is cindy/,
    /describe cindy/,
    /tell me about cindy as a person/,
    /what is she like as a person/,
    /her personality/,
    /what is her character/,
    /is cindy nice/,
    /is she friendly/
  ])) {
    return 'Cindy is creative, caring, determined and very persistent. She is someone who likes to see things through rather than leave good ideas sitting on a to-do list forever. She can be a little stubborn when she believes something is worth getting right, but that usually comes from wanting to solve the problem properly. She is practical, curious and resourceful, and she enjoys figuring things out. She also has a caring side, particularly when it comes to animals and the people she values. In short: she has ideas, she gets stuck in, and she keeps going.';
  }

  if (matches(text, [
    /what does cindy like/,
    /what are cindys interests/,
    /what does she enjoy/,
    /what does she do outside work/,
    /what are her hobbies/,
    /what is she passionate about personally/,
    /what does cindy enjoy doing/
  ])) {
    return 'Cindy enjoys creating things, exploring ideas and turning concepts into something practical. She especially enjoys building games, interactive experiences, custom tools, websites and useful digital products. She has a soft spot for animals and dogs, and she cares deeply about the things and people that matter to her. She also enjoys learning, experimenting with new tools and finding a better way to do something.';
  }

  if (matches(text, [
    /is cindy persistent/,
    /does cindy give up/,
    /is she determined/,
    /is she stubborn/,
    /does she get things done/,
    /what are her strengths/,
    /what makes cindy different/,
    /what is she good at/
  ])) {
    return 'Persistence is definitely one of Cindy’s strengths. When she decides to build something or solve a problem, she is willing to learn, experiment, troubleshoot and keep working at it. She can be stubborn about getting something right, but she is also practical enough to rethink an approach when there is a better way. She values progress and working results over simply talking about ideas.';
  }

  if (matches(text, [
    /would you recommend cindy/,
    /why should i work with cindy/,
    /why hire cindy/,
    /what would it be like working with her/,
    /what is she like to work with/,
    /what can i expect from cindy/
  ])) {
    return 'Cindy brings curiosity, practical thinking and persistence to a project. She likes to understand what someone is trying to achieve, look at the problem from a real-world perspective and work towards something useful. She is comfortable learning new tools and exploring different approaches. She is also honest about the difference between what she has completed, what she is demonstrating and what would need further development. She would rather set realistic expectations than promise the moon and deliver a paper aeroplane.';
  }

  if (matches(text, [
    /tell me about cindy/,
    /who is cindy/,
    /about cindy/,
    /who is behind the business/,
    /who runs the business/,
    /who am i speaking to/,
    /cindys background/,
    /her background/
  ])) {
    return 'Cindy Swigelaar is an independent digital solutions builder based in Centurion, South Africa. She enjoys creating practical digital products and solving everyday business problems through websites, custom tools, interactive experiences, workflow improvements and digital assistants. She is creative, caring, resourceful and persistent. She likes taking an idea, working out how it could function in the real world and then building and refining it. Her portfolio includes business operations tools, CRM and enquiry-management demonstrations, industry-specific tools, games, websites and AI-assisted projects. She is open to remote projects and working with people beyond her local area.';
  }

  if (matches(text, [
    /what is cindy passionate about/,
    /what does cindy enjoy building/,
    /what does she like creating/,
    /what kind of projects does she like/,
    /what does she love doing/
  ])) {
    return 'Cindy particularly enjoys building things. Games, interactive experiences, custom software concepts, useful business tools and websites are all areas she finds exciting. She likes the challenge of taking an idea that might seem a little rough at first and shaping it into something people can actually use. She is also interested in practical AI applications and ways technology can make everyday work easier.';
  }

  if (matches(text, [
    /what is cindys professional background/,
    /what is her professional experience/,
    /what experience does cindy have/,
    /what skills does she have/,
    /what qualifications does she have/,
    /is cindy a software engineer/,
    /is she a developer/,
    /is she an expert/
  ])) {
    return 'Cindy is an independent digital solutions builder who develops practical portfolio projects and prototypes. Her experience and project work cover business operations, information management, digital tools, website development, interactive applications, workflow concepts, customer enquiry processes, API and data integration exposure, and AI-assisted prototyping. She is self-aware about her level of experience and does not present herself as a qualified software engineer or claim expertise she does not have. She prefers to demonstrate what she has actually built and explain clearly what a project can and cannot do.';
  }

  return null;
}


/* -------------------- GENERAL KNOWLEDGE -------------------- */

const knowledge = {
  services: {
    patterns: [
      /what services/,
      /services do you offer/,
      /what can you help/,
      /what do you offer/,
      /what can cindy do/,
      /what does the business offer/,
      /how can you help/,
      /what do you do for businesses/
    ],
    answer: () =>
      'Cindy works across four main areas:\n\n' +
      '1. Websites and online presence – business websites and online pages.\n\n' +
      '2. Custom tools and software – calculators, trackers, dashboards and purpose-built applications.\n\n' +
      '3. Workflow automation – connecting tasks and tools to reduce repetitive manual work.\n\n' +
      '4. Digital assistants – helpful assistants for customer questions and routine business processes.\n\n' +
      'She can also discuss a custom idea that does not fit neatly into one category.'
  },

  websites: {
    patterns: [
      /website/, /web site/, /web page/, /business page/,
      /online presence/, /google sites/, /landing page/,
      /business online/
    ],
    answer: () =>
      'Cindy can discuss clean, mobile-friendly websites and online business pages. The aim is to help customers understand what a business offers, find useful information and get in touch. She is also interested in interactive and motion-based website experiences, not just static pages.'
  },

  software: {
    patterns: [
      /custom software/, /software development/, /build an app/,
      /make an app/, /create an app/, /mobile app/, /web app/,
      /application/, /custom system/, /business system/,
      /tailor.?made system/, /system built/
    ],
    answer: () =>
      'Custom software is about building something around the way a business actually works. That could be a job-tracking system, a dashboard, a customer enquiry tool, a calculator or a more connected business application. Cindy prefers to understand the problem first, then work out a sensible scope before suggesting what can be built.'
  },

  tools: {
    patterns: [
      /custom tool/, /business tool/, /calculator/, /tracker/,
      /dashboard/, /form/, /record keeping/,
      /organise information/, /organize information/
    ],
    answer: () =>
      'Cindy can create practical digital tools such as calculators, trackers, forms and lightweight dashboards. These can be useful when spreadsheets or manual processes are becoming awkward, or when a business needs a tool designed for one particular job.'
  },

  automation: {
    patterns: [
      /automation/, /automate/, /workflow/,
      /repetitive task/, /manual process/, /connect apps/,
      /save time/, /follow.?up process/, /business process/
    ],
    answer: () =>
      'Workflow automation can connect everyday tasks and applications so fewer steps have to be done manually. Examples include capturing enquiries, sending reminders, updating records, organising follow-ups and moving information between tools. Cindy looks at the actual process before deciding whether automation is worthwhile.'
  },

  assistants: {
    patterns: [
      /digital assistant/, /ai assistant/, /chatbot/,
      /customer assistant/, /virtual assistant/,
      /automated assistant/, /answer customer questions/,
      /customer support/
    ],
    answer: () =>
      'Digital assistants can help answer common questions, guide customers, organise enquiries and support routine processes. The right setup depends on what the business needs. Skye is currently a rule-based website assistant demonstrating a customer-question experience. Cindy also has a separate AI Business Assistant Studio project.'
  },

  ai: {
    patterns: [
      /\bai\b/, /artificial intelligence/, /ai powered/,
      /language model/, /generative ai/
    ],
    answer: () =>
      'Cindy is exploring practical AI applications, including business assistants, customer support and AI-assisted workflows. Her portfolio includes an AI Business Assistant Studio and Zendesk customer-support assistant demonstrations. She focuses on useful applications rather than adding AI just for the sake of it.'
  },

  process: {
    patterns: [
      /how does it work/, /how do you work/,
      /what is the process/, /how do i get started/,
      /where do we start/, /what happens next/,
      /steps involved/
    ],
    answer: () =>
      'It is straightforward:\n\n' +
      '1. Tell Cindy what you need or what is causing frustration.\n\n' +
      '2. She asks questions to understand the problem and discusses a practical approach.\n\n' +
      '3. You agree on the scope before work begins.\n\n' +
      '4. The solution is built, tested and refined.\n\n' +
      'The aim is to keep things understandable and avoid unnecessary complexity.'
  },

  pricing: {
    patterns: [
      /price/, /pricing/, /how much/, /cost/, /rates/,
      /quote/, /quotation/, /estimate/, /budget/,
      /affordable/, /payment/
    ],
    answer: () =>
      'Pricing depends on the type of solution, the features involved and the amount of work required. Cindy does not publish fixed prices because projects can vary considerably. The best next step is to send her a short description of what you have in mind so she can assess the scope and discuss a quote.'
  },

  timeline: {
    patterns: [
      /how long/, /turnaround/, /delivery time/,
      /when can it be ready/, /how quickly/, /deadline/,
      /completion date/, /how soon/
    ],
    answer: () =>
      'The time required depends on the size and complexity of the project. Cindy would need to understand what you need before giving you a realistic estimate. She does not promise a turnaround time without first assessing the work.'
  },

  existing: {
    patterns: [
      /already have a website/, /existing website/,
      /existing system/, /already use/, /current system/,
      /improve my website/, /improve our process/,
      /fix my website/, /update my website/
    ],
    answer: () =>
      'Possibly! A project does not always need to start from scratch. Cindy can discuss an existing website, tool or process and explore what could be improved. She would first need to understand the platform, the problem and the changes you want.'
  },

  smallBusiness: {
    patterns: [
      /small business/, /start.?up/, /startup/,
      /sole proprietor/, /entrepreneur/, /new business/,
      /local business/
    ],
    answer: () =>
      'Small businesses are a good place for practical digital improvements. That might mean a simple website, a custom calculator, an enquiry tracker, a customer assistant or a workflow that saves time. Cindy aims to find a solution that makes sense for the business rather than introducing a complicated system it does not need.'
  },

  games: {
    patterns: [
      /game/, /gaming/, /interactive experience/,
      /play something/, /entertainment/, /fun project/
    ],
    answer: () =>
      'Games and interactive experiences are among Cindy’s favourite things to build! Her Heavy Vehicle Games portfolio includes GP Truck Aid Recovery Run, Heavy Metal Word Challenge and Workshop Snake.\n\nTry them here:\nhttps://cindy3885.github.io/Heavy-vehicle-games/'
  },

  contact: {
    patterns: [
      /contact/, /whatsapp/, /email address/, /phone number/,
      /telephone/, /speak to cindy/, /talk to cindy/,
      /get hold of/, /reach cindy/, /human/, /real person/
    ],
    answer: () =>
      'Of course! You can contact Cindy directly:\n\n' +
      'WhatsApp: ' + WHATSAPP + '\n' +
      'Email: ' + EMAIL + '\n' +
      'Phone: ' + PHONE + '\n\n' +
      'She will be able to discuss your requirements with you.'
  },

  location: {
    patterns: [
      /where are you based/, /where is cindy based/,
      /where is cindy located/, /which country/,
      /south africa/, /centurion/, /remote/
    ],
    answer: () =>
      'Cindy is based in Centurion, South Africa. She is open to remote projects and providing digital services remotely, so she can discuss suitable projects with people outside her immediate area too.'
  },

  portfolio: {
    patterns: [
      /portfolio/, /show me your work/, /see your work/,
      /examples of your work/, /projects/,
      /what have you built/, /what have you created/,
      /live examples/, /demonstrations/
    ],
    answer: () =>
      'Cindy’s portfolio includes business operations tools, CRM and enquiry-management demonstrations, websites, industry-specific tools, interactive games and AI-assisted projects.\n\n' +
      'A few examples are MotionBase, OpsDesk, Lead Capture, VANTIQ CRM, FleetSafe Pro, Custom Industry Tools, Heavy Vehicle Games and AI Business Assistant Studio.\n\n' +
      'You can explore the portfolio here:\n' + WEBSITE + '\n\n' +
      'If you tell me what kind of solution interests you, I can recommend one or two relevant examples.'
  },

  thanks: {
    patterns: [
      /^(thanks|thank you|thank u|thx|cheers)\b/,
      /that helps/, /very helpful/, /perfect thanks/, /great thanks/
    ],
    answer: () =>
      'You’re very welcome! Happy to help. If another question pops into your head, just throw it my way. I’m always ready for another round of fetch!'
  },

  goodbye: {
    patterns: [
      /^(bye|goodbye|see you|talk later|got to go|have a good day|have a nice day)\b/
    ],
    answer: () =>
      'Lovely chatting with you! Have a great day, and don’t forget to give your ideas some room to run. I’ll be right here if you need me. 🐾'
  }
};


/* -------------------- FOLLOW-UP HANDLING -------------------- */

function isFollowUp(text) {
  return matches(text, [
    /^tell me more/,
    /^more about/,
    /^can you explain/,
    /^explain that/,
    /^what about/,
    /^how about/,
    /^and what/,
    /^and how/,
    /^why is that/,
    /^what does that mean/,
    /^give me an example/,
    /^any examples/,
    /^which ones/,
    /^which projects/,
    /^is that available/,
    /^can she do that/,
    /^can you do that/,
    /^does she offer that/,
    /^do you offer that/,
    /^how does that work/,
    /^what else/,
    /^show me another/,
    /^another example/,
    /^more examples/
  ]);
}

function followUpAnswer(text) {
  if (containsAny(text, [
    'another example', 'more examples', 'show me another',
    'what else', 'other projects'
  ])) {
    return showMoreProjects();
  }

  if (containsAny(text, ['price', 'cost', 'quote', 'budget'])) {
    return knowledge.pricing.answer();
  }

  if (containsAny(text, ['contact', 'speak to her', 'talk to her', 'human'])) {
    return knowledge.contact.answer();
  }

  if (containsAny(text, ['remote', 'location', 'where'])) {
    return knowledge.location.answer();
  }

  if (lastTopic === 'projects' && lastRecommendedProjects.length) {
    return showMoreProjects();
  }

  return lastAnswer
    ? 'Certainly! ' + lastAnswer
    : 'Tell me a little more about what you would like to know.';
}


/* -------------------- TONE AND URGENCY -------------------- */

function detectTone(text) {
  if (matches(text, [
    /you are useless/,
    /stupid/,
    /idiot/,
    /shut up/,
    /what a waste/,
    /you dont know anything/,
    /this is ridiculous/,
    /terrible service/
  ])) return 'hostile';

  if (matches(text, [
    /frustrated/, /annoyed/, /confused/,
    /not working/, /doesnt work/, /does not work/,
    /this is difficult/, /i dont understand/,
    /i am stuck/, /im stuck/, /unhappy/
  ])) return 'frustrated';

  if (matches(text, [
    /please help urgently/, /urgent/, /as soon as possible/,
    /emergency/, /right away/, /immediately/
  ])) return 'urgent';

  return 'neutral';
}

function toneResponse(tone) {
  if (tone === 'hostile') {
    return 'I’m here to help, so let’s keep things respectful. I may be a dog, but I still deserve good manners! What information are you looking for?';
  }

  if (tone === 'frustrated') {
    return 'I’m sorry this is frustrating. Let’s take it one step at a time. Tell me which part you’re having trouble with, and I’ll try to point you in the right direction.';
  }

  if (tone === 'urgent') {
    return 'I’ll do my best to help you find the right next step. I can provide general information, but Cindy will need to assess anything that requires urgent project support. You can reach her directly on WhatsApp: ' + WHATSAPP;
  }

  return null;
}


/* -------------------- LEAD QUALIFICATION -------------------- */

function isPositiveInterest(text) {
  return matches(text, [
    /\byes\b/, /sounds good/, /interested/,
    /similar/, /something like that/,
    /i would like/, /lets discuss/, /let us discuss/,
    /i need/, /we need/, /can we/
  ]);
}

function isLeadIntent(text) {
  return matches(text, [
    /i need a website/,
    /we need a website/,
    /i want a website/,
    /build me a website/,
    /i need an app/,
    /i need software/,
    /i need a system/,
    /i need a tool/,
    /i need automation/,
    /help my business/,
    /looking for someone to build/,
    /looking for a developer/,
    /can cindy build/,
    /can she create/,
    /i have an idea for/,
    /i want to create/,
    /i need help with/
  ]);
}

function startLeadConversation() {
  leadStage = 'business';

  leadDetails = {
    business: '',
    requirement: '',
    outcome: ''
  };

  return 'That sounds interesting! I can help Cindy understand the enquiry. First, what is the name of your business, or what type of business is it?';
}

function handleLeadAnswer(text) {
  if (!leadStage) return null;

  if (matches(text, [/cancel/, /stop asking/, /not now/, /forget it/])) {
    leadStage = null;
    return 'No problem at all. You can ask me questions about the services or projects instead. If you would like to contact Cindy later, here is her WhatsApp link: ' + WHATSAPP;
  }

  if (leadStage === 'business') {
    leadDetails.business = text;
    leadStage = 'requirement';

    return 'Thanks! What would you like Cindy to help you with? For example, a website, custom tool, business system, workflow automation or digital assistant.';
  }

  if (leadStage === 'requirement') {
    leadDetails.requirement = text;
    leadStage = 'outcome';

    return 'Got it. What would you most like the solution to achieve or improve for your business?';
  }

  if (leadStage === 'outcome') {
    leadDetails.outcome = text;
    leadStage = null;

    const summary =
      'Hello Cindy, I would like to discuss a project.\n\n' +
      'Business: ' + leadDetails.business + '\n' +
      'Requirement: ' + leadDetails.requirement + '\n' +
      'Desired outcome: ' + leadDetails.outcome;

    const whatsappUrl =
      'https://wa.me/' + WHATSAPP_NUMBER +
      '?text=' + encodeURIComponent(summary);

    return 'Thank you! That gives Cindy a useful starting point.\n\n' +
      'You can send her the enquiry summary on WhatsApp using this link:\n' +
      whatsappUrl +
      '\n\nNothing has been sent automatically. The link opens WhatsApp so you can review and send the message yourself.';
  }

  return null;
}


/* -------------------- INTENT MATCHING -------------------- */

function findTopic(text) {
  const priority = [
    'contact',
    'pricing',
    'timeline',
    'portfolio',
    'games',
    'software',
    'tools',
    'websites',
    'automation',
    'assistants',
    'ai',
    'services',
    'process',
    'existing',
    'smallBusiness',
    'location',
    'thanks',
    'goodbye'
  ];

  for (const key of priority) {
    const item = knowledge[key];

    if (item && matches(text, item.patterns)) {
      return key;
    }
  }

  return null;
}


/* -------------------- PROJECT QUESTION DETECTION -------------------- */

function isProjectRequest(text) {
  return matches(text, [
    /show me a project/,
    /show me an example/,
    /show me examples/,
    /do you have an example/,
    /any examples/,
    /have you built/,
    /have you made/,
    /portfolio example/,
    /similar project/,
    /something similar/,
    /show me your work/
  ]);
}


/* =========================================================
   MAIN RESPONSE ENGINE
   ========================================================= */

function getAnswer(originalText) {
  const text = normalise(originalText);

  if (!text) {
    return 'I didn’t catch that. Could you try asking another way?';
  }

  // A greeting can include a real question.
  if (matches(text, [
    /^(hi|hello|hey|hiya|howzit|good morning|good afternoon|good evening|morning|afternoon|evening)\b$/
  ])) {
    lastTopic = 'greeting';

    lastAnswer =
      'Hello! Lovely to meet you! I’m Skye, Cindy’s four-legged supervisor. I’m always happy to meet new people, especially if they bring interesting questions. What can I help you with?';

    return lastAnswer;
  }

  // Skye's own profile.
  const skye = skyeAnswer(text);

  if (skye) {
    lastTopic = 'skye';
    lastAnswer = skye;
    return skye;
  }

  // Cindy's approved public profile and privacy responses.
  const cindy = aboutCindyAnswer(text);

  if (cindy) {
    lastTopic = 'aboutCindy';
    lastAnswer = cindy;
    return cindy;
  }

  // Handle tone before lead answers or topic matching.
  const tone = detectTone(text);

  if (tone === 'hostile' || tone === 'frustrated') {
    return toneResponse(tone);
  }

  // If a lead conversation is underway, continue it.
  if (leadStage) {
    const leadAnswer = handleLeadAnswer(originalText);
    if (leadAnswer) return leadAnswer;
  }

  // Requests for more project examples.
  if (matches(text, [
    /another example/,
    /more examples/,
    /show me another/,
    /other projects/
  ])) {
    lastTopic = 'projects';
    lastAnswer = showMoreProjects();
    return lastAnswer;
  }

  // Recommend relevant examples before asking for project details.
  const recommendations = recommendProjects(text);

  if (recommendations) {
    lastTopic = 'projects';
    lastAnswer = recommendations;
    return recommendations;
  }

  // Direct project catalogue request.
  if (isProjectRequest(text)) {
    lastTopic = 'portfolio';
    lastAnswer = knowledge.portfolio.answer();
    return lastAnswer;
  }

  // Follow-up questions.
  if (isFollowUp(text) && lastTopic) {
    const response = followUpAnswer(text);

    if (response) {
      lastAnswer = response;
      return response;
    }
  }

  // General business topics.
  const topic = findTopic(text);

  if (topic) {
    lastTopic = topic;
    lastAnswer = knowledge[topic].answer();
    return lastAnswer;
  }

  // Lead intent: start qualification only after a useful response
  // or when the visitor clearly asks to discuss a project.
  if (isLeadIntent(text)) {
    return startLeadConversation();
  }

  if (tone === 'urgent') {
    return toneResponse(tone);
  }

  return 'That’s an interesting question! I don’t have enough information to give you a reliable answer, and I don’t want to make something up. Cindy can help you directly on WhatsApp: ' + WHATSAPP;
}


/* -------------------- MESSAGE QUEUE -------------------- */

/*
  Every visitor message is accepted.
  A new message will not be silently dropped while Skye is
  preparing a previous reply.
*/

function send(text) {
  text = String(text || '').trim();

  if (!text) return;

  addMessage(text, 'user');

  if (input) input.value = '';

  lastQuestion = text;

  playFetch();

  conversationQueue = conversationQueue.then(() => {
    return new Promise(resolve => {
      const answer = getAnswer(text);

      setTimeout(() => {
        addMessage(answer, 'bot');
        resolve();
      }, 700);
    });
  });
}


/* -------------------- FORM AND QUICK REPLIES -------------------- */

const chatForm = document.getElementById('chatForm');

if (chatForm) {
  chatForm.addEventListener('submit', event => {
    event.preventDefault();
    send(input ? input.value : '');
  });
}

document.querySelectorAll('.quick button').forEach(button => {
  button.addEventListener('click', () => {
    send(button.dataset.q || button.textContent);
  });
});
