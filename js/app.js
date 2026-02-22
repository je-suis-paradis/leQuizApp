const landingView = document.querySelector("#landing-view");
const quizView = document.querySelector("#quiz-view");
const createView = document.querySelector("#create-view");
const resultView = document.querySelector("#result-view");

function showView(viewToShow) {
	landingView.hidden = true;
	quizView.hidden = true;
	createView.hidden = true;
	resultView.hidden = true;

	viewToShow.hidden = false;
}

const createQuizBtn = document.querySelector("#create-quiz-btn");
const backHomeBtn = document.querySelector("#back-home");
const playAgainBtn = document.querySelector("#play-again");

createQuizBtn.addEventListener("click", () => {
	showView(createView);
});

backHomeBtn.addEventListener("click", () => {
	showView(landingView);
});

playAgainBtn.addEventListener("click", () => {
	startQuiz(currentQuiz);
});

let quizzes = [];

async function loadQuizzes() {
	const response = await fetch("./data/quizzes.json");
	const jsonQuizzes = await response.json();

	const savedQuizzes = localStorage.getItem("userQuizzes");
	const userQuizzes = savedQuizzes ? JSON.parse(savedQuizzes) : [];

	quizzes = [...jsonQuizzes, ...userQuizzes];

	console.log("Quizzes loaded:", quizzes);
	displayQuizzes();
}

loadQuizzes();

const quizList = document.querySelector("#quiz-list");

function displayQuizzes() {
	quizList.innerHTML = "";

	quizzes.forEach((quiz) => {
		const li = document.createElement("li");
		li.textContent = quiz.title;
		li.addEventListener("click", () => {
			startQuiz(quiz);
		});
		quizList.appendChild(li);
	});
}

function startQuiz(quiz) {
	console.log("Starting quiz: ", quiz.title);
}

let currentQuiz = null;
let currentQuestionIndex = 0;
let score = 0;

const quizTitle = document.querySelector("#quiz-title");
const questionCounter = document.querySelector("#question-counter");
const questionText = document.querySelector("#question-text");
const optionsContainer = document.querySelector("#options-container");
const nextBtn = document.querySelector("#next-btn");

function startQuiz(quiz) {
	currentQuiz = quiz;
	currentQuestionIndex = 0;
	score = 0;

	quizTitle.textContent = quiz.title;

	showView(quizView);

	displayQuestion();
}

function displayQuestion() {
	const question = currentQuiz.questions[currentQuestionIndex];

	questionCounter.textContent = `Question ${currentQuestionIndex + 1} of ${currentQuiz.questions.length}`;

	questionText.textContent = question.question;

	optionsContainer.innerHTML = "";

	question.options.forEach((option, index) => {
		const label = document.createElement("label");
		label.className = "answer-option";

		const radio = document.createElement("input");
		radio.type = "radio";
		radio.name = "answer";
		radio.value = index;

		const span = document.createElement("span");
		span.textContent = option;

		label.appendChild(radio);
		label.appendChild(span);
		optionsContainer.appendChild(label);
	});
}

nextBtn.addEventListener("click", () => {
	const selectedOption = document.querySelector('input[name="answer"]:checked');

	if (!selectedOption) {
		alert("Please, select an answer!");
		return;
	}

	const answerIndex = parseInt(selectedOption.value);
	if (answerIndex === currentQuiz.questions[currentQuestionIndex].correct) {
		score++;
	}

	currentQuestionIndex++;

	if (currentQuestionIndex < currentQuiz.questions.length) {
		displayQuestion();
	} else {
		showResults();
	}
});

function showResults() {
	const playerScore = document.querySelector("#player-score");
	const playerBoost = document.querySelector("#player-boost");

	playerScore.textContent = `${score} / ${currentQuiz.questions.length}`;

	if (score === currentQuiz.questions.length) {
		playerBoost.textContent = "Wow! You are a true genius!";
	} else if (score >= currentQuiz.questions.length / 2) {
		playerBoost.textContent = "Nice. That's a solid effort. For real.";
	} else {
		playerBoost.textContent =
			"If you practice some more, you'll get there. Eventually. Probably.";
	}

	showView(resultView);
}

const quizTitleInput = document.querySelector("#quiz-title-input");
const quizDescriptionInput = document.querySelector("#quiz-description-input");
const questionsContainer = document.querySelector("#questions-container");
const addQuestionBtn = document.querySelector('[id="add-question-btn"]');
const saveQuizBtn = document.querySelector("#save-quiz-btn");

let questionCount = 1;

addQuestionBtn.addEventListener("click", () => {
	questionCount++;

	const questionBlock = document.createElement("div");
	questionBlock.className = "quiz-question";
	questionBlock.innerHTML = `
		<h3>Question ${questionCount}</h3>
        <input type="text" class="question-input" placeholder="Write your question" />
        
        <label class="answer-option">
            <input type="radio" name="correct-q${questionCount}" value="0" />
            <input type="text" class="answer-input" placeholder="Answer A" />
        </label>
        
        <label class="answer-option">
            <input type="radio" name="correct-q${questionCount}" value="1" />
            <input type="text" class="answer-input" placeholder="Answer B" />
        </label>
        
        <label class="answer-option">
            <input type="radio" name="correct-q${questionCount}" value="2" />
            <input type="text" class="answer-input" placeholder="Answer C" />
        </label>
        
        <label class="answer-option">
            <input type="radio" name="correct-q${questionCount}" value="3" />
            <input type="text" class="answer-input" placeholder="Answer D" />
        </label>
		`;

	questionsContainer.appendChild(questionBlock);
});

saveQuizBtn.addEventListener("click", () => {
	const title = quizTitleInput.value.trim();
	const description = quizDescriptionInput.value.trim();

	if (!title) {
		alert("Please enter a quiz title!");
		return;
	}

	const questionBlocks = questionsContainer.querySelectorAll(".quiz-question");
	const questions = [];

	questionBlocks.forEach((block, index) => {
		const questionInput = block.querySelector(".question-input");
		const questionText = questionInput.value.trim();

		const answerInputs = block.querySelectorAll(".answer-input");
		const options = [];
		answerInputs.forEach((input) => {
			options.push(input.value.trim() || `Answer ${options.length + 1}`);
		});

		const checkedRadio = block.querySelector('input[type="radio"]:checked');
		const correct = checkedRadio ? parseInt(checkedRadio.value) : 0;

		questions.push({
			question: questionText || `Question ${index + 1}`,
			options: options,
			correct: correct,
		});
	});

	const newQuiz = {
		id: Date.now(),
		title: title,
		description: description,
		questions: questions,
	};

	quizzes.push(newQuiz);

	const userOnlyQuizzes = quizzes.filter((q) => q.id > 100);
	console.log("Filtering quizzes...");
	console.log(
		"All quizzes:",
		quizzes.map((q) => ({ id: q.id, title: q.title })),
	);
	console.log(
		"User only (id > 100):",
		userOnlyQuizzes.map((q) => ({ id: q.id, title: q.title })),
	);
	localStorage.setItem("userQuizzes", JSON.stringify(userOnlyQuizzes));

	displayQuizzes();
	showView(landingView);

	console.log("Quiz saved!", newQuiz);
});
