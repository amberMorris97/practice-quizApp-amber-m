const questions = [
    {
        question: 'What does HTML stand for?',
        answers: ['HyperText Modding Language', 'HyperText Markup Language', 'HyperText Makeup Language', 'HyperText Machine Learning'],
        correctAnswer: 1,
    },
    {
        question: 'What does CSS stand for?',
        answers: ['Central Scripting Standard', 'Cool Script Starter', 'Cascading Style Sheets', 'Cascading Super Script'],
        correctAnswer: 2,
    },
    {
        question: 'What is the bridge between JavaScript and HTML?',
        answers: ['The DOM', 'The document', 'Adding a script tag to the HTML body', 'Objects'],
        correctAnswer: 0,
    },
    {
        question: 'What US state was the first to grant women the right to vote?',
        answers: ['New York', 'Texas', 'Wyoming', 'Virigina'],
        correctAnswer: 2,
    },
];

const questionNum = document.getElementById('question-num');
const question = document.getElementById('question');

const buttonOne = document.getElementById('button-one');
const buttonTwo = document.getElementById('button-two');
const buttonThree = document.getElementById('button-three');
const buttonFour = document.getElementById('button-four');

const answerOne = document.getElementById('0');
const answerTwo = document.getElementById('1');
const answerThree = document.getElementById('2');
const answerFour = document.getElementById('3');

const nextQuestion = document.getElementById('next-question');

const buttons = document.getElementsByClassName('answer-button');

const feedback = document.getElementById('feedback');

let currentQuestion = 1;

/** EVENT LISTENERS  */
buttonOne.addEventListener('click', (event) => {
    nextQuestion.disabled = false;
    buttonTwo.disabled = true;
    buttonThree.disabled = true;
    buttonFour.disabled = true;

    let { value } = event.target;

    if (value.toString() == questions[currentQuestion - 1].correctAnswer) {
        feedback.innerText = 'Correct!';
    } else {
        feedback.innerText = 'Incorrect.'
    }
});

buttonTwo.addEventListener('click', (event) => {
    nextQuestion.disabled = false;
    buttonOne.disabled = true;
    buttonThree.disabled = true;
    buttonFour.disabled = true;

    let { value } = event.target;

    if (value.toString() == questions[currentQuestion - 1].correctAnswer) {
        feedback.innerText = 'Correct!';
    } else {
        feedback.innerText = 'Incorrect.'
    }
});

buttonThree.addEventListener('click', (event) => {
    nextQuestion.disabled = false;
    buttonOne.disabled = true;
    buttonTwo.disabled = true;
    buttonFour.disabled = true;

    let { value } = event.target;

    if (value.toString() == questions[currentQuestion - 1].correctAnswer) {
        feedback.innerText = 'Correct!';
    } else {
        feedback.innerText = 'Incorrect.'
    }
});

buttonFour.addEventListener('click', (event) => {
    nextQuestion.disabled = false;
    buttonOne.disabled = true;
    buttonTwo.disabled = true;
    buttonThree.disabled = true;

    let { value } = event.target;

    if (value.toString() == questions[currentQuestion - 1].correctAnswer) {
        feedback.innerText = 'Correct!';
    } else {
        feedback.innerText = 'Incorrect.'
    }
});

