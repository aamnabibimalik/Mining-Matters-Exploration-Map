/* =========================================================
   CRITICAL MINERAL QUEST: EXPLORE CANADA
   script.js
   ========================================================= */


/* =========================================================
   1. MINERAL INFORMATION
   ========================================================= */

const minerals = {

  nickel: {
    name: "Nickel",
    location: "Ontario, Canada",
    image: "https://placehold.co/600x450?text=Nickel",
    description:
      "Nickel is a strong, corrosion-resistant metal used in many modern technologies.",
    use:
      "Nickel is used in stainless steel, batteries and other metal products.",
    importance:
      "It helps make durable materials and is important in some rechargeable battery technologies.",
    funFact:
      "The Sudbury region of Ontario is one of Canada's best-known nickel-producing areas."
  },

  copper: {
    name: "Copper",
    location: "British Columbia, Canada",
    image: "https://placehold.co/600x450?text=Copper",
    description:
      "Copper is a reddish metal that conducts electricity extremely well.",
    use:
      "Copper is used in electrical wiring, electronics, buildings, vehicles and renewable-energy systems.",
    importance:
      "Because electricity travels easily through copper, it is essential to electrical infrastructure.",
    funFact:
      "Copper can be recycled again and again while keeping its useful properties."
  },

  lithium: {
    name: "Lithium",
    location: "Quebec, Canada",
    image: "https://placehold.co/600x450?text=Lithium",
    description:
      "Lithium is a lightweight element that has become important in rechargeable battery technology.",
    use:
      "Lithium is widely used in rechargeable batteries found in phones, laptops and electric vehicles.",
    importance:
      "It plays an important role in energy storage and many modern portable technologies.",
    funFact:
      "Lithium is the lightest metal on the periodic table."
  },

  graphite: {
    name: "Graphite",
    location: "Quebec, Canada",
    image: "https://placehold.co/600x450?text=Graphite",
    description:
      "Graphite is a naturally occurring form of carbon with unusual electrical and physical properties.",
    use:
      "Graphite is used in batteries, lubricants, industrial materials and pencils.",
    importance:
      "Graphite is especially important in the anodes of many lithium-ion batteries.",
    funFact:
      "Graphite and diamond are both made of carbon, but their atoms are arranged differently."
  },

  potash: {
    name: "Potash",
    location: "Saskatchewan, Canada",
    image: "https://placehold.co/600x450?text=Potash",
    description:
      "Potash refers to potassium-rich minerals and products commonly used in agriculture.",
    use:
      "Most potash is used to make fertilizer for crops.",
    importance:
      "Potassium is an essential plant nutrient that helps crops grow and stay healthy.",
    funFact:
      "Saskatchewan is internationally known for its large potash resources."
  },

  cobalt: {
    name: "Cobalt",
    location: "Ontario, Canada",
    image: "https://placehold.co/600x450?text=Cobalt",
    description:
      "Cobalt is a metallic element used in specialized alloys and some rechargeable batteries.",
    use:
      "Cobalt is used in batteries, superalloys, tools and other industrial applications.",
    importance:
      "It can improve battery stability and helps specialized alloys perform under demanding conditions.",
    funFact:
      "The town of Cobalt, Ontario, was named after the metal."
  }

};


/* =========================================================
   2. GAME STATE
   ========================================================= */

let currentMineral = null;

let collectedMinerals = [];

let matchingQuestionIndex = 0;
let matchingScore = 0;

let trueFalseQuestionIndex = 0;
let trueFalseScore = 0;

let quizQuestionIndex = 0;
let quizScore = 0;


/* =========================================================
   3. QUESTIONS
   ========================================================= */

