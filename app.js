
// Navigation
const nav = document.getElementById('nav');

document.getElementById('menu').addEventListener('click', () => {
  nav.classList.toggle('open');
});

nav.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => nav.classList.remove('open'));
});

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Chat elements
const chat = document.getElementById('chat');
const messages = document.getElementById('messages');
const input = document.getElementById('chatInput');
const fetchBall = document.getElementById('fetchBall');

// Open and close chat
function openChat() {
  chat.classList.add('open');
  chat.setAttribute('aria-hidden', 'false');
  input.focus();
}

function closeChat() {
  chat.classList.remove('open');
  chat.setAttribute('aria-hidden', 'true');
}

document.getElementById('launcher').onclick = openChat;
document.getElementById('openChat').onclick = openChat;
document.getElementById('close').onclick = closeChat;

// Frequently asked questions and answers
const answers = [
  [
    /service|offer|help/i,
    'I can point you towards four areas: websites and online presence, custom business tools, workflow automation, and digital assistants. Tell Cindy what you want to improve and she can help you decide where to start.'
  ],
  [
    /process|work|start|step/i,
    'It starts with a conversation about what is getting in the way. Cindy suggests a practical approach that fits your needs and budget, then builds, tests and refines the solution with you.'
  ],
  [
    /quote|price|cost|budget/i,
    'Pricing depends on what you need and the scope of work. Send Cindy a short description on WhatsApp so she can understand the project.'
  ],
  [
    /website|web page|online/i,
    'Cindy can help with clean, mobile-friendly websites and business pages that explain what you offer and make it easy for customers to contact you.'
  ],
  [
    /automation|workflow|repetitive|admin/i,
    'Workflow automation connects everyday tasks and apps to reduce manual steps, improve follow-ups and keep information moving.'
  ],
  [
    /tool|calculator|tracker|form/i,
    'Custom business tools can include calculators, trackers, forms and lightweight dashboards designed around a specific business task.'
  ],
  [
    /assistant|chatbot|chat/i,
    'Digital assistants can answer common questions, organise enquiries and support routine processes. Skye is a simple example of an automated FAQ assistant.'
  ],
  [
    /contact|whatsapp|message|human|cindy/i,
    'You can contact Cindy directly on WhatsApp: https://wa.me/message/EH5EIYA6LOKPK1'
  ]
];

// Add a message to the chat
function add(text, who) {
  const p = document.createElement('p');
  p.className = who;
  p.textContent = text;
  messages.appendChild(p);
  messages.scrollTop = messages.scrollHeight;
}

// Make Skye's tennis ball bounce gently in one spot
function playFetch() {
  if (!fetchBall) return;

  fetchBall.classList.remove('fetching');

  // Restart the animation even when questions are submitted quickly
  void fetchBall.offsetWidth;

  fetchBall.classList.add('fetching');
}

// Submit a question and retrieve an answer
function send(text) {
  text = text.trim();

  if (!text) return;

  // Show the visitor's question
  add(text, 'user');

  // Clear the input
  input.value = '';

  // Skye bounces her ball while preparing the answer
  playFetch();

  // Find the best matching FAQ answer
  const found = answers.find(item => item[0].test(text));

  // Display the answer after the ball animation
  setTimeout(() => {
    add(
      found
        ? found[1]
        : 'Thanks for your question. I may not have that detail, but Cindy can help directly on WhatsApp: https://wa.me/message/EH5EIYA6LOKPK1',
      'bot'
    );
  }, 1350);
}

// Handle typed questions
document.getElementById('chatForm').addEventListener('submit', event => {
  event.preventDefault();
  send(input.value);
});

// Handle quick-reply buttons
document.querySelectorAll('.quick button').forEach(button => {
  button.addEventListener('click', () => {
    send(button.dataset.q);
  });
});
