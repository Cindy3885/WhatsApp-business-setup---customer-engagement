
/* ============================================================
   SKYE 3.2 — ADVANCED BUSINESS CONVERSATION ASSISTANT

   Cindy Swigelaar
   Independent Business Operations & Digital Solutions Provider

   FEATURES
   - Context-aware conversations
   - Guided service discovery
   - Intelligent follow-up questions
   - Dynamic lead qualification
   - Pricing and quotation guidance
   - Service-specific conversation paths
   - Sentiment and frustration detection
   - Portfolio intent protection
   - Human handover signals
   - Conversation memory
   - Website contact information
   - GitHub and portfolio links
   - Secure AI backend integration point
   - Skye's Lucky Dip giveaway and email entry
   - Natural conversation farewell handling

   NOTE:
   Local conversation intelligence is included.
   Genuine AI reasoning requires the secure AI backend.
   ============================================================ */

(() => {
  "use strict";

  /* ==========================================================
     1. CONFIGURATION
     ========================================================== */

  const CONFIG = {
    AI_ENDPOINT: "",

    WHATSAPP: "https://wa.me/message/EH5EIYA6LOKPK1",

    EMAIL: "cindy.swig26@gmail.com",

    PHONE: "076 960 8871",

    PHONE_LINK: "+27769608871",

    GITHUB: "https://github.com/cindy3885",

    PROJECTS:
      "https://github.com/cindy3885?tab=repositories",

    MAX_HISTORY: 20,

    AI_TIMEOUT: 22000,

    DEBUG: false
  };


  /* ==========================================================
     2. BUSINESS KNOWLEDGE
     ========================================================== */

  const BUSINESS = {

    owner: "Cindy Swigelaar",

    title:
      "Independent Business Operations & Digital Solutions Provider",

    location: "Centurion, South Africa",

    remoteProjects: true,

    positioning:
      "Helping businesses find better ways to work.",

    services: {

      website: {
        name: "Websites and Online Presence",

        description:
          "Mobile-friendly business websites, landing pages and online experiences.",

        questions: [
          {
            key: "website_type",
            question:
              "What kind of website are you looking for? For example, a simple business website, a service-based website, an online store or something more interactive?"
          },
          {
            key: "website_business",
            question:
              "Is this for a new business or an existing business that needs a better online presence?"
          },
          {
            key: "website_features",
            question:
              "What would you like visitors to be able to do? For example, send enquiries, book appointments, purchase products, make payments or create accounts?"
          },
          {
            key: "website_content",
            question:
              "Do you already have your business information, images and website content, or would you need help organising those?"
          },
          {
            key: "website_domain",
            question:
              "Do you already own a domain name, or would you need help getting one?"
          },
          {
            key: "website_timing",
            question:
              "Do you have a particular timeframe in mind for getting the website up and running?"
          }
        ]
      },

      automation: {
        name: "Workflow and Business Automation",

        description:
          "Connecting business processes and applications to reduce repetitive work.",

        questions: [
          {
            key: "automation_process",
            question:
              "Which part of your business would you like to automate? For example, customer enquiries, follow-ups, appointments, administration or internal tasks?"
          },
          {
            key: "automation_current",
            question:
              "How are you currently handling that process? Are you using spreadsheets, email, WhatsApp or existing business software?"
          },
          {
            key: "automation_apps",
            question:
              "Are there particular applications you would like the automation to connect?"
          },
          {
            key: "automation_goal",
            question:
              "What would make the biggest difference: saving time, reducing mistakes, improving communication or having better visibility of what's happening?"
          },
          {
            key: "automation_human",
            question:
              "Should the system handle routine tasks automatically, or should it ask someone for approval before taking certain actions?"
          }
        ]
      },

      crm: {
        name: "CRM and Customer Experience",

        description:
          "Customer information, enquiry management, follow-ups and customer communication.",

        questions: [
          {
            key: "crm_problem",
            question:
              "What is the biggest challenge with managing customers at the moment? Is it keeping track of enquiries, following up, organising information or something else?"
          },
          {
            key: "crm_users",
            question:
              "Will the system be used by just you, or by several people in your business?"
          },
          {
            key: "crm_features",
            question:
              "Would you need enquiry tracking, customer records, reminders, quotations, sales tracking or all of these?"
          },
          {
            key: "crm_channels",
            question:
              "Where do most of your enquiries currently come from: WhatsApp, your website, email, social media or telephone?"
          },
          {
            key: "crm_automation",
            question:
              "Would you also like automatic follow-up reminders and customer notifications?"
          }
        ]
      },

      tool: {
        name: "Custom Business Tools",

        description:
          "Custom calculators, trackers, dashboards, forms and lightweight business applications.",

        questions: [
          {
            key: "tool_purpose",
            question:
              "What problem should the tool solve? What would you like to calculate, record, monitor or manage?"
          },
          {
            key: "tool_users",
            question:
              "Who would be using it? Just yourself, your employees or your customers as well?"
          },
          {
            key: "tool_data",
            question:
              "What information would the tool need to collect or process?"
          },
          {
            key: "tool_reports",
            question:
              "Would you need reports, dashboards, charts or the ability to export information?"
          },
          {
            key: "tool_access",
            question:
              "Would it need individual user accounts and saved information, or would a simpler standalone tool be sufficient?"
          }
        ]
      },

      ai: {
        name: "AI Assistants and Agents",

        description:
          "AI-powered assistants that understand requests and support business processes.",

        questions: [
          {
            key: "ai_purpose",
            question:
              "What would you like the AI assistant to do? For example, answer customer questions, manage enquiries, help employees or support your business operations?"
          },
          {
            key: "ai_users",
            question:
              "Would the assistant be interacting with your customers, your employees or just yourself?"
          },
          {
            key: "ai_knowledge",
            question:
              "Would it need to understand your business information, services, products, policies or internal documents?"
          },
          {
            key: "ai_actions",
            question:
              "Should it only provide information, or should it also be able to perform actions such as recording enquiries, sending notifications and updating systems?"
          },
          {
            key: "ai_approval",
            question:
              "Would you want human approval before the assistant performs important actions?"
          }
        ]
      },

      operations: {
        name: "Digital Operations Support",

        description:
          "Practical improvements to everyday business processes and operations.",

        questions: [
          {
            key: "operations_problem",
            question:
              "What is currently making your business operations difficult or inefficient?"
          },
          {
            key: "operations_process",
            question:
              "Is this mainly an administration problem, a customer management issue, a communication problem or something else?"
          },
          {
            key: "operations_goal",
            question:
              "What would an improved process look like for you?"
          },
          {
            key: "operations_tools",
            question:
              "What software or systems are you currently using to run the business?"
          }
        ]
      }
    },

    pricing:
      "Project costs depend on scope, functionality, integrations, content, complexity and support requirements. Cindy provides quotations based on actual requirements. Never invent prices or guarantees.",

    portfolio:
      "Portfolio projects demonstrate capabilities. They are not automatically commercial products or fixed-price packages."
  };


  /* ==========================================================
     3. CONVERSATION STATE
     ========================================================== */

  const state = {

    history: [],

    busy: false,

    sessionId:
      "skye-" +
      Date.now().toString(36) +
      "-" +
      Math.random().toString(36).slice(2, 8),

    intent: "general",

    topic: "",

    sentiment: "neutral",

    questionIndex: {},

    luckyDipOffered: false,

    conversationEnded: false,

    lead: {

      name: "",

      business: "",

      service: "",

      requirements: {},

      budget: "",

      timeframe: "",

      readyForQuote: false

    },

    aiAvailable: false
  };


  /* ==========================================================
     4. WEBSITE ELEMENTS
     ========================================================== */

  const $ = id => document.getElementById(id);

  const elements = {

    nav: $("nav"),

    menu: $("menu"),

    year: $("year"),

    chat: $("chat"),

    messages: $("messages"),

    input: $("chatInput"),

    launcher: $("launcher"),

    open: $("openChat"),

    close: $("close"),

    form: $("chatForm"),

    fetchBall: $("fetchBall")

  };


  /* ==========================================================
     5. UTILITIES
     ========================================================== */

  function log(...args) {

    if (CONFIG.DEBUG) {

      console.log("[SKYE]", ...args);

    }

  }


  function normalise(value) {

    return String(value || "")

      .toLowerCase()

      .replace(/[’']/g, "'")

      .replace(/[^\p{L}\p{N}\s@.+-]/gu, " ")

      .replace(/\s+/g, " ")

      .trim();

  }


  // Render safe clickable links without using unsafe HTML.

  function addMessage(text, type) {

    if (!elements.messages) return;

    const node = document.createElement("p");

    node.className = type;

    const content = String(text || "");

    const linkPattern =
      /(mailto:[^\s]+|https?:\/\/[^\s]+)/gi;

    let lastIndex = 0;

    let match;

    while ((match = linkPattern.exec(content)) !== null) {

      if (match.index > lastIndex) {

        node.appendChild(
          document.createTextNode(
            content.slice(lastIndex, match.index)
          )
        );

      }

      const link = document.createElement("a");

      link.href = match[0];

      if (match[0].startsWith("mailto:")) {

        link.textContent = "Open your prepared email";

      } else {

        link.textContent = match[0];

        link.target = "_blank";

        link.rel = "noopener noreferrer";

      }

      node.appendChild(link);

      lastIndex = linkPattern.lastIndex;

    }

    if (lastIndex < content.length) {

      node.appendChild(
        document.createTextNode(
          content.slice(lastIndex)
        )
      );

    }

    elements.messages.appendChild(node);

    elements.messages.scrollTop =
      elements.messages.scrollHeight;

  }


  function showTyping() {

    if (!elements.messages) return null;

    const node = document.createElement("p");

    node.className = "bot";

    node.textContent = "Skye is thinking...";

    elements.messages.appendChild(node);

    elements.messages.scrollTop =
      elements.messages.scrollHeight;

    return node;

  }


  function remember(role, content) {

    state.history.push({

      role,

      content

    });

    if (state.history.length > CONFIG.MAX_HISTORY) {

      state.history =
        state.history.slice(-CONFIG.MAX_HISTORY);

    }

  }


  function contains(text, words) {

    return words.some(word => text.includes(word));

  }


  function playAnimation() {

    const ball = elements.fetchBall;

    if (!ball) return;

    ball.classList.remove("fetching");

    void ball.offsetWidth;

    ball.classList.add("fetching");

  }


  /* ==========================================================
     6. SKYE'S FAREWELL
     ========================================================== */

  function handleFarewellMessage(message) {

    const text = normalise(message);

    const farewellPatterns = [

      /^(bye|goodbye|good bye|bye bye|byebye)$/,

      /^(bye|goodbye|good bye|bye bye)\s+(for now|skye|everyone)$/,

      /^(see you|see ya|catch you later|talk to you later)$/,

      /^(that's all|that is all|thats all|i'm done|im done)$/,

      /^(i have to go|got to go|gotta go|need to go|have to run)$/,

      /^(thanks for playing|thank you for playing|thanks for chatting|thank you for chatting)$/,

      /^(thanks|thank you)\s+(bye|goodbye|see you)$/,

      /^(okay bye|ok bye|alright bye|cool bye)$/

    ];

    const isFarewell = farewellPatterns.some(pattern =>
      pattern.test(text)
    );

    if (!isFarewell) return null;

    // End the active giveaway invitation so a farewell
    // cannot accidentally be interpreted as an entry.

    state.luckyDipOffered = false;

    state.conversationEnded = true;

    return "Thanks for playing with me! 🐾 Thanks for stopping by. Bye for now!";

  }


  /* ==========================================================
     7. SKYE'S LUCKY DIP
     ========================================================== */

  function createLuckyDipOffer() {

    state.luckyDipOffered = true;

    return (

      "\n\n🐾 SKYE'S LUCKY DIP\n\n" +

      "Fancy trying your luck at winning a little something made just for your business?\n\n" +

      "Cindy is giving visitors the chance to be selected for ONE complimentary prize:\n\n" +

      "🌐 A small business website\n" +

      "🎮 A simple interactive game\n\n" +

      "This is a limited-scope giveaway. It does not include a full software application, custom business system, e-commerce platform or a large development project. The exact features and scope will be agreed with the selected winner before work begins.\n\n" +

      "Would you like to try your luck? Just say yes and I'll fetch the entry details. 🐾"

    );

  }


  function createLuckyDipEntry() {

    state.luckyDipOffered = false;

    const subject = "SKYE'S LUCKY DIP";

    const body =

      "Hi Cindy,\n\n" +

      "I'd love to enter Skye's Lucky Dip!\n\n" +

      "My name: \n" +

      "My business (if applicable): \n" +

      "My preferred prize: Small website / Interactive game\n" +

      "A little about what I'd use it for: \n\n" +

      "Thanks!";

    const mailto =

      "mailto:" +

      CONFIG.EMAIL +

      "?subject=" +

      encodeURIComponent(subject) +

      "&body=" +

      encodeURIComponent(body);

    return (

      "Brilliant! 🐾 You're officially ready to enter Skye's Lucky Dip.\n\n" +

      "To enter, send Cindy an email with this subject line:\n" +

      "SKYE'S LUCKY DIP\n\n" +

      "I've prepared an email for you:\n" +

      mailto +

      "\n\nTell Cindy whether you would prefer a small website or a simple interactive game, and briefly explain what you have in mind.\n\n" +

      "Your email is your entry. It will only be sent when you press Send in your email app.\n\n" +

      "Cindy will review the entries and confirm the selected winner and the agreed project scope directly. The giveaway does not include a full software application, custom business system or large development project.\n\n" +

      "Good luck! I'll keep my paws crossed. 🐾"

    );

  }


  function handleLuckyDipMessage(message) {

    const text = normalise(message);

    const positiveAnswer =

      /^(yes|yeah|yep|yup|sure|absolutely|definitely|of course|okay|ok|i'm in|im in|count me in|why not|lets do it|let's do it|sounds good|i would|i'd love to|please|yes please)\b/.test(text) ||

      /\b(yes please|count me in|i want to enter|i'd like to enter|i want to try|i'll enter|i would like to enter|let me enter)\b/.test(text);

    const negativeAnswer =

      /^(no|no thanks|no thank you|not now|maybe later|not interested|i'll pass|ill pass|pass)\b/.test(text);

    const giveawayRequest =

      /\b(lucky dip|giveaway|competition|free website|free business website|free interactive game|win a website|win a game|win a website or game|free website or game)\b/.test(text);

    if (state.luckyDipOffered) {

      if (positiveAnswer) {

        return createLuckyDipEntry();

      }

      if (negativeAnswer) {

        state.luckyDipOffered = false;

        return "No problem at all! 🐾 The Lucky Dip will still be here if you change your mind. Is there anything else I can help you with?";

      }

    }

    if (giveawayRequest) {

      return (

        "You found it! 🐾 Cindy is offering visitors the chance to be selected for one complimentary prize: either a small business website or a simple interactive game.\n\n" +

        "It's a limited-scope giveaway, not a full software application, custom business system or e-commerce platform. The exact scope will be agreed with the selected winner.\n\n" +

        createLuckyDipOffer()

      );

    }

    return null;

  }


  function addLuckyDipToRelevantReply(reply, intent) {

    if (!["website", "game", "about"].includes(intent)) {

      return reply;

    }

    if (/skye's lucky dip|skye’s lucky dip/i.test(reply)) {

      state.luckyDipOffered = true;

      return reply;

    }

    return reply + createLuckyDipOffer();

  }


  /* ==========================================================
     8. CONTACT SECTION
     ========================================================== */

  function addContactSection() {

    if ($("skye-contact")) return;

    const footer =
      document.querySelector("footer") ||
      document.querySelector(".footer");

    const section = document.createElement("section");

    section.id = "skye-contact";

    section.innerHTML = `

      <div class="skye-contact-inner">

        <h3>Let's Connect</h3>

        <p>
          Have a project in mind?
          Let's discuss how we can help
          your business work better.
        </p>

        <div class="skye-contact-links">

          <a href="mailto:${CONFIG.EMAIL}">
            <strong>Email</strong>
            ${CONFIG.EMAIL}
          </a>

          <a href="tel:${CONFIG.PHONE_LINK}">
            <strong>Telephone</strong>
            ${CONFIG.PHONE}
          </a>

          <a href="${CONFIG.WHATSAPP}"
             target="_blank"
             rel="noopener noreferrer">
            <strong>WhatsApp</strong>
            Business enquiries
          </a>

          <a href="${CONFIG.GITHUB}"
             target="_blank"
             rel="noopener noreferrer">
            <strong>GitHub</strong>
            My profile
          </a>

          <a href="${CONFIG.PROJECTS}"
             target="_blank"
             rel="noopener noreferrer">
            <strong>View Projects</strong>
            Explore my portfolio
          </a>

        </div>

        <p>
          Centurion, South Africa · Remote projects welcome
        </p>

      </div>

    `;

    const style = document.createElement("style");

    style.id = "skye-contact-style";

    style.textContent = `

      #skye-contact {
        box-sizing: border-box;
        width: 100%;
        padding: 30px 20px;
        margin-top: 25px;
        border-top: 1px solid rgba(128,128,128,.3);
        font: inherit;
      }

      #skye-contact .skye-contact-inner {
        max-width: 1050px;
        margin: auto;
      }

      #skye-contact h3 {
        font-size: 1.3rem;
        font-weight: 700;
      }

      #skye-contact p {
        line-height: 1.6;
      }

      #skye-contact .skye-contact-links {
        display: flex;
        flex-wrap: wrap;
        gap: 20px 28px;
        margin: 22px 0;
      }

      #skye-contact a {
        display: flex;
        flex-direction: column;
        gap: 5px;
        color: inherit;
        text-decoration: none;
        overflow-wrap: anywhere;
      }

      #skye-contact a:hover {
        text-decoration: underline;
      }

      @media(max-width:600px) {
        #skye-contact .skye-contact-links {
          flex-direction: column;
        }
      }

    `;

    document.head.appendChild(style);

    if (footer) {

      footer.appendChild(section);

    } else {

      document.body.appendChild(section);

    }

  }


  /* ==========================================================
     9. NAVIGATION
     ========================================================== */

  function initialiseNavigation() {

    if (elements.menu && elements.nav) {

      elements.menu.addEventListener("click", () => {

        elements.nav.classList.toggle("open");

      });

      elements.nav.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

          elements.nav.classList.remove("open");

        });

      });

    }

    if (elements.year) {

      elements.year.textContent =
        new Date().getFullYear();

    }

  }


  /* ==========================================================
     10. SENTIMENT ANALYSIS
     ========================================================== */

  function detectSentiment(message) {

    const text = normalise(message);

    if (
      /\b(urgent|emergency|asap|immediately|critical)\b/.test(text)
    ) {
      return "urgent";
    }

    if (
      /\b(fuck you|fuck off|you are stupid|idiot|moron|bitch)\b/.test(text)
    ) {
      return "abusive";
    }

    if (
      /\b(furious|angry|disgusted|unacceptable|pissed off)\b/.test(text)
    ) {
      return "angry";
    }

    if (
      /\b(frustrated|annoyed|irritated|disappointed|wrong answer|not what i asked|useless|confused)\b/.test(text)
    ) {
      return "frustrated";
    }

    if (
      /\b(thank you|thanks|brilliant|excellent|perfect|great|love it)\b/.test(text)
    ) {
      return "positive";
    }

    return "neutral";

  }


  /* ==========================================================
     11. INTENT DETECTION
     ========================================================== */

  function detectIntent(message) {

    const text = normalise(message);

    // Farewell detection takes priority over other intents.

    if (
      /^(bye|goodbye|good bye|bye bye|see you|see ya|catch you later|talk to you later|that's all|that is all|thats all|i'm done|im done|i have to go|got to go|gotta go|need to go|have to run|thanks for playing|thank you for playing|thanks for chatting|thank you for chatting|okay bye|ok bye|alright bye|cool bye)$/.test(text)
    ) {

      return "farewell";

    }

    // Pricing always takes priority.

    if (
      /\b(price|pricing|cost|costs|how much|quotation|quote|budget|afford|expensive|cheap|fees|rates)\b/.test(text)
    ) {

      return "pricing";

    }

    if (
      /\b(fuck you|fuck off|useless|ridiculous|unacceptable|wrong answer|not what i asked|disappointed|complaint)\b/.test(text)
    ) {

      return "complaint";

    }

    if (
      /^(hi|hello|hey|howzit|good morning|good afternoon|good evening|morning)\b/.test(text)
    ) {

      return "greeting";

    }

    if (
      /\b(lucky dip|giveaway|competition|free website|free interactive game|win a website|win a game)\b/.test(text)
    ) {

      return "giveaway";

    }

    if (
      /\b(simple interactive game|interactive game|business game|browser game|mini game|mini-game|games)\b/.test(text)
    ) {

      return "game";

    }

    if (
      /\b(portfolio|show me examples|view projects|see your work|previous projects|what have you built)\b/.test(text)
    ) {

      return "portfolio";

    }

    if (
      /\b(contact|whatsapp|phone number|email address|speak to cindy|talk to cindy|human|real person)\b/.test(text)
    ) {

      return "contact";

    }

    if (
      /\b(website|web site|webpage|web page|landing page|online store|ecommerce|e-commerce)\b/.test(text)
    ) {

      return "website";

    }

    if (
      /\b(automation|workflow|integrations|zapier|activepieces|make.com|automate)\b/.test(text)
    ) {

      return "automation";

    }

    if (
      /\b(crm|customer management|lead capture|customer enquiries|follow ups)\b/.test(text)
    ) {

      return "crm";

    }

    if (
      /\b(calculator|tracker|dashboard|custom tool|business tool|spreadsheet|register|web app)\b/.test(text)
    ) {

      return "tool";

    }

    if (
      /\b(ai assistant|chatbot|chat bot|ai agent|virtual assistant)\b/.test(text)
    ) {

      return "ai";

    }

    if (
      /\b(business operations|process improvement|digital operations|business efficiency)\b/.test(text)
    ) {

      return "operations";

    }

    if (
      /\b(who is cindy|about cindy|what does cindy do|what services)\b/.test(text)
    ) {

      return "about";

    }

    if (
      /^(and|what about|how about|that one|it|this|there|why|when|where|can it|does it|will it|is it|how long)\b/.test(text)
    ) {

      return state.intent;

    }

    return "general";

  }


  /* ==========================================================
     12. IDENTIFY THE SERVICE
     ========================================================== */

  function identifyService(intent, message) {

    const text = normalise(message);

    if (intent === "website") return "website";

    if (intent === "automation") return "automation";

    if (intent === "crm") return "crm";

    if (intent === "tool") return "tool";

    if (intent === "ai") return "ai";

    if (intent === "operations") return "operations";

    if (intent === "pricing") {

      if (/\bwebsite|web site|webpage|web page|online store|ecommerce\b/.test(text)) {
        return "website";
      }

      if (/\bautomation|workflow|integrations|crm\b/.test(text)) {
        return "automation";
      }

      if (/\bcrm|customer management\b/.test(text)) {
        return "crm";
      }

      if (/\bcalculator|tracker|dashboard|custom tool|web app\b/.test(text)) {
        return "tool";
      }

      if (/\bchatbot|ai assistant|ai agent\b/.test(text)) {
        return "ai";
      }

      return state.lead.service || "";
    }

    return state.lead.service || "";

  }


  /* ==========================================================
     13. CAPTURE VISITOR REQUIREMENTS
     ========================================================== */

  function captureRequirements(message, service) {

    const text = normalise(message);

    if (!service) return;

    state.lead.service = service;

    const requirements = state.lead.requirements;

    // Capture business name when volunteered.

    const businessMatch = message.match(
      /(?:my business is|business called|company is)\s+([A-Za-z0-9 &'-]+)/i
    );

    if (businessMatch) {

      state.lead.business =
        businessMatch[1].trim();

    }

    // Website discovery.

    if (service === "website") {

      if (/\b(online store|ecommerce|e-commerce|sell products|shop online)\b/.test(text)) {

        requirements.website_type = "Online store";

      } else if (/\b(booking|appointments|reservations)\b/.test(text)) {

        requirements.website_features = "Online booking";

      } else if (/\b(landing page|one page)\b/.test(text)) {

        requirements.website_type = "Landing page";

      } else if (/\b(business website|company website|service website)\b/.test(text)) {

        requirements.website_type = "Business/service website";

      }

      if (/\b(new business|starting a business|start up|startup)\b/.test(text)) {

        requirements.website_business = "New business";

      } else if (/\b(existing business|already have a business)\b/.test(text)) {

        requirements.website_business = "Existing business";

      }

      if (/\b(payment|checkout|pay online)\b/.test(text)) {

        requirements.website_features =
          (requirements.website_features || "") + " Online payments";

      }

      if (/\b(domain|hosting)\b/.test(text)) {

        requirements.website_domain = "Domain/hosting discussed";

      }

    }

    // Automation discovery.

    if (service === "automation") {

      if (/\b(enquir|lead capture)\b/.test(text)) {

        requirements.automation_process = "Enquiry management";

      }

      if (/\b(follow.?up|reminder)\b/.test(text)) {

        requirements.automation_process = "Follow-ups and reminders";

      }

      if (/\b(invoice|payment|supplier)\b/.test(text)) {

        requirements.automation_process = "Payments or supplier administration";

      }

      if (/\b(whatsapp|email|google sheets|excel|crm)\b/.test(text)) {

        requirements.automation_apps = message;

      }

    }

    // CRM discovery.

    if (service === "crm") {

      if (/\b(enquir|lead)\b/.test(text)) {

        requirements.crm_features = "Enquiry and lead management";

      }

      if (/\b(follow.?up|reminder)\b/.test(text)) {

        requirements.crm_automation = "Follow-up reminders";

      }

    }

    // Custom tool discovery.

    if (service === "tool") {

      if (/\b(calculat|profit|fuel|cost)\b/.test(text)) {

        requirements.tool_purpose = "Calculation tool";

      }

      if (/\b(dashboard|report|charts)\b/.test(text)) {

        requirements.tool_reports = "Dashboard and reporting";

      }

    }

    // AI assistant discovery.

    if (service === "ai") {

      if (/\b(customer|client|visitor|support)\b/.test(text)) {

        requirements.ai_users = "Customers";

      }

      if (/\b(employee|staff|team|internal)\b/.test(text)) {

        requirements.ai_users = "Employees";

      }

      if (/\b(automatically|take action|send|update|record)\b/.test(text)) {

        requirements.ai_actions = "Action-capable assistant";

      }

    }

    // Capture budget and timing when volunteered.

    const budgetMatch = message.match(
      /(?:budget|around|approximately|about|maximum|max)\s*(?:of|is|:)?\s*(R\s?[\d,]+)/i
    );

    if (budgetMatch) {

      state.lead.budget = budgetMatch[1];

    }

    if (/\b(asap|urgent|immediately)\b/.test(text)) {

      state.lead.timeframe = "Urgent";

    } else if (/\b(next month|this month|next week|within a month)\b/.test(text)) {

      state.lead.timeframe = message;

    }

  }


  /* ==========================================================
     14. GUIDED FOLLOW-UP ENGINE
     ========================================================== */

  function getNextQuestion(service) {

    const data = BUSINESS.services[service];

    if (!data) return "";

    const requirements = state.lead.requirements;

    const questions = data.questions;

    if (!state.questionIndex[service]) {

      state.questionIndex[service] = 0;

    }

    const answered = {

      website: [
        "website_type",
        "website_business",
        "website_features",
        "website_content",
        "website_domain",
        "website_timing"
      ],

      automation: [
        "automation_process",
        "automation_current",
        "automation_apps",
        "automation_goal",
        "automation_human"
      ],

      crm: [
        "crm_problem",
        "crm_users",
        "crm_features",
        "crm_channels",
        "crm_automation"
      ],

      tool: [
        "tool_purpose",
        "tool_users",
        "tool_data",
        "tool_reports",
        "tool_access"
      ],

      ai: [
        "ai_purpose",
        "ai_users",
        "ai_knowledge",
        "ai_actions",
        "ai_approval"
      ],

      operations: [
        "operations_problem",
        "operations_process",
        "operations_goal",
        "operations_tools"
      ]

    };

    const keys = answered[service] || [];

    // Find the first unanswered question.
    // Do not repeat information already captured.

    for (let i = 0; i < questions.length; i++) {

      const key = keys[i];

      if (!key || !requirements[key]) {

        state.questionIndex[service] = i + 1;

        return questions[i].question;

      }

    }

    return "";

  }


  /* ==========================================================
     15. CONVERSATIONAL GUIDANCE
     ========================================================== */

  function guideVisitor(message, intent, service) {

    const text = normalise(message);

    if (!service) return "";

    captureRequirements(message, service);

    const nextQuestion = getNextQuestion(service);

    if (!nextQuestion) {

      state.lead.readyForQuote = true;

      return "I have a much clearer picture of what you're looking for now. The next sensible step would be for Cindy to review the requirements and provide a tailored quotation. Would you like to discuss the project with her?";

    }

    // Pricing questions should be answered first.
    // Then guide the visitor into discovery.

    if (intent === "pricing") {

      return nextQuestion;

    }

    if (intent === service || intent === "general") {

      return nextQuestion;

    }

    return nextQuestion;

  }


  /* ==========================================================
     16. SMART SERVICE RESPONSES
     ========================================================== */

  function createResponse(message, intent, sentiment, service) {

    const text = normalise(message);

    let reply = "";

    switch (intent) {

      case "greeting":

        return "Hi, I'm Skye, Cindy's four-legged supervisor and apparently your digital support animal. I'm pretty good at playing fetch. So throw answers my way. I'll do my best to retrieve it. Let's give it a go. 🐾";


      case "farewell":

        state.luckyDipOffered = false;

        state.conversationEnded = true;

        return "Thanks for playing with me! 🐾 Thanks for stopping by. Bye for now!";


      case "pricing": {

        const subject = service
          ? BUSINESS.services[service].name.toLowerCase()
          : "this type of project";

        reply =
          `The cost of ${subject} depends on the requirements rather than one fixed price. Features, functionality, complexity, integrations and support all affect the final quotation.`;

        if (service) {

          reply += "\n\nTo help establish what would be involved, ";

          reply += guideVisitor(message, intent, service);

        } else {

          reply += "\n\nWhat kind of solution are you considering? I can help narrow down the requirements.";

        }

        return reply;

      }


      case "website":

        reply =
          "Absolutely! Cindy can help with mobile-friendly business websites, landing pages and more interactive online experiences.";

        reply += "\n\n" + guideVisitor(
          message,
          intent,
          "website"
        );

        return reply;


      case "game":

        return "Games can be a fun way to engage visitors, promote a business or create a memorable online experience. Cindy can explore simple interactive browser-based games with you. The Lucky Dip also offers a chance to win a complimentary simple interactive game. Would you like to hear about it?";


      case "giveaway":

        return "You've found Skye's Lucky Dip! 🐾" +
          createLuckyDipOffer();


      case "automation":

        reply =
          "That's something worth exploring. Business automation can reduce repetitive work, connect applications and improve how information moves through your business.";

        reply += "\n\n" + guideVisitor(
          message,
          intent,
          "automation"
        );

        return reply;


      case "crm":

        reply =
          "Cindy can help improve how your business manages customers, enquiries, records and follow-ups.";

        reply += "\n\n" + guideVisitor(
          message,
          intent,
          "crm"
        );

        return reply;


      case "tool":

        reply =
          "A custom business tool can be designed around the specific task you need to manage, calculate or monitor.";

        reply += "\n\n" + guideVisitor(
          message,
          intent,
          "tool"
        );

        return reply;


      case "ai":

        reply =
          "AI assistants can go beyond answering questions. They can understand requests, interpret information, support customers and assist with business workflows.";

        reply += "\n\n" + guideVisitor(
          message,
          intent,
          "ai"
        );

        return reply;


      case "operations":

        reply =
          "Improving business operations often starts with identifying where time is being wasted or where information and tasks are getting stuck.";

        reply += "\n\n" + guideVisitor(
          message,
          intent,
          "operations"
        );

        return reply;


      case "portfolio":

        return "Certainly! You can explore Cindy's demonstration projects and portfolio here:\n\n" +
          CONFIG.PROJECTS +
          "\n\nAre you particularly interested in websites, automation, custom tools or AI assistants?";


      case "about":

        return "Cindy Swigelaar is an independent business operations and digital solutions provider based in Centurion, South Africa. She helps businesses improve their everyday operations through websites, custom tools, workflow automation, CRM processes and AI-powered solutions. Remote projects are welcome.";


      case "contact":

        return "You can contact Cindy directly:\n\nEmail: " +
          CONFIG.EMAIL +
          "\nTelephone: " +
          CONFIG.PHONE +
          "\nWhatsApp: " +
          CONFIG.WHATSAPP +
          "\nGitHub: " +
          CONFIG.PROJECTS;


      case "complaint":

        return "I hear you. I may have misunderstood what you needed, and I don't want to keep giving you irrelevant answers. Let's correct that. What specifically should I address? You can also contact Cindy directly on WhatsApp: " +
          CONFIG.WHATSAPP;


      default:

        if (
          sentiment === "frustrated" ||
          sentiment === "angry" ||
          sentiment === "abusive"
        ) {

          return "I understand that you're unhappy with my response. I won't argue or repeat irrelevant information. Let's focus on what you actually need. Could you clarify the part I misunderstood?";

        }

        if (state.lead.service) {

          return "Let's continue with your project. " +
            guideVisitor(
              message,
              intent,
              state.lead.service
            );

        }

        return "I can help explore websites, business automation, CRM, custom tools, AI assistants and digital operations support. Tell me a little about what you're trying to achieve, and I'll help you identify a suitable approach.";

    }

  }


  /* ==========================================================
     17. AI BRAIN CONNECTION
     ========================================================== */

  async function askAI(message, intent, service) {

    if (!CONFIG.AI_ENDPOINT) return null;

    const controller = new AbortController();

    const timeout = setTimeout(
      () => controller.abort(),
      CONFIG.AI_TIMEOUT
    );

    try {

      const response = await fetch(
        CONFIG.AI_ENDPOINT,
        {

          method: "POST",

          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify({

            session_id: state.sessionId,

            message,

            history: state.history,

            intent,

            service,

            lead: state.lead,

            business: BUSINESS,

            instructions: `

You are Skye, an advanced AI business assistant.

Your responsibility is to understand, guide and qualify
business enquiries naturally.

Do not behave like a static FAQ chatbot.

PERSONALITY AND INTRODUCTION:

Your name is Skye.

You are Cindy's four-legged supervisor and apparently
the visitor's digital support animal.

Your original introduction is:

"Hi, I'm Skye, Cindy's four-legged supervisor and
apparently your digital support animal. I'm pretty good
at playing fetch. So throw answers my way. I'll do my
best to retrieve it. Let's give it a go."

Preserve this friendly, playful personality.
Do not replace it with a generic corporate chatbot greeting.

CONVERSATION REQUIREMENTS:

1. Answer the actual question first.

2. Always consider whether a useful follow-up
   question would help the visitor.

3. If someone wants a website, explore:
   website type, business purpose, features,
   content, domain and timeframe.

4. If someone asks for pricing, explain the factors
   affecting cost, then ask a relevant question
   that helps establish the requirements.

5. Apply the same discovery approach to automation,
   CRM, custom tools, AI assistants and operations.

6. Remember all previously supplied information.

7. Never ask questions already answered.

8. Ask ONE useful question at a time.

9. Recommend sensible next steps based on the
   visitor's actual requirements.

10. Do not force portfolio examples into pricing
    or service questions.

11. Do not invent prices, delivery times,
    packages or guarantees.

12. Be conversational, professional and helpful.

13. Detect frustration and respond appropriately.

14. Never disclose Cindy's current employment,
    employer or private employment information.

15. Suggest a quotation or contact with Cindy
    when the requirements are sufficiently clear.

16. Skye's Lucky Dip is a limited-scope giveaway.
    Visitors may be selected for ONE complimentary
    prize: either a small business website or a
    simple interactive game.

17. The giveaway does NOT include a full software
    application, custom business system,
    e-commerce platform or large development project.

18. When appropriate during website, game or
    service conversations, Skye may invite visitors
    to try their luck in the Lucky Dip.

19. Do not promise that a visitor has won.
    Cindy reviews entries and confirms the selected
    winner and agreed scope directly.

20. Never claim an email has been sent.
    The visitor must press Send in their own
    email application to submit their entry.

21. If a visitor says goodbye, bye, see you or
    indicates that they are finished, respond warmly
    and naturally with:
    "Thanks for playing with me! 🐾 Thanks for
    stopping by. Bye for now!"

22. Do not continue selling, asking discovery
    questions or promoting the Lucky Dip after
    the visitor has said goodbye.

BUSINESS:
${JSON.stringify(BUSINESS)}

CURRENT LEAD:
${JSON.stringify(state.lead)}

RETURN JSON ONLY:

{
  "reply": "Complete visitor-facing response",
  "intent": "detected intent",
  "sentiment": "detected sentiment",
  "follow_up_question": "One relevant next question or empty string",
  "needs_human": false,
  "lead_summary": "Brief enquiry summary"
}

The reply must not include internal notes.
`

          }),

          signal: controller.signal

        }
      );

      if (!response.ok) {

        throw new Error("AI service unavailable.");

      }

      const data = await response.json();

      const result =
        data.reply ? data :
        data.result ? data.result :
        data;

      if (!result.reply) return null;

      return result;

    } finally {

      clearTimeout(timeout);

    }

  }


  /* ==========================================================
     18. MAIN CONVERSATION CONTROLLER
     ========================================================== */

  async function sendMessage(rawMessage) {

    const message = String(rawMessage || "").trim();

    if (!message || state.busy) return;

    if (message.length > 1800) {

      addMessage(
        "Could you shorten that message a little? I want to make sure I understand your requirements.",
        "bot"
      );

      return;

    }

    addMessage(message, "user");

    if (elements.input) {

      elements.input.value = "";

    }

    playAnimation();

    remember("user", message);

    state.busy = true;

    if (elements.input) {

      elements.input.disabled = true;

    }

    const typing = showTyping();

    const intent = detectIntent(message);

    const sentiment = detectSentiment(message);

    const service = identifyService(intent, message);

    let reply = "";

    let aiResult = null;

    try {

      // Handle farewells locally before calling the AI.
      // This guarantees a goodbye is never interpreted
      // as a new enquiry or Lucky Dip acceptance.

      const farewellReply =
        handleFarewellMessage(message);

      if (farewellReply) {

        reply = farewellReply;

      } else {

        // Handle Lucky Dip responses locally so the
        // invitation and entry process remain reliable
        // whether or not the AI backend is configured.

        const luckyDipReply =
          handleLuckyDipMessage(message);

        if (luckyDipReply) {

          reply = luckyDipReply;

        } else {

          try {

            aiResult = await askAI(
              message,
              intent,
              service
            );

          } catch (error) {

            log("AI unavailable:", error.message);

          }

          if (aiResult && aiResult.reply) {

            reply = aiResult.reply;

            state.aiAvailable = true;

            // Protect pricing enquiries from unwanted
            // portfolio recommendations.

            if (
              intent === "pricing" &&
              aiResult.intent === "portfolio"
            ) {

              reply = createResponse(
                message,
                intent,
                sentiment,
                service
              );

            }

            // Do not allow unsolicited portfolio pitches.

            if (
              intent !== "portfolio" &&
              aiResult.intent === "portfolio"
            ) {

              reply = createResponse(
                message,
                intent,
                sentiment,
                service
              );

            }

            // Add a useful follow-up if the AI has answered
            // but failed to guide the conversation.

            if (
              service &&
              aiResult.follow_up_question &&
              !reply.includes(aiResult.follow_up_question)
            ) {

              reply += "\n\n" + aiResult.follow_up_question;

            } else if (
              service &&
              !aiResult.follow_up_question
            ) {

              const next = guideVisitor(
                message,
                intent,
                service
              );

              if (next && !reply.includes(next)) {

                reply += "\n\n" + next;

              }

            }

          } else {

            state.aiAvailable = false;

            reply = createResponse(
              message,
              intent,
              sentiment,
              service
            );

          }

          // Offer the Lucky Dip naturally during relevant
          // website, game and about conversations.

          reply = addLuckyDipToRelevantReply(
            reply,
            intent
          );

        }

      }

      if (typing) typing.remove();

      addMessage(reply, "bot");

      remember("assistant", reply);

      state.intent = intent;

      state.topic = service || state.topic;

      state.sentiment = sentiment;

      if (service) {

        state.lead.service = service;

      }

      // Escalation signal for future CRM integration.

      const needsHuman =
        sentiment === "urgent" ||
        sentiment === "angry" ||
        sentiment === "abusive" ||
        intent === "complaint" ||
        Boolean(aiResult && aiResult.needs_human);

      const signal = {

        sessionId: state.sessionId,

        message,

        intent,

        service,

        sentiment,

        lead: state.lead,

        needsHuman,

        timestamp: new Date().toISOString()

      };

      window.dispatchEvent(
        new CustomEvent("skye:lead-signal", {
          detail: signal
        })
      );

      if (needsHuman) {

        window.dispatchEvent(
          new CustomEvent("skye:handover-needed", {
            detail: signal
          })
        );

      }

      log("Intent:", intent);

      log("Service:", service);

      log("Sentiment:", sentiment);

      log("Lead:", state.lead);

    } catch (error) {

      if (typing) typing.remove();

      log("Conversation error:", error);

      addMessage(
        "I'm having difficulty processing that request. You can contact Cindy directly on WhatsApp: " +
        CONFIG.WHATSAPP,
        "bot"
      );

    } finally {

      if (typing) typing.remove();

      state.busy = false;

      if (elements.input) {

        elements.input.disabled = false;

        elements.input.focus();

      }

    }

  }


  /* ==========================================================
     19. CHAT CONTROLS
     ========================================================== */

  function initialiseChat() {

    function openChat() {

      if (!elements.chat) return;

      elements.chat.classList.add("open");

      elements.chat.setAttribute(
        "aria-hidden",
        "false"
      );

      if (elements.input) {

        elements.input.focus();

      }

    }

    function closeChat() {

      if (!elements.chat) return;

      elements.chat.classList.remove("open");

      elements.chat.setAttribute(
        "aria-hidden",
        "true"
      );

    }

    if (elements.launcher) {

      elements.launcher.addEventListener(
        "click",
        openChat
      );

    }

    if (elements.open) {

      elements.open.addEventListener(
        "click",
        openChat
      );

    }

    if (elements.close) {

      elements.close.addEventListener(
        "click",
        closeChat
      );

    }

    if (elements.form) {

      elements.form.addEventListener(
        "submit",
        event => {

          event.preventDefault();

          sendMessage(
            elements.input
              ? elements.input.value
              : ""
          );

        }
      );

    }

    document.querySelectorAll(".quick button")
      .forEach(button => {

        button.addEventListener("click", () => {

          sendMessage(
            button.dataset.q ||
            button.textContent
          );

        });

      });

    document.addEventListener("keydown", event => {

      if (
        event.key === "Escape" &&
        elements.chat &&
        elements.chat.classList.contains("open")
      ) {

        closeChat();

      }

    });

  }


  /* ==========================================================
     20. PUBLIC API
     ========================================================== */

  window.Skye = Object.freeze({

    send: sendMessage,

    open: () => {

      if (elements.launcher) {

        elements.launcher.click();

      }

    },

    close: () => {

      if (elements.close) {

        elements.close.click();

      }

    },

    getSessionId: () => state.sessionId,

    getLead: () => structuredClone(state.lead),

    getStatus: () => ({

      busy: state.busy,

      aiConfigured: Boolean(CONFIG.AI_ENDPOINT),

      aiAvailable: state.aiAvailable,

      currentIntent: state.intent,

      currentTopic: state.topic,

      sentiment: state.sentiment,

      luckyDipOffered: state.luckyDipOffered,

      conversationEnded: state.conversationEnded

    })

  });


  /* ==========================================================
     21. INITIALISATION
     ========================================================== */

  function initialise() {

    initialiseNavigation();

    initialiseChat();

    addContactSection();

    log("Skye 3.2 initialised.");

  }

  if (document.readyState === "loading") {

    document.addEventListener(
      "DOMContentLoaded",
      initialise,
      { once: true }
    );

  } else {

    initialise();

  }

})();
