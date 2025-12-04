// design12/chatbot/chatbot.js - SIMPLIFIED WORKING VERSION
const landingPage = document.getElementById('landing-page');
const chatbotPage = document.getElementById('chatbot-page');
const startNowBtn = document.getElementById('start-now');
const startChatBtn = document.getElementById('start-chat');
const startDemoBtn = document.getElementById('start-demo');
const backToLandingBtn = document.getElementById('back-to-landing');
const chatMessages = document.getElementById('chat-messages');
const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');
const suggestions = document.querySelectorAll('.suggestion');

// SIMPLE FAQ dataset - basic coding questions
const faqDataset = [
    {
        question: "what is html",
        answer: "HTML stands for HyperText Markup Language. It's used to create the structure of web pages. HTML uses tags like <div>, <p>, <h1> to organize content."
    },
    {
        question: "what is css",
        answer: "CSS stands for Cascading Style Sheets. It's used to style and layout web pages - colors, fonts, spacing, and positioning of elements."
    },
    {
        question: "what is javascript",
        answer: "JavaScript is a programming language that makes web pages interactive. It can update content, animate images, and respond to user clicks."
    },
    {
        question: "how to center a div",
        answer: "To center a div: Use CSS - 'margin: 0 auto;' for horizontal centering, or use Flexbox with 'display: flex; justify-content: center; align-items: center;'"
    },
    {
        question: "how to change background color",
        answer: "Use CSS: 'background-color: blue;' or 'background-color: #0000ff;' for blue background."
    },
    {
        question: "what is a variable",
        answer: "A variable is like a container that stores data. In JavaScript: 'let name = \"John\";' In Python: 'name = \"John\"'"
    },
    {
        question: "how to create a function",
        answer: "In JavaScript: 'function myFunction() { code here }' In Python: 'def my_function(): code here'"
    },
    {
        question: "what is a loop",
        answer: "A loop repeats code multiple times. 'for' loop: repeats specific number of times. 'while' loop: repeats while condition is true."
    },
    {
        question: "how to add two numbers",
        answer: "In JavaScript: 'let sum = 5 + 3;' In Python: 'sum = 5 + 3' In Java: 'int sum = 5 + 3;'"
    },
    {
        question: "what is an array",
        answer: "An array stores multiple values in one variable. JavaScript: 'let colors = [\"red\", \"green\", \"blue\"];' Python: 'colors = [\"red\", \"green\", \"blue\"]'"
    }
];

// Simple responses for common questions
const simpleResponses = {
    "hello": ["Hello! I can help with basic coding questions. What do you want to know?", "Hi there! Ask me about HTML, CSS, JavaScript, or programming basics!"],
    "hi": ["Hello! I can help with basic coding questions. What do you want to know?", "Hi! I know about HTML, CSS, JavaScript and programming basics."],
    "hey": ["Hey! I'm here to help with coding questions. What do you need?"],
    "thanks": ["You're welcome! Happy coding!", "No problem! Come back if you have more questions."],
    "thank you": ["You're welcome! Keep learning to code!", "Happy to help! Good luck with your coding!"],
    "bye": ["Goodbye! Come back if you have more coding questions!", "See you later! Happy coding!"],
    "what is your name": ["I'm CodeBot, your coding helper!", "I'm CodeBot! I can answer basic programming questions."],
    "help": ["I can explain: HTML, CSS, JavaScript, variables, functions, loops, arrays. Just ask me anything!"]
};

// Simple word matching function
function findBestAnswer(userQuestion) {
    const question = userQuestion.toLowerCase().trim();
    
    // Check for simple responses first
    for (const [key, responses] of Object.entries(simpleResponses)) {
        if (question.includes(key)) {
            return responses[Math.floor(Math.random() * responses.length)];
        }
    }
    
    // Check for coding questions
    let bestMatch = null;
    let bestScore = 0;
    
    for (const faq of faqDataset) {
        let score = 0;
        const questionWords = question.split(' ');
        const faqWords = faq.question.split(' ');
        
        // Count matching words
        for (const word of questionWords) {
            if (faqWords.includes(word)) {
                score++;
            }
        }
        
        // Calculate percentage match
        const matchPercent = score / Math.max(questionWords.length, faqWords.length);
        
        if (matchPercent > bestScore) {
            bestScore = matchPercent;
            bestMatch = faq;
        }
    }
    
    // Return answer if good match found
    if (bestMatch && bestScore > 0.3) {
        return bestMatch.answer;
    }
    
    // Default response
    const defaultResponses = [
        "I'm not sure about that. Try asking about HTML, CSS, JavaScript, or basic programming concepts!",
        "I don't know the answer to that yet. Ask me about web development or programming basics!",
        "Can you try asking about coding basics? I know HTML, CSS, JavaScript, variables, functions, etc.",
        "I'm still learning! Try asking: 'What is HTML?' or 'How to center a div?' or 'What is a variable?'"
    ];
    
    return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
}

// Function to add message to chat
function addMessage(message, isUser) {
    const messageElement = document.createElement('div');
    messageElement.classList.add('message');
    messageElement.classList.add(isUser ? 'user-message' : 'bot-message');
    
    const now = new Date();
    const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    messageElement.innerHTML = `
        <div>${message}</div>
        <div class="message-time">${timeString}</div>
    `;
    
    chatMessages.appendChild(messageElement);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Function to handle user message
function handleUserMessage() {
    const message = userInput.value.trim();
    if (message === '') return;
    
    // Add user message
    addMessage(message, true);
    userInput.value = '';
    userInput.style.height = 'auto';
    
    // Show typing indicator
    const typingIndicator = document.createElement('div');
    typingIndicator.classList.add('message', 'bot-message');
    typingIndicator.innerHTML = `
        <div><i>CodeBot is typing...</i></div>
        <div class="message-time">${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
    `;
    chatMessages.appendChild(typingIndicator);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    
    // Get response after short delay
    setTimeout(() => {
        chatMessages.removeChild(typingIndicator);
        const response = findBestAnswer(message);
        addMessage(response, false);
    }, 800 + Math.random() * 800);
}

// Auto-resize textarea
userInput.addEventListener('input', function() {
    this.style.height = 'auto';
    this.style.height = Math.min(this.scrollHeight, 120) + 'px';
});

// Event listeners for buttons
startNowBtn.addEventListener('click', () => {
    landingPage.style.display = 'none';
    chatbotPage.style.display = 'flex';
});

startChatBtn.addEventListener('click', () => {
    landingPage.style.display = 'none';
    chatbotPage.style.display = 'flex';
});

startDemoBtn.addEventListener('click', () => {
    landingPage.style.display = 'none';
    chatbotPage.style.display = 'flex';
});

backToLandingBtn.addEventListener('click', () => {
    chatbotPage.style.display = 'none';
    landingPage.style.display = 'block';
});

sendBtn.addEventListener('click', handleUserMessage);

userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleUserMessage();
    }
});

// Click handlers for suggestion buttons
suggestions.forEach(suggestion => {
    suggestion.addEventListener('click', () => {
        userInput.value = suggestion.textContent;
        userInput.focus();
    });
});

// FAQ toggle functionality (if you have FAQ items)
const faqItems = document.querySelectorAll('.faq-item');
if (faqItems.length > 0) {
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });
            item.classList.toggle('active');
        });
    });
}

console.log("CodeBot initialized successfully! Ready to help with coding questions.");