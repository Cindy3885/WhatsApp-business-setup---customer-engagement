
/* =========================================================
   SKYE – DIGITAL SOLUTIONS BY CINDY SWIGELAAR
   Expanded knowledge base and conversation handler
   Version: 2.0
   ========================================================= */

// -------------------- NAVIGATION --------------------

const nav = document.getElementById('nav');
const menu = document.getElementById('menu');

if (menu && nav) {
  menu.addEventListener('click', () => nav.classList.toggle('open'));

  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => nav.classList.remove('open'));
  });
}

// Footer year
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();


// -------------------- CHAT ELEMENTS --------------------

const chat = document.getElementById('chat');
const messages = document.getElementById('messages');
const input = document.getElementById('chatInput');
const fetchBall = document.getElementById('fetchBall');

const WHATSAPP = 'https://wa.me/message/EH5EIYA6LOKPK1';
const EMAIL = 'cindy.swig26@gmail.com';
const PHONE = '076 960 8871';
const WEBSITE = 'https://sites.google.com/view/cindy-swigelaar/';

let lastTopic = null;
let lastAnswer = null;
let lastQuestion = '';
let pendingAnswer = false;


// -------------------- OPEN AND CLOSE CHAT --------------------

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


// -------------------- MESSAGE DISPLAY --------------------

function addMessage(text, who = 'bot') {
  if (!messages) return;

  const p = document.createElement('p');
  p.className = who;
  p.textContent = text;

  messages.appendChild(p);
  messages.scrollTop = messages.scrollHeight;
}


// -------------------- SKYE'S TENNIS BALL --------------------

function playFetch() {
  if (!fetchBall) return;

  fetchBall.classList.remove('fetching');

  // Restart animation if another question arrives quickly.
  void fetchBall.offsetWidth;

  fetchBall.classList.add('fetching');
}


// -------------------- TEXT HELPERS --------------------