const matchingQuestions = [

  {
    clue:
      "This mineral is widely used in rechargeable batteries and is the lightest metal.",
    answer: "Lithium"
  },

  {
    clue:
      "This reddish metal is an excellent conductor of electricity.",
    answer: "Copper"
  },

  {
    clue:
      "This mineral is an important material in many lithium-ion battery anodes.",
    answer: "Graphite"
  },

  {
    clue:
      "This mineral is widely associated with fertilizer and crop growth.",
    answer: "Potash"
  },

  {
    clue:
      "This metal is commonly used in stainless steel and some rechargeable batteries.",
    answer: "Nickel"
  },

  {
    clue:
      "A famous Ontario mining town shares its name with this metal.",
    answer: "Cobalt"
  }

];


const trueFalseQuestions = [

  {
    question:
      "Graphite and diamond are both forms of carbon.",
    answer: true,
    explanation:
      "Correct. They are both carbon, but their atoms are arranged differently."
  },

  {
    question:
      "Potash is mainly used to make electrical wiring.",
    answer: false,
    explanation:
      "Correct. Potash is mainly used in fertilizer."
  },

  {
    question:
      "Copper is useful because it conducts electricity well.",
    answer: true,
    explanation:
      "Correct. Copper is an excellent electrical conductor."
  },

  {
    question:
      "Lithium is heavier than most other metals.",
    answer: false,
    explanation:
      "Correct. Lithium is the lightest metal."
  }

];


const quizQuestions = [

  {
    question:
      "Which mineral is strongly associated with Saskatchewan and fertilizer?",
    options: [
      "Nickel",
      "Potash",
      "Graphite",
      "Copper"
    ],
    answer: "Potash"
  },

  {
    question:
      "Which mineral is especially important for carrying electricity through wires?",
    options: [
      "Copper",
      "Lithium",
      "Potash",
      "Cobalt"
    ],
    answer: "Copper"
  },

  {
    question:
      "Which mineral is a form of carbon?",
    options: [
      "Nickel",
      "Lithium",
      "Graphite",
      "Copper"
    ],
    answer: "Graphite"
  },

  {
    question:
      "Which mineral shares its name with an Ontario town?",
    options: [
      "Potash",
      "Copper",
      "Cobalt",
      "Graphite"
    ],
    answer: "Cobalt"
  },

  {
    question:
      "Which of these is the lightest metal?",
    options: [
      "Nickel",
      "Copper",
      "Lithium",
      "Cobalt"
    ],
    answer: "Lithium"
  }

];


/* =========================================================
   4. ELEMENTS
   ========================================================= */

const screens =
  document.querySelectorAll(".screen");

const startButton =
  document.getElementById("start-button");

const challengeButton =
  document.getElementById("challenge-button");

const beginChallengeButton =
  document.getElementById("begin-challenge-button");

const restartButton =
  document.getElementById("restart-button");

const mapLocations =
  document.querySelectorAll(".map-location");

const modal =
  document.getElementById("mineral-modal");

const closeModalButton =
  document.getElementById("close-modal");

const modalOverlay =
  document.querySelector(".modal-overlay");

const collectButton =
  document.getElementById("collect-button");


/* =========================================================
   5. SCREEN SWITCHING
   ========================================================= */

function showScreen(screenID) {

  screens.forEach(screen => {
    screen.classList.remove("active-screen");
  });

  const requestedScreen =
    document.getElementById(screenID);

  requestedScreen.classList.add("active-screen");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

}


/* =========================================================
   6. START GAME
   ========================================================= */

startButton.addEventListener("click", () => {

  showScreen("explore-screen");

});


/* =========================================================
   7. OPEN MINERAL
   ========================================================= */

mapLocations.forEach(location => {

  location.addEventListener("click", () => {

    const mineralID =
      location.dataset.mineral;

    openMineral(mineralID);

  });

});


