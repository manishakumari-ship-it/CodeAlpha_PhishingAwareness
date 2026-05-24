/* ================= LOADER ================= */

window.addEventListener("load", () => {

  const loader = document.getElementById("loader");

  setTimeout(() => {

    loader.style.opacity = "0";

    setTimeout(() => {

      loader.style.display = "none";

    }, 500);

  }, 3000);

});


/* ================= LOADING TEXT ANIMATION ================= */

const loadingTexts = [

  "Initializing Security Protocol...",
  "Scanning Phishing Threats...",
  "Detecting Fake Websites...",
  "Activating Firewall Protection...",
  "Launching PhishShield..."

];

let loadIndex = 0;

const loadingText = document.getElementById("loading-text");

setInterval(() => {

  loadIndex++;

  if(loadIndex >= loadingTexts.length){

    loadIndex = 0;

  }

  loadingText.innerText = loadingTexts[loadIndex];

}, 1200);



/* ================= MOBILE MENU ================= */

const menuBtn = document.getElementById("menuBtn");

const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {

  navLinks.classList.toggle("active");

});



/* ================= URL CHECKER ================= */

function checkURL(){

  const input = document.getElementById("urlInput").value;

  const result = document.getElementById("urlResult");

  const suspiciousKeywords = [

    "login",
    "verify",
    "secure",
    "update",
    "banking",
    "paypal",
    "free",
    "gift",
    "bonus"

  ];

  const suspiciousDomains = [

    ".ru",
    ".tk",
    ".xyz",
    ".cc"

  ];

  let isSuspicious = false;

  suspiciousKeywords.forEach(keyword => {

    if(input.toLowerCase().includes(keyword)){

      isSuspicious = true;

    }

  });

  suspiciousDomains.forEach(domain => {

    if(input.toLowerCase().includes(domain)){

      isSuspicious = true;

    }

  });

  if(input.includes("http://")){

    isSuspicious = true;

  }

  if(isSuspicious){

    result.innerHTML = `
    
    ⚠ WARNING: Suspicious phishing URL detected.
    
    `;

    result.style.color = "#ff3b5c";

  }

  else{

    result.innerHTML = `
    
    ✅ URL appears safe.
    
    `;

    result.style.color = "#00ffc3";

  }

}



/* ================= QUIZ SYSTEM ================= */

const questions = [

  {

    question:"Which email looks suspicious?",

    options:[

      "support@paypal.com",
      "paypal-security-alert@gmail.com",
      "contact@amazon.in",
      "info@microsoft.com"

    ],

    answer:"paypal-security-alert@gmail.com"

  },



  {

    question:"Which URL is likely fake?",

    options:[

      "https://google.com",
      "https://amazon.in",
      "http://paypaI-login-security.xyz",
      "https://github.com"

    ],

    answer:"http://paypaI-login-security.xyz"

  },



  {

    question:"What is a common phishing tactic?",

    options:[

      "Strong encryption",
      "Urgency messages",
      "Official domains",
      "2FA protection"

    ],

    answer:"Urgency messages"

  },



  {

    question:"What should you check before clicking a link?",

    options:[

      "Sender address",
      "URL spelling",
      "HTTPS security",
      "All of the above"

    ],

    answer:"All of the above"

  }

];



let currentQuestion = 0;

let score = 0;



const questionElement = document.getElementById("question");

const optionsElement = document.getElementById("options");

const nextBtn = document.getElementById("nextBtn");

const progress = document.getElementById("progress");

const scoreBox = document.getElementById("scoreBox");



function loadQuestion(){

  resetState();

  const current = questions[currentQuestion];

  questionElement.innerText = current.question;

  progress.style.width = `${((currentQuestion)/questions.length)*100}%`;



  current.options.forEach(option => {

    const button = document.createElement("button");

    button.innerText = option;

    button.classList.add("option-btn");



    button.addEventListener("click", () => {

      selectAnswer(button, current.answer);

    });



    optionsElement.appendChild(button);

  });

}



function resetState(){

  nextBtn.style.display = "none";



  while(optionsElement.firstChild){

    optionsElement.removeChild(optionsElement.firstChild);

  }

}



function selectAnswer(button, correctAnswer){

  const buttons = document.querySelectorAll(".option-btn");



  buttons.forEach(btn => {

    btn.disabled = true;



    if(btn.innerText === correctAnswer){

      btn.style.background = "#00ffc3";

      btn.style.color = "#000";

    }

  });



  if(button.innerText === correctAnswer){

    score++;

  }

  else{

    button.style.background = "#ff3b5c";

  }



  nextBtn.style.display = "block";

}



nextBtn.addEventListener("click", () => {

  currentQuestion++;



  if(currentQuestion < questions.length){

    loadQuestion();

  }

  else{

    showScore();

  }

});



function showScore(){

  resetState();

  progress.style.width = "100%";



  questionElement.innerHTML = `
  
  🎉 Quiz Completed!
  
  `;



  scoreBox.innerHTML = `
  
  <h2>Your Score: ${score}/${questions.length}</h2>

  <p>
  Great job learning phishing awareness and cybersecurity safety!
  </p>

  `;

}



/* ================= START QUIZ ================= */

loadQuestion();



/* ================= SCROLL REVEAL ================= */

const revealElements = document.querySelectorAll(

  ".email-card, .website-card, .flip-card, .tip-card, .quiz-box, .dashboard-card"

);



window.addEventListener("scroll", revealOnScroll);



function revealOnScroll(){

  revealElements.forEach(element => {

    const windowHeight = window.innerHeight;

    const revealTop = element.getBoundingClientRect().top;

    const revealPoint = 100;



    if(revealTop < windowHeight - revealPoint){

      element.style.opacity = "1";

      element.style.transform = "translateY(0px)";

    }

  });

}



/* ================= INITIAL ANIMATION STATE ================= */

revealElements.forEach(element => {

  element.style.opacity = "0";

  element.style.transform = "translateY(50px)";

  element.style.transition = "all 0.8s ease";

});



/* ================= REPORT FORM ================= */

const reportForm = document.querySelector(".report-form");



reportForm.addEventListener("submit", (e) => {

  e.preventDefault();



  alert(

    "🚨 Phishing report submitted successfully!"

  );



  reportForm.reset();

});



/* ================= CYBER ALERT POPUPS ================= */

setInterval(() => {

  const alerts = [

    "⚠ Fake Website Attempt Blocked",
    "⚠ Suspicious Email Detected",
    "⚠ Unknown Login Attempt",
    "⚠ Malware Link Prevented"

  ];



  const randomAlert = alerts[Math.floor(Math.random()*alerts.length)];



  console.log(randomAlert);

}, 5000);



/* ================= TYPING EFFECT ================= */

const heroText = document.querySelector(".hero-left p");



const originalText = heroText.innerText;



heroText.innerText = "";



let charIndex = 0;



function typingEffect(){

  if(charIndex < originalText.length){

    heroText.innerText += originalText.charAt(charIndex);

    charIndex++;

    setTimeout(typingEffect, 20);

  }

}



typingEffect();