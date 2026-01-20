const cursor = document.querySelector('.cursor');
const dot = document.querySelector('.cursor-dot');

document.addEventListener('mousemove', (e) => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top = e.clientY + 'px';

  dot.style.left = e.clientX + 'px';
  dot.style.top = e.clientY + 'px';
}); 
const quizzes = {
  html: [
    {
      q: "Que signifie HTML ?",
      options: [
        "Hyper Text Markup Language",
        "High Text Machine Language",
        "Hyperlinks and Text Markup Language"
      ],
      correct: 0
    },
   
  ],

  css: [
    {
      q: "Que signifie CSS ?",
      options: [
        "Creative Style System",
        "Cascading Style Sheets",
        "Computer Style Sheets"
      ],
      correct: 1
    },
    {
      q: "Quelle propriété change la couleur du texte ?",
      options: ["font-color", "color", "text-style"],
      correct: 1
    }
  ],

  js: [
    {
      q: "JavaScript est un langage :",
      options: ["Compilé", "Interprété", "Machine"],
      correct: 1
    },
    {
      q: "Quelle fonction affiche un message ?",
      options: ["print()", "console.log()", "msg()"],
      correct: 1
    }
  ]
};

function loadQuiz(type) {
  document.querySelectorAll(".quiz-btn").forEach(btn =>
    btn.classList.remove("active")
  );
  event.target.classList.add("active");

  const quiz = quizzes[type];
  let html = "";

  quiz.forEach((item, index) => {
    html += `
      <div class="quiz-question">${index + 1}. ${item.q}</div>
      <div class="quiz-answers">
        ${item.options
          .map(
            (opt, i) =>
              `<button onclick="checkAnswer(this, ${i}, ${item.correct})">${opt}</button>`
          )
          .join("")}
      </div>
      <hr style="margin:25px 0; border-color: rgba(51,153,255,0.2);">
    `;
  });

  document.getElementById("quiz-container").innerHTML = html;
}

function checkAnswer(btn, selected, correct) {
  const buttons = btn.parentElement.querySelectorAll("button");
  buttons.forEach(b => (b.disabled = true));

  if (selected === correct) {
    btn.classList.add("correct");
  } else {
    btn.classList.add("wrong");
    buttons[correct].classList.add("correct");
  }
}

// Load HTML quiz by default
loadQuiz("html");