function openMineral(mineralID) {

  currentMineral = mineralID;

  const mineral =
    minerals[mineralID];

  document.getElementById("mineral-name").textContent =
    mineral.name;

  document.getElementById("mineral-location").textContent =
    mineral.location;

  document.getElementById("mineral-description").textContent =
    mineral.description;

  document.getElementById("mineral-use").textContent =
    mineral.use;

  document.getElementById("mineral-importance").textContent =
    mineral.importance;

  document.getElementById("mineral-fun-fact").textContent =
    mineral.funFact;

  const image =
    document.getElementById("mineral-image");

  image.src =
    mineral.image;

  image.alt =
    mineral.name + " mineral";


  if (collectedMinerals.includes(mineralID)) {

    collectButton.textContent =
      "Already in Backpack";

    collectButton.disabled =
      true;

  } else {

    collectButton.textContent =
      "Add to Backpack";

    collectButton.disabled =
      false;

  }


  modal.classList.add("open");

  modal.setAttribute(
    "aria-hidden",
    "false"
  );

}


/* =========================================================
   8. CLOSE MINERAL
   ========================================================= */

function closeMineral() {

  modal.classList.remove("open");

  modal.setAttribute(
    "aria-hidden",
    "true"
  );

}


closeModalButton.addEventListener(
  "click",
  closeMineral
);


modalOverlay.addEventListener(
  "click",
  closeMineral
);


document.addEventListener(
  "keydown",
  event => {

    if (event.key === "Escape") {
      closeMineral();
    }

  }
);


/* =========================================================
   9. COLLECT MINERAL
   ========================================================= */

collectButton.addEventListener(
  "click",
  () => {

    if (!currentMineral) {
      return;
    }

    if (
      collectedMinerals.includes(
        currentMineral
      )
    ) {
      return;
    }


    collectedMinerals.push(
      currentMineral
    );


    unlockBackpackMineral(
      currentMineral
    );


    markLocationDiscovered(
      currentMineral
    );


    updateProgress();


    collectButton.textContent =
      "Added to Backpack!";

    collectButton.disabled =
      true;


    setTimeout(
      closeMineral,
      650
    );

  }
);


/* =========================================================
   10. BACKPACK
   ========================================================= */

function unlockBackpackMineral(
  mineralID
) {

  const backpackItem =
    document.getElementById(
      `backpack-${mineralID}`
    );

  backpackItem.classList.remove(
    "locked"
  );

  backpackItem.classList.add(
    "unlocked"
  );


  const mineralName =
    backpackItem.querySelector(
      ".backpack-name"
    );

  mineralName.textContent =
    minerals[mineralID].name;

}


/* =========================================================
   11. MAP DISCOVERY
   ========================================================= */

function markLocationDiscovered(
  mineralID
) {

  const location =
    document.getElementById(
      `location-${mineralID}`
    );

  location.classList.add(
    "discovered"
  );


  const label =
    location.querySelector(
      ".location-label"
    );

  label.textContent =
    minerals[mineralID].name;

}


/* =========================================================
   12. PROGRESS
   ========================================================= */

function updateProgress() {

  const amount =
    collectedMinerals.length;


  document.getElementById(
    "mineral-count"
  ).textContent =
    amount;


  const percentage =
    (amount / 6) * 100;


  document.getElementById(
    "progress-fill"
  ).style.width =
    percentage + "%";


  if (amount === 6) {

    challengeButton.disabled =
      false;

    challengeButton.textContent =
      "Begin Mineral Challenge";

  }

}


/* =========================================================
   13. OPEN CHALLENGE
   ========================================================= */

challengeButton.addEventListener(
  "click",
  () => {

    if (
      collectedMinerals.length < 6
    ) {
      return;
    }


    showScreen(
      "challenge-screen"
    );


    document.getElementById(
      "challenge-intro"
    ).classList.remove(
      "hidden"
    );


    document.getElementById(
      "matching-game"
    ).classList.add(
      "hidden"
    );


    document.getElementById(
      "true-false-game"
    ).classList.add(
      "hidden"
    );


    document.getElementById(
      "quiz-game"
    ).classList.add(
      "hidden"
    );

  }
);


/* =========================================================
   14. START MATCHING CHALLENGE
   ========================================================= */

