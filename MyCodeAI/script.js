// design12/script.js - UPDATED WORKING VERSION
const landingPage = document.getElementById('landing-page');
const chatbotPage = document.getElementById('chatbot-page');
const startNowBtn = document.getElementById('start-now');
const backToLandingBtn = document.getElementById('back-to-landing');
const chatMessages = document.getElementById('chat-messages');
const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');

// SIMPLE FAQ dataset - basic coding questions
const faqDataset = [
  {
    question: "what is html",
    answer:
      "HTML (HyperText Markup Language) is the standard language used to create the basic structure of web pages. It tells the browser what each piece of content is: titles, paragraphs, images, links, buttons, forms, etc. HTML uses elements called tags like &lt;html&gt;, &lt;head&gt;, &lt;body&gt;, &lt;div&gt;, &lt;p&gt;, &lt;h1&gt;, &lt;a&gt; and many others. These tags are usually written in pairs, for example: &lt;p&gt;This is a paragraph&lt;/p&gt;. HTML itself does not control colors or layout — it mainly defines the structure and meaning of the content, while CSS and JavaScript handle design and interactivity."
  },
  {
    question: "what is css",
    answer:
      "CSS (Cascading Style Sheets) is the language used to style and visually design web pages. While HTML builds the structure, CSS decides how everything looks: colors, fonts, sizes, spacing, borders, animations, and page layout. CSS works by selecting HTML elements (for example, all &lt;p&gt; tags or a specific element with an id or class) and then applying style rules to them, like `color: red;`, `margin: 20px;`, or `display: flex;`. CSS also supports responsive design, which means the layout can adapt to different screen sizes (phone, tablet, laptop). This separation of structure (HTML) and style (CSS) makes websites easier to build and maintain."
  },
  {
    question: "what is javascript",
    answer:
      "JavaScript is a programming language that adds interactivity and dynamic behavior to web pages. HTML gives the structure, CSS gives the style, and JavaScript makes the page come alive. With JavaScript you can: respond to user actions (clicks, form submissions, key presses), change the HTML and CSS on the page without reloading, send and receive data from servers (APIs), validate forms, create animations, build games, and much more. JavaScript runs mainly in the browser, but it can also run on the server using environments like Node.js."
  },
  {
    question: "how to center a div",
    answer:
      "There are several ways to center a &lt;div&gt;, depending on what kind of centering you need.\n\nHorizontally (block element with a fixed width):\n1. Give the &lt;div&gt; a width (e.g. `width: 300px;`).\n2. Use `margin: 0 auto;` to center it horizontally inside its parent.\n\nExample:\n`div { width: 300px; margin: 0 auto; }`\n\nHorizontally AND vertically (using Flexbox on the parent container):\n`parent { display: flex; justify-content: center; align-items: center; height: 100vh; }`\nThis will center the child &lt;div&gt; both horizontally and vertically inside the parent. Flexbox is usually the cleanest modern way to center elements."
  },
  {
    question: "how to change background color",
    answer:
      "You change the background color of an element using CSS with the `background-color` property.\n\nExamples:\n• For a blue background: `background-color: blue;` or `background-color: #0000ff;` or `background-color: rgb(0, 0, 255);`\n• To change the background color of the whole page, you can style the &lt;body&gt; element: `body { background-color: #f0f0f0; }`\n\nYou can apply this style in three ways:\n1. Inline: &lt;div style=\"background-color: blue;\"&gt;...&lt;/div&gt;\n2. Internal CSS (inside &lt;style&gt; in the HTML &lt;head&gt;)\n3. External CSS file (recommended for real projects)"
  },
  {
    question: "what is a variable",
    answer:
      "A variable is a named container that stores data in a program so you can reuse and modify it. You can think of it as a labeled box where you keep a value (like a number, text, list, etc.).\n\nIn JavaScript:\n`let age = 20;`\n`const name = \"John\";`\nHere, `age` and `name` are variables. `let` is used for values that may change, and `const` for values that should not change.\n\nIn Python:\n`age = 20`\n`name = \"John\"`\nPython does not require `let` or `const`; you just write the variable name and assign a value. Variables make code easier to read, update, and reuse."
  },
  {
    question: "how to create a function",
    answer:
      "A function is a reusable block of code that performs a specific task. You define it once, then call it whenever you need it.\n\nIn JavaScript:\n`function greet(name) {`\n`  console.log(\"Hello \" + name);`\n`}`\n`greet(\"Adnane\");`\nHere, `greet` is a function that takes one parameter (`name`) and prints a message.\n\nIn Python:\n`def greet(name):`\n`    print(\"Hello \" + name)`\n`greet(\"Adnane\")`\nIn both languages, functions help you avoid repeating code and make programs easier to organize and understand."
  },
  {
    question: "what is a loop",
    answer:
      "A loop is a programming structure that lets you repeat a block of code multiple times without writing it over and over. You usually use loops when you want to perform the same action for a series of items or while a condition is true.\n\nTwo common types:\n• `for` loop: runs a set number of times or goes through each item in a collection.\n• `while` loop: keeps running as long as a condition is true.\n\nExample in JavaScript:\n`for (let i = 0; i &lt; 5; i++) {`\n`  console.log(i);`\n`}`\nThis prints numbers 0 to 4. Loops are powerful but you must be careful to avoid infinite loops (where the stopping condition is never reached)."
  },
  {
    question: "how to add two numbers",
    answer:
      "To add two numbers, you use the `+` operator.\n\nIn JavaScript:\n`let a = 5;`\n`let b = 3;`\n`let sum = a + b; // sum is 8`\nBe careful: if the values are strings (like \"5\" and \"3\"), `+` will concatenate them into \"53\". To make sure they are numbers, you can use `Number(\"5\")` or `parseInt(\"5\")`.\n\nIn Python:\n`a = 5`\n`b = 3`\n`sum = a + b  # sum is 8`\n\nIn Java:\n`int a = 5;`\n`int b = 3;`\n`int sum = a + b;`\nIn all languages, the idea is the same: the `+` operator adds numeric values together."
  },
  {
    question: "what is an array",
    answer:
      "An array is a data structure that stores multiple values in a single variable, in an ordered list. Each value has an index (position) starting from 0. Arrays are useful when you want to group related data together and access them by position.\n\nIn JavaScript:\n`let colors = [\"red\", \"green\", \"blue\"];`\n`colors[0]; // \"red\"`\n`colors[1]; // \"green\"`\nYou can add, remove, or change items using methods like `push`, `pop`, `splice`, etc.\n\nIn Python:\n`colors = [\"red\", \"green\", \"blue\"]`\n`colors[0]  # \"red\"`\nArrays (or lists in Python) make it easy to loop through items and perform operations on collections of data."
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
    "what is your name": ["I'm MyCodeAI, your coding helper!", "I'm MyCodeAI! I can answer basic programming questions."],
    "help": ["I can explain: HTML, CSS, JavaScript, variables, functions, loops, arrays. Just ask me anything!"],
    "how are you": ["I'm just a chatbot, but I'm functioning well! How can I help with coding?"]
};

// Simple word matching function
function findBestAnswer(userQuestion) {
    const question = userQuestion.toLowerCase().trim();
    console.log("User asked:", question);
    
    // Check for simple responses first
    for (const [key, responses] of Object.entries(simpleResponses)) {
        if (question.includes(key)) {
            const response = responses[Math.floor(Math.random() * responses.length)];
            console.log("Found simple response:", response);
            return response;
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
    
    console.log("Best match:", bestMatch, "Score:", bestScore);
    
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
    
    // Show typing indicator
    const typingIndicator = document.createElement('div');
    typingIndicator.classList.add('message', 'bot-message');
    typingIndicator.innerHTML = `
        <div><i>MyCodeAI is typing...</i></div>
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

// Event listeners
startNowBtn.addEventListener('click', () => {
    landingPage.style.display = 'none';
    chatbotPage.style.display = 'flex';
});

backToLandingBtn.addEventListener('click', () => {
    chatbotPage.style.display = 'none';
    landingPage.style.display = 'block';
});

sendBtn.addEventListener('click', handleUserMessage);

userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        e.preventDefault();
        handleUserMessage();
    }
});

console.log("MyCodeAI initialized successfully! Ready to help with coding questions.");