function normalise(text) {
  return text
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


// -------------------- SKYE'S KNOWLEDGE BASE --------------------

const knowledge = {

  greeting: {
    patterns: [
      /^(hi|hello|hey|hiya|howzit|good morning|good afternoon|good evening|morning|afternoon|evening)\b/,
      /^(how are you|how are things|whats up|what is up)\b/
    ],
    answer: () =>
      'Hello! Lovely to meet you! I’m Skye, Cindy’s four-legged supervisor. I’m always happy to meet new people, especially if they bring interesting questions. What can I help you with?'
  },

  identity: {
    patterns: [
      /who are you/,
      /what are you/,
      /are you (a )?dog/,
      /tell me about yourself/,
      /your name/,
      /are you real/
    ],
    answer: () =>
      'I’m Skye! Cindy’s unofficial office supervisor, professional tennis-ball enthusiast and customer-question retriever. I help visitors find information about Cindy’s digital solutions and projects. I’m an automated website assistant, not a human or a fully AI-powered chatbot.'
  },

  personality: {
    patterns: [
      /what do you like/,
      /favourite food/,
      /favorite food/,
      /what is your favourite/,
      /what is your favorite/,
      /do you like (chicken|steak|biltong|tennis|soccer|football)/,
      /do you play/,
      /what do you do for fun/
    ],
    answer: () =>
      'Excellent question! I love playing fetch with a tennis ball and watching a good soccer game. My favourite treats are biltong, chicken and steak. But a properly roasted chicken? Now you’re speaking my language!'
  },

  aboutCindy: {
    patterns: [
      /who is cindy/,
      /tell me about cindy/,
      /about cindy/,
      /what does cindy do/,
      /who am i speaking to/,
      /who owns/,
      /the person behind/,
      /her background/,
      /cindys background/
    ],
    answer: () =>
      'Cindy Swigelaar is an independent digital solutions builder. She enjoys turning ideas and everyday business problems into practical working products. Her interests include custom software, interactive experiences, games, websites, business tools and workflow improvements. She also has hands-on experience in heavy-vehicle repair operations, information management, data capture and vehicle parts identification and mapping.'
  },

  passion: {
    patterns: [
      /what is cindy passionate about/,
      /what does cindy enjoy/,
      /what does she enjoy building/,
      /what does she like creating/,
      /what does cindy like/,
      /her passion/,
      /what kind of projects/
    ],
    answer: () =>
      'Cindy particularly enjoys creating things: custom software, interactive experiences, games, websites and systems designed around a specific need. She likes taking an idea and working out how to turn it into something people can actually use. She also enjoys finding practical ways to improve business processes.'
  },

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
      'Cindy works across four main areas:\n\n1. Websites and online presence – business websites and online pages.\n\n2. Custom tools and software – calculators, trackers, dashboards and purpose-built applications.\n\n3. Workflow automation – connecting tasks and tools to reduce repetitive manual work.\n\n4. Digital assistants – helpful assistants for customer questions and routine business processes.\n\nShe can also discuss a custom idea that does not fit neatly into one category.'
  },

  websites: {
    patterns: [
      /website/,
      /web site/,
      /web page/,
      /business page/,
      /online presence/,
      /google sites/,
      /landing page/,
      /business online/
    ],
    answer: () =>
      'Cindy can build clean, mobile-friendly websites and online business pages. The aim is to help customers understand what a business offers, find useful information and get in touch. She is also interested in interactive and motion-based website experiences, not just static pages.'
  },

  customSoftware: {
    patterns: [
      /custom software/,
      /software development/,
      /build an app/,
      /make an app/,
      /create an app/,
      /mobile app/,
      /web app/,
      /application/,
      /custom system/,
      /business system/,
      /tailor.?made system/,
      /system built/
    ],
    answer: () =>
      'Custom software is about building something around the way a business actually works. That could be a job-tracking system, a dashboard, a customer enquiry tool, a calculator or a more connected business application. Cindy prefers to understand the problem first, then work out a sensible scope before suggesting what can be built.'
  },

  tools: {
    patterns: [
      /custom tool/,
      /business tool/,
      /calculator/,
      /tracker/,
      /dashboard/,
      /form/,
      /record keeping/,
      /organise information/,
      /organize information/,
      /data capture/
    ],
    answer: () =>
      'Cindy can create practical digital tools such as calculators, trackers, forms and lightweight dashboards. These are useful when spreadsheets or manual processes are becoming awkward, or when a business needs a tool designed for one particular job.'
  },

  games: {
    patterns: [
      /game/,
      /gaming/,
      /interactive experience/,
      /play something/,
      /entertainment/,
      /fun project/
    ],
    answer: () =>
      'Games and interactive experiences are among Cindy’s favourite things to build! Her Heavy Vehicle Games portfolio includes GP Truck Aid Recovery Run, Heavy Metal Word Challenge and Workshop Snake. You can try them here:\n\nhttps://cindy3885.github.io/Heavy-vehicle-games/\n\nAnd yes, I approve of games. Especially ones involving fetch.'
  },

  automation: {
    patterns: [
      /automation/,
      /automate/,
      /workflow/,
      /repetitive task/,
      /manual process/,
      /connect apps/,
      /save time/,
      /follow.?up process/,
      /business process/
    ],
    answer: () =>
      'Workflow automation can connect everyday tasks and applications so fewer steps have to be done manually. Examples include capturing enquiries, sending reminders, updating records, organising follow-ups and moving information between tools. Cindy looks at the actual process before deciding whether automation is worthwhile.'
  },

  assistants: {
    patterns: [
      /digital assistant/,
      /ai assistant/,
      /chatbot/,
      /customer assistant/,
      /virtual assistant/,
      /automated assistant/,
      /answer customer questions/,
      /customer support/
    ],
    answer: () =>
      'Digital assistants can help answer common questions, guide customers, organise enquiries and support routine processes. The right setup depends on what the business needs. Skye is currently a rule-based website assistant demonstrating a simple customer-question experience. Cindy also has a separate AI Business Assistant Studio project.'
  },

  ai: {
    patterns: [
      /\bai\b/,
      /artificial intelligence/,
      /ai powered/,
      /artificially intelligent/,
      /language model/,
      /generative ai/
    ],
    answer: () =>
      'Cindy is exploring practical AI applications, including business assistants, customer support and AI-assisted workflows. Her portfolio includes an AI Business Assistant Studio and a Zendesk customer-support assistant demonstration. She focuses on useful applications rather than adding AI just for the sake of it.'
  },

  process: {
    patterns: [
      /how does it work/,
      /how do you work/,
      /how does the process/,
      /what is the process/,
      /how do i get started/,
      /where do we start/,
      /what happens next/,
      /steps involved/
    ],
    answer: () =>
      'It is straightforward:\n\n1. Tell Cindy what you need or what is causing frustration.\n\n2. She asks questions to understand the problem and discusses a practical approach.\n\n3. You agree on the scope before work begins.\n\n4. The solution is built, tested and refined.\n\nThe aim is to keep things understandable and avoid unnecessary complexity.'
  },

  pricing: {
    patterns: [
      /price/,
      /pricing/,
      /how much/,
      /cost/,
      /rates/,
      /quote/,
      /quotation/,
      /estimate/,
      /budget/,
      /affordable/,
      /payment/
    ],
    answer: () =>
      'Pricing depends on the type of solution, the features involved and the amount of work required. Cindy does not publish fixed prices because projects can vary considerably. The best next step is to send her a short description of what you have in mind so she can assess the scope and discuss a quote.'
  },

  timeline: {
    patterns: [
      /how long/,
      /turnaround/,
      /delivery time/,
      /when can it be ready/,
      /how quickly/,
      /deadline/,
      /completion date/,
      /how soon/
    ],
    answer: () =>
      'The time required depends on the size and complexity of the project. Cindy would need to understand what you need before giving you a realistic estimate. She does not promise a turnaround time without first assessing the work.'
  },

  existingBusiness: {
    patterns: [
      /already have a website/,
      /existing website/,
      /existing system/,
      /already use/,
      /current system/,
      /improve my website/,
      /improve our process/,
      /fix my website/,
      /update my website/,
      /work with my existing/
    ],
    answer: () =>
      'Possibly! A project does not always need to start from scratch. Cindy can discuss an existing website, tool or process and explore what could be improved. She would first need to understand the platform, the problem and what changes you want.'
  },

  smallBusiness: {
    patterns: [
      /small business/,
      /start.?up/,
      /startup/,
      /sole proprietor/,
      /entrepreneur/,
      /new business/,
      /local business/
    ],
    answer: () =>
      'Small businesses are a good place for practical digital improvements. That might mean a simple website, a custom calculator, an enquiry tracker, a customer assistant or a workflow that saves time. Cindy aims to find a solution that makes sense for the business rather than introducing a complicated system it does not need.'
  },

  heavyVehicle: {
    patterns: [
      /truck/,
      /heavy vehicle/,
      /vehicle parts/,
      /workshop/,
      /fleet/,
      /repair business/,
      /automotive/,
      /vehicle identification/,
      /parts mapping/
    ],
    answer: () =>
      'Cindy has practical experience in the heavy-vehicle repair environment, including data capture, information management and vehicle parts identification. She has worked with generic diagrams and mapped parts information to OEM and parts databases. Her portfolio also includes workshop and fleet-related digital demonstrations.'
  },

  motionBase: {
    patterns: [
      /motionbase/,
      /motion base/,
      /workshop management/,
      /workshop platform/,
      /job board/,
      /workshop jobs/
    ],
    answer: () =>
      'MotionBase is a heavy-vehicle workshop and operations management platform demonstration. It includes a dashboard, job management, workflow tracking, a visual job board, customer communication drafting, workshop calculators and reporting.\n\nIt is a browser-based demonstration. Its data is stored locally in the browser, and it is not a production-ready multi-user system with a live backend.\n\nTry it here:\nhttps://cindy3885.github.io/MotionBase/'
  },

  opsDesk: {
    patterns: [
      /opsdesk/,
      /ops desk/,
      /operations hub/,
      /operations dashboard/,
      /task management demo/
    ],
    answer: () =>
      'OpsDesk is a browser-based business operations hub demonstration. It includes contacts, enquiries and requests, tasks, workflows, approvals, follow-ups, activity tracking, reports and JSON data export/import.\n\nIt is designed to demonstrate how everyday business activity can be organised in one place. It uses local browser storage rather than a live multi-user database.\n\nTry it here:\nhttps://cindy3885.github.io/OpsDesk-business-operations-hub/'
  },

  leadCapture: {
    patterns: [
      /lead capture/,
      /leadcapture/,
      /enquiry form/,
      /inquiry form/,
      /enquiry tracking/,
      /lead tracking/,
      /google forms/,
      /google sheets/
    ],
    answer: () =>
      'The Lead Capture project demonstrates a simple enquiry workflow using Google Forms and Google Sheets. It captures enquiries and tracks details such as source, status, outcome, priority, responsibility and follow-up. It also includes a dashboard. The demonstration uses fictional data.'
  },

  fleetSafe: {
    patterns: [
      /fleetsafe/,
      /fleet safe/,
      /fleet safety/,
      /vehicle compliance/,
      /driver compliance/,
      /risk assessment/,
      /vehicle inspection/,
      /incident recording/
    ],
    answer: () =>
      'FleetSafe Pro is a fleet safety and compliance application demonstration. It covers vehicle and driver records, hazard identification, risk assessments, inspections, incident recording, corrective actions and compliance information.'
  },

  customIndustry: {
    patterns: [
      /custom industry/,
      /gate automation/,
      /electric fencing/,
      /garage door/,
      /property security/,
      /security tools/
    ],
    answer: () =>
      'Custom Industry Tools is a collection of digital tools for industries such as gate automation, electric fencing, garage doors and property security. The portfolio currently includes twenty tools, with further collections being developed.\n\nExplore it here:\nhttps://cindy3885.github.io/Custom_Industry_Tools/'
  },

  assistantStudio: {
    patterns: [
      /assistant studio/,
      /business assistant studio/,
      /ai business assistant/,
      /ai assistant studio/,
      /assistant agents/,
      /business manager assistant/
    ],
    answer: () =>
      'The AI Business Assistant Studio is a working portfolio application demonstrating AI assistants and AI-assisted business workflows. It combines a browser-based interface with a Google Apps Script backend and GroqCloud. You can explore the live studio here:\n\nhttps://cindy3885.github.io/AI-Business-Assistant-Agent-Studio/studio/'
  },

  zara: {
    patterns: [
      /\bzara\b/,
      /zendesk/,
      /support assistant/,
      /support ticket/,
      /ticket summar/,
      /ticket categor/,
      /customer support workflow/
    ],
    answer: () =>
      'Zara is Cindy’s Zendesk AI customer-support assistant portfolio project. It demonstrates how support tickets can be processed and supported with AI, including ticket understanding, categorisation, urgency assessment and suggested responses. It also includes a Zendesk knowledge-base article and an Action Flow demonstration. It is a portfolio project, not a live commercial support service.'
  },

  vantIQ: {
    patterns: [
      /vantiq/,
      /crm demo/,
      /crm system/,
      /customer relationship management/,
      /sales pipeline/,
      /contact management/,
      /follow.?up management/
    ],
    answer: () =>
      'VANTIQ CRM is a browser-based CRM demonstration. It includes contacts and leads, a sales pipeline, follow-up management, communication history, reporting and an automation-centre concept. It uses fictional demonstration data and local browser storage, not a live CRM database or external messaging service.'
  },

  shopify: {
    patterns: [
      /shopify/,
      /online store/,
      /e.?commerce/,
      /ecommerce/,
      /shopping cart/,
      /online shop/,
      /product catalogue/
    ],
    answer: () =>
      'Cindy has worked on a Shopify demonstration storefront with product listings, collections, variants, SKUs, a shopping cart and checkout experience. The project did not proceed as an ongoing store because of platform costs, so she does not currently operate that store as a live business.'
  },

  api: {
    patterns: [
      /api/,
      /supplier integration/,
      /supplier data/,
      /graphql/,
      /rest api/,
      /postman/,
      /inventory synchron/,
      /stock synchron/
    ],
    answer: () =>
      'Cindy has completed a practical supplier API integration project involving REST APIs, JSON, Postman, PowerShell and the Shopify GraphQL Admin API. Supplier data was retrieved and processed, product information was mapped to Shopify variants, and inventory updates were submitted and verified for 114 variants. Confidential supplier and client details are not shared.'
  },

  portfolio: {
    patterns: [
      /portfolio/,
      /show me your work/,
      /see your work/,
      /examples of your work/,
      /projects/,
      /what have you built/,
      /what have you created/,
      /live examples/,
      /demonstrations/
    ],
    answer: () =>
      'There are several examples in Cindy’s portfolio, including:\n\n• MotionBase – workshop and operations platform demonstration.\n• OpsDesk – business operations hub.\n• Heavy Vehicle Games – interactive games.\n• Custom Industry Tools – practical industry-specific tools.\n• AI Business Assistant Studio – AI assistant demonstration.\n• FleetSafe Pro – fleet safety and compliance demonstration.\n• Lead Capture – enquiry tracking workflow.\n• VANTIQ CRM – CRM demonstration.\n\nYou can visit Cindy’s portfolio here:\n' + WEBSITE + '\n\nAsk me about any individual project if you would like more detail.'
  },

  experience: {
    patterns: [
      /experience/,
      /qualifications/,
      /professional background/,
      /is cindy a developer/,
      /software engineer/,
      /is she qualified/,
      /coding experience/,
      /technical skills/,
      /what skills/
    ],
    answer: () =>
      'Cindy is an independent digital solutions builder with practical experience in business operations, information management, data capture, vehicle parts identification, digital tools and AI-assisted prototyping. She builds and tests portfolio applications and practical solutions using a range of digital tools. She does not present herself as a professional software engineer or claim expertise she does not have.'
  },

  location: {
    patterns: [
      /where are you/,
      /where is cindy/,
      /where are you based/,
      /location/,
      /which country/,
      /south africa/,
      /do you work remotely/,
      /service area/
    ],
    answer: () =>
      'Cindy is based in South Africa. If you have a project in mind, contact her to discuss the requirements and whether the work can be handled remotely.'
  },

  contact: {
    patterns: [
      /contact/,
      /whatsapp/,
      /email address/,
      /phone number/,
      /telephone/,
      /speak to cindy/,
      /talk to cindy/,
      /get hold of/,
      /reach cindy/,
      /human/,
      /real person/
    ],
    answer: () =>
      'Of course! You can contact Cindy directly:\n\nWhatsApp: ' + WHATSAPP + '\nEmail: ' + EMAIL + '\nPhone: ' + PHONE + '\n\nShe will be able to discuss your requirements with you.'
  },

  thanks: {
    patterns: [
      /^(thanks|thank you|thank u|thx|cheers)\b/,
      /that helps/,
      /very helpful/,
      /perfect thanks/,
      /great thanks/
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


// -------------------- FOLLOW-UP HANDLING --------------------

const followUpPatterns = [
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
  /^what else/
];

function isFollowUp(text) {
  return matches(text, followUpPatterns);
}

function followUpAnswer(text) {
  if (!lastTopic || !lastAnswer) return null;

  const topic = lastTopic;

  if (containsAny(text, ['example', 'examples', 'for example'])) {
    const examples = {
      websites: 'For example, a small business could have a website explaining its services, showing its contact details and making it easy for customers to enquire.',
      customSoftware: 'Examples include a job tracker, a customer enquiry system, a booking tool, a business dashboard or a calculator designed around a particular industry.',
      tools: 'Examples include a quote calculator, job-costing calculator, inspection checklist, enquiry register or stock tracker.',
      automation: 'For example, a website enquiry could be captured in a spreadsheet, assigned to someone, and added to a follow-up list instead of being manually copied between systems.',
      assistants: 'An assistant could answer common customer questions, collect basic enquiry details, explain services or help staff find information.',
      games: 'You can try GP Truck Aid Recovery Run, Heavy Metal Word Challenge and Workshop Snake in the Heavy Vehicle Games collection.'
    };

    return examples[topic] || lastAnswer;
  }

  if (containsAny(text, ['price', 'cost', 'quote', 'budget'])) {
    return knowledge.pricing.answer();
  }

  if (containsAny(text, ['contact', 'speak to her', 'talk to her', 'human'])) {
    return knowledge.contact.answer();
  }

  if (containsAny(text, ['website', 'link', 'try it', 'open it'])) {
    if (topic === 'motionBase') return knowledge.motionBase.answer();
    if (topic === 'opsDesk') return knowledge.opsDesk.answer();
    if (topic === 'customIndustry') return knowledge.customIndustry.answer();
    if (topic === 'assistantStudio') return knowledge.assistantStudio.answer();
    if (topic === 'games') return knowledge.games.answer();
    return 'You can find Cindy’s portfolio here: ' + WEBSITE;
  }

  return 'Certainly! ' + lastAnswer;
}


// -------------------- TONE AND URGENCY --------------------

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
    /frustrated/,
    /annoyed/,
    /confused/,
    /not working/,
    /doesnt work/,
    /does not work/,
    /this is difficult/,
    /i dont understand/,
    /i am stuck/,
    /im stuck/,
    /unhappy/
  ])) return 'frustrated';

  if (matches(text, [
    /please help urgently/,
    /urgent/,
    /as soon as possible/,
    /emergency/,
    /right away/,
    /immediately/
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


// -------------------- INTENT MATCHING --------------------

function findTopic(text) {
  const priority = [
    'contact',
    'pricing',
    'timeline',
    'portfolio',
    'motionBase',
    'opsDesk',
    'leadCapture',
    'fleetSafe',
    'customIndustry',
    'assistantStudio',
    'zara',
    'vantIQ',
    'shopify',
    'api',
    'games',
    'heavyVehicle',
    'customSoftware',
    'tools',
    'websites',
    'automation',
    'assistants',
    'ai',
    'services',
    'process',
    'aboutCindy',
    'passion',
    'experience',
    'smallBusiness',
    'location',
    'personality',
    'identity',
    'thanks',
    'goodbye'
  ];

  for (const key of priority) {
    const item = knowledge[key];

    if (matches(text, item.patterns)) {
      return key;
    }
  }

  return null;
}


// -------------------- ANSWER GENERATION --------------------

function getAnswer(originalText) {
  const text = normalise(originalText);

  if (!text) {
    return 'I didn’t catch that. Could you try asking another way?';
  }

  // Friendly greetings should never trigger a handover.
  if (matches(text, knowledge.greeting.patterns)) {
    lastTopic = 'greeting';
    lastAnswer = knowledge.greeting.answer();
    return lastAnswer;
  }

  // Respond calmly to hostile or frustrated messages.
  const tone = detectTone(text);

  if (tone === 'hostile' || tone === 'frustrated') {
    return toneResponse(tone);
  }

  // Handle an immediate follow-up using the previous subject.
  if (isFollowUp(text) && lastTopic) {
    const response = followUpAnswer(text);
    if (response) return response;
  }

  // Match a known topic.
  const topic = findTopic(text);

  if (topic) {
    lastTopic = topic;
    lastAnswer = knowledge[topic].answer();
    return lastAnswer;
  }

  // Urgent requests should receive a useful route to Cindy.
  if (tone === 'urgent') {
    return toneResponse(tone);
  }

  // Don't pretend to know something that isn't in the knowledge base.
  return 'That’s an interesting question! I don’t have enough information to give you a reliable answer, and I don’t want to make something up. Cindy can help you directly on WhatsApp: ' + WHATSAPP;
}


// -------------------- SEND A MESSAGE --------------------

function send(text) {
  text = text.trim();

  if (!text || pendingAnswer) return;

  addMessage(text, 'user');

  if (input) input.value = '';

  lastQuestion = text;

  playFetch();
  pendingAnswer = true;

  const answer = getAnswer(text);

  // Match the gentle tennis-ball animation.
  setTimeout(() => {
    addMessage(answer, 'bot');
    pendingAnswer = false;
  }, 1350);
}


// -------------------- FORM AND QUICK REPLIES --------------------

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