beginChallengeButton.addEventListener(
  "click",
  () => {

    document.getElementById(
      "challenge-intro"
    ).classList.add(
      "hidden"
    );


    document.getElementById(
      "matching-game"
    ).classList.remove(
      "hidden"
    );


    matchingQuestionIndex = 0;

    matchingScore = 0;


    document.getElementById(
      "matching-score"
    ).textContent =
      matchingScore;


    loadMatchingQuestion();

  }
);


/* =========================================================
   15. MATCHING GAME
   ========================================================= */

function loadMatchingQuestion() {

  const question =
    matchingQuestions[
      matchingQuestionIndex
    ];


  document.getElementById(
    "matching-question-number"
  ).textContent =
    matchingQuestionIndex + 1;


  document.getElementById(
    "matching-clue"
  ).textContent =
    question.clue;


  const optionsArea =
    document.getElementById(
      "matching-options"
    );


  optionsArea.innerHTML =
    "";


  const mineralNames =
    Object.values(minerals)
      .map(
        mineral => mineral.name
      );


  mineralNames.forEach(
    mineralName => {

      const button =
        document.createElement(
          "button"
        );


      button.className =
        "answer-button";


      button.textContent =
        mineralName;


      button.addEventListener(
        "click",
        () => {

          checkMatchingAnswer(
            mineralName,
            button
          );

        }
      );


      optionsArea.appendChild(
        button
      );

    }
  );


  const feedback =
    document.getElementById(
      "matching-feedback"
    );


  feedback.textContent =
    "";


  feedback.className =
    "feedback";

}


/* =========================================================
   16. CHECK MATCHING ANSWER
   ========================================================= */

function checkMatchingAnswer(
  selectedAnswer,
  selectedButton
) {

  const question =
    matchingQuestions[
      matchingQuestionIndex
    ];


  const buttons =
    document.querySelectorAll(
      "#matching-options .answer-button"
    );


  buttons.forEach(
    button => {
      button.disabled = true;
    }
  );


  const feedback =
    document.getElementById(
      "matching-feedback"
    );


  if (
    selectedAnswer ===
    question.answer
  ) {

    matchingScore++;

    selectedButton.classList.add(
      "correct"
    );


    feedback.textContent =
      "Correct!";


    feedback.classList.add(
      "correct"
    );


  } else {

    selectedButton.classList.add(
      "incorrect"
    );


    buttons.forEach(
      button => {

        if (
          button.textContent ===
          question.answer
        ) {

          button.classList.add(
            "correct"
          );

        }

      }
    );


    feedback.textContent =
      `Not quite. The answer is ${question.answer}.`;


    feedback.classList.add(
      "incorrect"
    );

  }


  document.getElementById(
    "matching-score"
  ).textContent =
    matchingScore;


  setTimeout(
    () => {

      matchingQuestionIndex++;


      if (
        matchingQuestionIndex <
        matchingQuestions.length
      ) {

        loadMatchingQuestion();

      } else {

        startTrueFalseGame();

      }

    },
    1200
  );

}


/* =========================================================
   17. TRUE / FALSE GAME
   ========================================================= */

function startTrueFalseGame() {

  document.getElementById(
    "matching-game"
  ).classList.add(
    "hidden"
  );


  document.getElementById(
    "true-false-game"
  ).classList.remove(
    "hidden"
  );


  trueFalseQuestionIndex =
    0;


  trueFalseScore =
    0;


  document.getElementById(
    "true-false-score"
  ).textContent =
    trueFalseScore;


  loadTrueFalseQuestion();

}


function loadTrueFalseQuestion() {

  const question =
    trueFalseQuestions[
      trueFalseQuestionIndex
    ];


  document.getElementById(
    "true-false-question-number"
  ).textContent =
    trueFalseQuestionIndex + 1;


  document.getElementById(
    "true-false-question"
  ).textContent =
    question.question;


  const buttons =
    document.querySelectorAll(
      ".true-false-buttons .answer-button"
    );


  buttons.forEach(
    button => {

      button.disabled =
        false;


      button.classList.remove(
        "correct",
        "incorrect"
      );

    }
  );


  const feedback =
    document.getElementById(
      "true-false-feedback"
    );


  feedback.textContent =
    "";


  feedback.className =
    "feedback";

}


