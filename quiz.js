
// JavaScript Quiz Game

// 1. Array containing quiz questions and answers
const quizQuestions = [
    {
        question: "What does HTML stand for?",
        answer: "hypertext markup language"
    },
    {
        question: "Which language is used for web development?",
        answer: "javascript"
    },
    {
        question: "What does CSS stand for?",
        answer: "cascading style sheets"
    },
    {
        question: "Which keyword is used to declare a variable in JavaScript?",
        answer: "let"
    },
    {
        question: "Which method converts a string to lowercase?",
        answer: "tolowercase"
    },
    {
        question: "Which symbol is used for single-line comments in JavaScript?",
        answer: "//"
    }
];

// 2. Function to run the quiz
function runQuiz() {

    // 3. Initialize score
    let score = 0;

    // 4. Loop through all questions
    for (let i = 0; i < quizQuestions.length; i++) {

        // 5. Get user input
        let userAnswer = prompt(quizQuestions[i].question);

// Handle Cancel button
if (userAnswer === null) {
    alert("Quiz cancelled!");
    return;
}

// Normalize the answer
userAnswer = userAnswer.toLowerCase().trim();
        // 7. Check the answer
        if (userAnswer === quizQuestions[i].answer) {

            score++;

            // 8. Correct answer feedback
            alert("Correct! Well done.");

        } else {

            alert(
                "Incorrect! The correct answer is: " +
                quizQuestions[i].answer
            );
        }
    }

    // 9. Display final score
    alert(
        "Quiz Completed!\nYour Score: " +
        score + " / " + quizQuestions.length
    );
}

// 10. Start the quiz
runQuiz();
