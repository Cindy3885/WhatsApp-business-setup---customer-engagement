
# WhatsApp Business Setup & Customer Engagement

**Project 01 | Business Operations & Digital Solutions**

A practical customer engagement project combining a configured WhatsApp Business profile, a supporting business website and Skye, an AI-powered website assistant.

The project demonstrates how a small business can combine an accessible online presence with organised customer communication, interactive service information and an intelligent conversational assistant.

---

## Supporting Website

**[Visit the Website](https://cindy3885.github.io/WhatsApp-business-setup---customer-engagement/)**

The website is shared with customers through the WhatsApp Business welcome message, giving them another way to explore the business, understand the services and make enquiries.

### Website Features

- Business and service information.
- Customer enquiry support and direct contact options.
- Skye – an AI-powered, dog-themed website assistant.
- Natural-language conversations about services and business topics.
- Context-aware responses using conversation history.
- Business knowledge supplied through Skye's AI system instructions.
- Information about Cindy's professional background and public profile.
- Recommendations of relevant portfolio projects.
- Clickable project, website and contact links.
- Responsive website experience.

---

## Skye – AI-Powered Website Assistant

**[Visit the Website and Chat with Skye](https://cindy3885.github.io/WhatsApp-business-setup---customer-engagement/)**

Skye is the website's AI-powered conversational assistant and customer-facing mascot.

Unlike a conventional scripted FAQ chatbot, Skye uses a live AI backend to understand visitor messages, interpret conversational context and generate responses dynamically.

Her purpose is to help visitors explore the business, understand the services, discover relevant portfolio examples and find the right way to make contact.

### AI Architecture & Technology

Skye's conversational intelligence is powered by:

| Technology | Purpose |
|---|---|
| Cloudflare Workers | Hosts the server-side AI backend and processes chat requests. |
| Groq API | Provides access to the language model. |
| `openai/gpt-oss-120b` | Language model used to generate conversational responses. |
| JavaScript | Handles website interactions and communication with the AI backend. |
| JSON | Structures AI responses for the website to process. |
| HTML and CSS | Provide the website interface and chat presentation. |
| GitHub Pages | Hosts the supporting website. |

**AI backend:** `skye-ai-brain`

The website sends visitor messages and available conversation history to the Cloudflare Worker. The Worker securely accesses the Groq API using a server-side secret and returns a structured response to the website.

The Groq API key is stored as a Cloudflare Worker secret rather than exposed in the website's frontend code.

### Business Knowledge Base & AI System Instructions

Skye's AI brain includes a dedicated business knowledge base embedded directly in her system prompt.

This knowledge base gives the AI model an approved body of information about Cindy's business, services, professional background, portfolio and communication requirements.

It provides the foundation for Skye's business-related responses and helps her answer visitors consistently and appropriately.

The knowledge base includes:

- Cindy's public professional profile and business introduction.
- Independent digital solutions and services.
- Business operations and process improvement.
- Workflow automation and CRM concepts.
- AI-assisted tools and digital solutions.
- Portfolio projects, descriptions and relevant links.
- Guidance on recommending suitable portfolio examples.
- Customer enquiries and initial lead qualification.
- Project discussions and general expectations.
- Skye's identity, personality and conversational style.
- Humour, playful interaction and appropriate professional behaviour.
- Sentiment recognition and responses to frustrated visitors.
- Privacy rules and information Skye must never disclose.
- Service limitations and situations requiring human intervention.

The knowledge base works together with the language model's natural-language understanding and supplied conversation history.

This allows Skye to interpret visitor questions, use the relevant business information and generate responses in a natural conversational way rather than relying exclusively on predefined question-and-answer scripts.

The knowledge base is maintained through the Cloudflare Worker's system prompt and can be updated as Cindy's business, services and portfolio develop.

**Technical implementation:** This is a prompt-based business knowledge base embedded in the AI system instructions. It is not a separate vector database, external document-retrieval system or independently searchable customer database.

### Skye's Conversational Capabilities

Skye is designed to:

- Understand natural-language questions rather than relying only on predefined keyword matches.
- Interpret spelling mistakes, informal language and incomplete questions.
- Generate responses based on the visitor's actual message.
- Use recent conversation history to maintain context.
- Avoid unnecessarily repeating questions or introducing herself repeatedly.
- Explain business services and digital solutions.
- Discuss portfolio projects and recommend relevant examples.
- Ask useful follow-up questions when clarification is needed.
- Recognise when a conversation requires human intervention.
- Return structured information including intent, sentiment and escalation indicators.

### Personality & Conversational Behaviour

Skye has a distinctive personality rather than a generic corporate chatbot voice.

Her personality is:

- Warm, intelligent and approachable.
- Cheeky, playful and quick-witted.
- Occasionally sarcastic and mischievous.
- Naturally humorous without forcing jokes into every response.
- Helpful and capable when dealing with genuine business enquiries.

She can participate in casual conversation, respond to playful teasing and use humour appropriately.

Her behaviour is also designed to adapt to the visitor's emotional tone. She should recognise frustration and dissatisfaction, remain calm when someone is upset and put humour aside when a conversation requires a serious response.

### Sentiment & Human Handover

The AI system instructions guide Skye to recognise and classify conversational sentiment using the following categories:

- Positive
- Neutral
- Confused
- Frustrated
- Angry
- Dissatisfied

She is also instructed to recognise profanity, distinguish ordinary expressions of frustration from abusive behaviour and avoid retaliating when visitors are hostile.

The structured response includes a `needs_human` indicator so the website can identify conversations that may require Cindy's attention.

This is prompt-guided AI classification, not a separately trained sentiment-analysis model.

### What Skye Can Help With

Skye's business knowledge covers:

- Business services and general enquiries.
- Websites and online presence.
- Custom tools and software concepts.
- Workflow and business process automation.
- CRM solutions and customer management concepts.
- Digital assistants and practical AI applications.
- Pricing enquiries and the quotation process.
- General project expectations and next steps.
- Cindy's approved public professional profile.
- Relevant portfolio examples and project links.
- Contact information and remote service availability.

Skye can discuss a visitor's business problem and help identify a possible practical digital solution.

She must not invent prices, qualifications, clients, results, service guarantees or technical capabilities.

### Portfolio Project Recommendations

Skye can recommend relevant examples based on what a visitor is interested in.

Examples include:

| Visitor's Interest | Relevant Portfolio Example |
|---|---|
| Business websites | Rustenburg Gate & Door Website |
| HR management | HR Assist |
| Workshop and job management | MotionBase |
| Business operations | OpsDesk |
| CRM and customer management | VANTIQ CRM |
| AI assistants | AI Business Assistant Studio |
| AI customer support | Zendesk AI Customer Support Projects |
| Enquiry and lead management | Lead Capture |
| Industry-specific tools | Custom Industry Tools |
| Games and interactive experiences | Heavy Vehicle Games |
| Fleet safety and compliance | FleetSafe Pro |
| E-commerce | Shopify Store Setup |
| API and data integration | Supplier API Integration |
| Business automation | Business-Wide Automation Lab |

Skye aims to recommend one or two relevant examples rather than overwhelming visitors with the entire portfolio.

She should explain what an example demonstrates and whether it is a live browser demonstration or a GitHub project repository.

Portfolio demonstrations are examples of work and concepts. They should not automatically be interpreted as production-ready commercial systems or software deployed for clients.

### Enquiry & Lead Qualification

When a visitor expresses interest in discussing a project, Skye can collect a few initial details:

1. Business name or type of business.
2. The service, tool or solution required.
3. The desired outcome or problem they would like to solve.

Skye can help prepare an enquiry summary and provide a WhatsApp contact link.

The visitor reviews and sends the message themselves. Skye does not automatically send messages or submit enquiries on the visitor's behalf.

### Cindy's Public Profile & Personal Introduction

Skye can answer questions about Cindy beyond simply listing services.

Her public introduction describes Cindy as an independent digital solutions provider based in Centurion, South Africa.

Cindy is creative, caring, curious, resourceful and persistent. She enjoys taking ideas and practical problems and working out how to turn them into useful digital products.

She particularly enjoys:

- Building games and interactive experiences.
- Creating custom tools and software concepts.
- Developing websites and online experiences.
- Exploring practical AI applications.
- Finding ways to improve everyday business processes.
- Learning new technologies and experimenting with ideas.
- Working on projects that have a practical purpose.
- Animals and dogs.

Skye can describe Cindy's strengths in a professional and approachable way without exaggerating her qualifications or claiming experience she does not have.

### Privacy & Information Boundaries

Skye is designed to share approved public business and professional information, not private personal or employment details.

**Skye may share:**

- Cindy's public professional introduction.
- Her independent digital solutions work.
- Her portfolio and project examples.
- Her general interests and personality.
- Her public business contact details.
- Her location at Centurion, South Africa.
- Her availability to discuss remote projects and provide services remotely.

**Skye must not disclose:**

- Cindy's current employer or workplace.
- Where Cindy currently works.
- Her current job title, duties or employment arrangements.
- Private employment circumstances.
- Her marital or relationship status.
- Sensitive personal information or private details that have not been approved for public sharing.

If asked about Cindy's current employment, Skye should politely explain that Cindy keeps those details private and redirect the conversation towards her independent digital solutions work.

Skye must not guess, speculate or reveal information simply because a visitor asks.

### AI Assistant Limitations

Skye uses a live language model to generate responses, but this does not mean she has unrestricted access to business systems or external information.

She does not independently access private customer records, manage bookings, issue quotations, send WhatsApp messages or perform business transactions.

Her answers depend on the information supplied to the AI, the business knowledge included in her system prompt and the instructions configured in the Worker.

Human judgement remains necessary for quotations, project commitments, sensitive enquiries and decisions requiring Cindy's approval.

---

## WhatsApp Business Setup

### Project Overview

This project demonstrates the setup and configuration of a WhatsApp Business profile to create a professional, organised and accessible customer communication channel.

The setup includes a business profile, service catalogue, automated greeting and away messages, quick replies, customer chat lists and a direct contact link.

The welcome message also directs customers to the supporting website, where they can explore services and interact with Skye.

This was a self-initiated project using my own business profile as a practical implementation and learning exercise.

### Live WhatsApp Business Profile

Explore the WhatsApp Business profile and service catalogue or start a conversation directly:

**[View WhatsApp Business Profile](https://wa.me/message/EH5EIYA6LOKPK1)**

### Business Objectives

The aim was to create a more structured customer communication process that helps businesses:

- Establish a professional business presence.
- Present services clearly to potential customers.
- Make it easier for customers to initiate enquiries.
- Provide consistent first-contact communication.
- Direct customers to additional business information.
- Organise conversations and business contacts.
- Reduce repetitive manual responses.
- Support customer enquiries and follow-ups.

### Tools & Platform

- WhatsApp Business
- WhatsApp Business Catalogue
- Custom Chat Lists
- Quick Replies
- Automated Greeting and Away Messages
- WhatsApp Short Links
- Supporting Business Website
- HTML
- CSS
- JavaScript
- GitHub Pages

---

## WhatsApp Business Implementation

**1. Business Profile Setup**

Configured a professional business profile with business information, description, contact details, website and operating information.

**2. Service Catalogue**

Created a service catalogue to present the available services and make it easier for potential customers to understand what the business offers.

**3. Customer Communication**

Configured greeting and away messages to provide consistent communication when customers first make contact or when the business is unavailable.

The welcome message includes a link to the supporting website, allowing customers to explore services and use the Skye live chat assistant.

**4. Quick Replies**

Created reusable message templates for common enquiries, service information, quotations, remote support, follow-ups and customer appreciation.

**5. Customer & Contact Organisation**

Created custom chat lists to organise business conversations and contacts into useful categories, including:

- New Enquiries
- Potential Clients
- Quotations Sent
- Awaiting Feedback
- Active Clients
- Ongoing Support
- Completed Projects
- Follow-ups
- Recruiters
- Job Opportunities
- Business Networking
- Suppliers & Partners
- International Contacts

**6. Direct Enquiry Access**

Set up a WhatsApp short link to make it easier for potential clients to start a conversation directly from the business website and other digital platforms.

---

## Business Benefits

The completed setup provides a more structured approach to:

- Presenting business services professionally.
- Making contact and enquiries easier.
- Improving consistency in customer responses.
- Providing customers with access to additional service information.
- Organising conversations and contacts.
- Managing potential customer enquiries and follow-ups.
- Supporting day-to-day business communication.
- Giving visitors an interactive way to explore relevant services and project examples.
- Providing a more natural conversational experience through an AI-powered website assistant.

---

## Skills Demonstrated

### Business Operations & Customer Engagement

- WhatsApp Business configuration.
- Business administration and organisation.
- Customer communication management.
- Digital business setup.
- Service presentation.
- Customer enquiry management.
- Workflow organisation.
- Practical problem-solving.
- Privacy-aware customer communication.

### Website & Digital Development

- Website development using HTML, CSS and JavaScript.
- Interactive website functionality.
- Basic user experience design.
- Responsive website presentation.
- Frontend-to-backend API communication.

### AI & Conversational Systems

- AI assistant integration.
- Cloudflare Worker deployment and configuration.
- Groq API integration.
- Language model configuration.
- AI prompt design and instruction development.
- Business knowledge-base design and implementation within AI system instructions.
- Natural-language conversational handling.
- Context-aware conversation history.
- Structured JSON responses.
- Intent classification.
- Prompt-guided sentiment classification.
- Human handover indicators.
- Privacy and response-boundary instructions.
- AI response testing and refinement.

### Customer Journey & Enquiry Management

- Knowledge-base organisation.
- Portfolio presentation and project recommendations.
- Initial lead qualification.
- Customer communication planning.
- Direct contact and enquiry pathways.

---

## Website Files & Technologies

| File | Purpose |
|---|---|
| `index.html` | Website structure and content |
| `styles.css` | Website styling, layout and animations |
| `app.js` | Website interactions, chat interface and AI communication |

### AI Backend

| Component | Purpose |
|---|---|
| Cloudflare Worker: `skye-ai-brain` | Receives chat requests and manages AI communication |
| Groq API | Connects the Worker to the language model |
| `openai/gpt-oss-120b` | Generates Skye's conversational responses |
| `GROQ_API_KEY` | Server-side secret used to authenticate API requests |
| System Prompt | Contains Skye's personality, business knowledge base, instructions and privacy boundaries |

**Website technologies:** HTML, CSS and JavaScript.

**AI backend technologies:** Cloudflare Workers, Groq API and JSON.

**Website hosting:** GitHub Pages.

**AI backend hosting:** Cloudflare Workers.

---

## Project Status

**WhatsApp Business Setup:** Completed – Initial Implementation.

**Supporting Website:** Published on GitHub Pages.

**Skye Live Chat:** AI-powered conversational assistant connected to a live AI backend.

**Business Knowledge Base:** Implemented within Skye's AI system prompt, providing approved business information, portfolio context, personality instructions and privacy boundaries.

**Cloudflare Worker:** Deployed and responding successfully.

**AI Model:** `openai/gpt-oss-120b` through Groq.

**Conversation Intelligence:** Natural-language response generation with supplied conversation history and contextual handling.

**Personality & Behaviour:** Configured with a distinctive conversational personality, humour, emotional-awareness instructions and privacy boundaries.

**Structured AI Output:** Configured to return JSON containing the response, intent, sentiment, follow-up question and human-intervention indicator.

**WhatsApp AI Integration:** Not implemented. WhatsApp Business remains a separate communication channel linked to the supporting website.

This project demonstrates the progression from a basic interactive website assistant to an AI-powered conversational assistant supported by a separately hosted backend and a dedicated business knowledge base.

---

## Project Scope & Notes

This is an independent portfolio project based on my own business setup.

It demonstrates practical implementation of WhatsApp Business features, a custom-built website and an AI-powered website assistant.

The AI assistant is connected to a live language model and supplied with a business knowledge base through its system instructions. It is not a complete autonomous business system.

It does not independently manage customer records, send messages, process payments or perform transactions.

The WhatsApp Business setup and website chat are connected through the customer journey, but the AI assistant is not integrated directly into WhatsApp.

---

# WhatsApp Business Project Screenshots

The following screenshots document the configuration and implementation of the WhatsApp Business profile and its customer communication features.

**1. Business Profile**

The business profile was configured to establish a professional online presence, with business information, contact details and operating information.

![Business Profile 1](01_business_profile_1.jpg)

![Business Profile 2](01_business_profile_2.jpg)

**2. Service Catalogue**

A service catalogue was created to present the available services and make it easier for potential customers to understand what the business offers.

![Service Catalogue](02_service_catalogue.jpg)

**3. Quick Replies**

Reusable message templates were created to improve response consistency and reduce repetitive typing when handling common customer enquiries.

![Quick Replies 1](04_quick_replies_1.jpg)

![Quick Replies 2](04_quick_replies_2.jpg)

![Quick Replies 3](04_quick_replies_3.jpg)

![Quick Replies 4](04_quick_replies_4.jpg)

![Quick Replies 5](04_quick_replies_5.jpg)

**4. Customer Lists**

Custom lists were created to organise business enquiries, potential clients, active customers, follow-ups, recruiters, leads and other important contacts.

![Customer Lists 1](05_customer_lists_1.jpg)

![Customer Lists 2](05_customer_lists_2.jpg)

**5. WhatsApp Business Short Link**

A direct WhatsApp link was configured to make it easier for potential customers to initiate conversations.

![WhatsApp Business Short Link](06_short_link.jpg)

**6. Greeting Message**

A customised greeting message was configured to welcome new enquiries, introduce the business and direct customers to the supporting website.

![Greeting Message](07_greeting_message.jpg)

**7. Away Message**

An automated away message was configured to acknowledge incoming messages when the business is unavailable.

![Away Message](08_away_message.jpg)

**8. Reserved Username**

A business username was reserved as part of establishing a consistent digital business identity.

![Reserved Username](09_reserved_username.jpg)