/* =========================================================
   18. TRUE / FALSE ANSWERS
   ========================================================= */

const trueFalseButtons =
  document.querySelectorAll(
    ".true-false-buttons .answer-button"
  );


trueFalseButtons.forEach(
  button => {

    button.addEventListener(
      "click",
      () => {

        const selectedAnswer =
          button.dataset.answer ===
          "true";


        checkTrueFalseAnswer(
          selectedAnswer,
          button
        );

      }
    );

  }
);


function checkTrueFalseAnswer(
  selectedAnswer,
  selectedButton
) {

  const question =
    trueFalseQuestions[
      trueFalseQuestionIndex
    ];


  trueFalseButtons.forEach(
    button => {

      button.disabled =
        true;

    }
  );


  const feedback =
    document.getElementById(
      "true-false-feedback"
    );


  if (
    selectedAnswer ===
    question.answer
  ) {

    trueFalseScore++;


    selectedButton.classList.add(
      "correct"
    );


    feedback.textContent =
      question.explanation;


    feedback.classList.add(
      "correct"
    );


  } else {

    selectedButton.classList.add(
      "incorrect"
    );


    trueFalseButtons.forEach(
      button => {

        const buttonAnswer =
          button.dataset.answer ===
          "true";


        if (
          buttonAnswer ===
          question.answer
        ) {

          button.classList.add(
            "correct"
          );

        }

      }
    );


    feedback.textContent =
      "Not quite. " +
      question.explanation;


    feedback.classList.add(
      "incorrect"
    );

  }


  document.getElementById(
    "true-false-score"
  ).textContent =
    trueFalseScore;


  setTimeout(
    () => {

      trueFalseQuestionIndex++;


      if (
        trueFalseQuestionIndex <
        trueFalseQuestions.length
      ) {

        loadTrueFalseQuestion();

      } else {

        startQuiz();

      }

    },
    1400
  );

}


/* =========================================================
   19. FINAL QUIZ
   ========================================================= */

function startQuiz() {

  document.getElementById(
    "true-false-game"
  ).classList.add(
    "hidden"
  );


  document.getElementById(
    "quiz-game"
  ).classList.remove(
    "hidden"
  );


  quizQuestionIndex =
    0;


  quizScore =
    0;


  document.getElementById(
    "quiz-score"
  ).textContent =
    quizScore;


  loadQuizQuestion();

}


function loadQuizQuestion() {

  const question =
    quizQuestions[
      quizQuestionIndex
    ];


  document.getElementById(
    "quiz-question-number"
  ).textContent =
    quizQuestionIndex + 1;


  document.getElementById(
    "quiz-question"
  ).textContent =
    question.question;


  const optionsArea =
    document.getElementById(
      "quiz-options"
    );


  optionsArea.innerHTML =
    "";


  question.options.forEach(
    option => {

      const button =
        document.createElement(
          "button"
        );


      button.className =
        "answer-button";


      button.textContent =
        option;


      button.addEventListener(
        "click",
        () => {

          checkQuizAnswer(
            option,
            button
          );

        }
      );


      optionsArea.appendChild(
        button
      );

    }
  );


  const feedback =
    document.getElementById(
      "quiz-feedback"
    );


  feedback.textContent =
    "";


  feedback.className =
    "feedback";

}


/* =========================================================
   20. CHECK QUIZ ANSWER
   ========================================================= */