nextQuestion.addEventListener('click', (event) => {
    if (event.target.innerText === 'Restart?') {
        currentQuestion = 1;

        buttonOne.hidden = false;
        buttonTwo.hidden = false;
        buttonThree.hidden = false;
        buttonFour.hidden = false;

        answerOne.hidden = false;
        answerTwo.hidden = false;
        answerThree.hidden = false;
        answerFour.hidden = false;

        questionNum.innerText = currentQuestion;
        question.innerText = questions[0].question;
        answerOne.innerText = questions[0].answers[0];
        answerTwo.innerText = questions[0].answers[1];
        answerThree.innerText = questions[0].answers[2];
        answerFour.innerText = questions[0].answers[3];

        buttonOne.disabled = false;
        buttonTwo.disabled = false;
        buttonThree.disabled = false;
        buttonFour.disabled = false;

        feedback.innerText = '';
        nextQuestion.innerText = 'Next Question';
        nextQuestion.disabled = true;

        return;
    }

    if (currentQuestion >= questions.length) {  
        question.innerText = 'Quiz Completed!';
        buttonOne.hidden = true;
        buttonTwo.hidden = true;
        buttonThree.hidden = true;
        buttonFour.hidden = true;

        answerOne.hidden = true;
        answerTwo.hidden = true;
        answerThree.hidden = true;
        answerFour.hidden = true;

        nextQuestion.innerText = 'Restart?';
        return;
    }


    buttonOne.disabled = false;
    buttonTwo.disabled = false;
    buttonThree.disabled = false;
    buttonFour.disabled = false;
    nextQuestion.disabled = true;

    feedback.innerText = '';

    currentQuestion++;

    questionNum.innerText = currentQuestion;
    question.innerText = questions[currentQuestion - 1].question;
    answerOne.innerText = questions[currentQuestion - 1].answers[0];
    answerTwo.innerText = questions[currentQuestion - 1].answers[1];
    answerThree.innerText = questions[currentQuestion - 1].answers[2];
    answerFour.innerText = questions[currentQuestion - 1].answers[3];

});

questionNum.innerText = currentQuestion;
question.innerText = questions[0].question;
answerOne.innerText = questions[0].answers[0];
answerTwo.innerText = questions[0].answers[1];
answerThree.innerText = questions[0].answers[2];
answerFour.innerText = questions[0].answers[3];






























































// const answerBtnOne = document.getElementById('answer-btn-one');
// const answerBtnTwo = document.getElementById('answer-btn-two');
// const answerBtnThree = document.getElementById('answer-btn-three');
// const answerBtnFour = document.getElementById('answer-btn-four');

// const answerOne = document.getElementById('answer-one');
// const answerTwo = document.getElementById('answer-two');
// const answerThree = document.getElementById('answer-three');
// const answerFour = document.getElementById('answer-four');

// const question = document.getElementById('question');
// const questionNum = document.getElementById('question-num');

// const nextQuestion = document.getElementById('next-question');

// let currentQuestion = 0;
// const answers = [];

// /** EVENT LISTENERS */
// answerBtnOne.addEventListener('click', (event) => {
//   answers.push(event.target.innerText);
// });

// answerBtnTwo.addEventListener('click', (event) => {
//   answers.push(event.target.innerText);
// });

// answerBtnThree.addEventListener('click', (event) => {
//   answers.push(event.target.innerText);
// });

// answerBtnFour.addEventListener('click', (event) => {
//   answers.push(event.target.innerText);
// });

// questionNum.innerText = 1;
// question.innerText = questions[currentQuestion].question;
// answerOne.innerText = questions[currentQuestion].answers[0];
// answerTwo.innerText = questions[currentQuestion].answers[1];
// answerThree.innerText = questions[currentQuestion].answers[2];
// answerFour.innerText = questions[currentQuestion].answers[3];

// nextQuestion.addEventListener('click', (event) => {
//     if (nextQuestion.innerText === 'Grade Quiz') {
//         console.log('grading...')
//         return;
//     }

//     currentQuestion++;
//     questionNum.innerText = currentQuestion + 1;
//     question.innerText = questions[currentQuestion].question;
//     answerOne.innerText = questions[currentQuestion].answers[0];
//     answerTwo.innerText = questions[currentQuestion].answers[1];
//     answerThree.innerText = questions[currentQuestion].answers[2];
//     answerFour.innerText = questions[currentQuestion].answers[3];

//     if (currentQuestion === questions.length - 1) {
//         nextQuestion.innerText = 'Grade Quiz';
//     }

// });