function checkQuizAnswer(
  selectedAnswer,
  selectedButton
) {

  const question =
    quizQuestions[
      quizQuestionIndex
    ];


  const buttons =
    document.querySelectorAll(
      "#quiz-options .answer-button"
    );


  buttons.forEach(
    button => {

      button.disabled =
        true;

    }
  );


  const feedback =
    document.getElementById(
      "quiz-feedback"
    );


  if (
    selectedAnswer ===
    question.answer
  ) {

    quizScore++;


    selectedButton.classList.add(
      "correct"
    );


    feedback.textContent =
      "Correct!";


    feedback.classList.add(
      "correct"
    );


  } else {

    selectedButton.classList.add(
      "incorrect"
    );


    buttons.forEach(
      button => {

        if (
          button.textContent ===
          question.answer
        ) {

          button.classList.add(
            "correct"
          );

        }

      }
    );


    feedback.textContent =
      `The correct answer is ${question.answer}.`;


    feedback.classList.add(
      "incorrect"
    );

  }


  document.getElementById(
    "quiz-score"
  ).textContent =
    quizScore;


  setTimeout(
    () => {

      quizQuestionIndex++;


      if (
        quizQuestionIndex <
        quizQuestions.length
      ) {

        loadQuizQuestion();

      } else {

        showResults();

      }

    },
    1200
  );

}


/* =========================================================
   21. RESULTS
   ========================================================= */

function showResults() {

  const finalScore =
    matchingScore +
    trueFalseScore +
    quizScore;


  const maximumScore =
    matchingQuestions.length +
    trueFalseQuestions.length +
    quizQuestions.length;


  document.getElementById(
    "final-score"
  ).textContent =
    finalScore;


  document.getElementById(
    "maximum-score"
  ).textContent =
    maximumScore;


  const percentage =
    Math.round(
      (
        finalScore /
        maximumScore
      ) * 100
    );


  const scoreMessage =
    document.getElementById(
      "score-message"
    );


  if (
    percentage === 100
  ) {

    scoreMessage.textContent =
      "Perfect score! You're a Critical Mineral Expert!";

  } else if (
    percentage >= 80
  ) {

    scoreMessage.textContent =
      "Excellent work! You've earned your Junior Explorer badge.";

  } else if (
    percentage >= 60
  ) {

    scoreMessage.textContent =
      "Great exploring! You learned a lot about Canada's minerals.";

  } else {

    scoreMessage.textContent =
      "Nice work completing the quest. Try again and see if you can beat your score!";

  }


  showScreen(
    "results-screen"
  );

}


/* =========================================================
   22. RESTART GAME
   ========================================================= */

restartButton.addEventListener(
  "click",
  restartGame
);


function restartGame() {

  currentMineral =
    null;


  collectedMinerals =
    [];


  matchingQuestionIndex =
    0;

  matchingScore =
    0;


  trueFalseQuestionIndex =
    0;

  trueFalseScore =
    0;


  quizQuestionIndex =
    0;

  quizScore =
    0;


  document.getElementById(
    "mineral-count"
  ).textContent =
    "0";


  document.getElementById(
    "progress-fill"
  ).style.width =
    "0%";


  challengeButton.disabled =
    true;


  challengeButton.textContent =
    "Find All 6 Minerals First";


  mapLocations.forEach(
    location => {

      location.classList.remove(
        "discovered"
      );


      const label =
        location.querySelector(
          ".location-label"
        );


      const mineralID =
        location.dataset.mineral;


      const siteNumbers = {
        nickel: "Site 1",
        copper: "Site 2",
        lithium: "Site 3",
        graphite: "Site 4",
        potash: "Site 5",
        cobalt: "Site 6"
      };


      label.textContent =
        siteNumbers[mineralID];

    }
  );


  Object.keys(
    minerals
  ).forEach(
    mineralID => {

      const backpackItem =
        document.getElementById(
          `backpack-${mineralID}`
        );


      backpackItem.classList.remove(
        "unlocked"
      );


      backpackItem.classList.add(
        "locked"
      );


      backpackItem.querySelector(
        ".backpack-name"
      ).textContent =
        "???";

    }
  );


  showScreen(
    "welcome-screen"
  );

}
