// ADD YOUR OWN QUESTIONS HERE.
// Copy one block, paste it below, and change the text.
// "answer" is the position of the correct choice: 0 = first, 1 = second, 2 = third, 3 = fourth.
// Keep a comma after every block except the last one.

const QUESTIONS = [
  {
    category: "Vocabulary",
    question: "Choose the word closest in meaning to CANDID.",
    choices: ["Secretive", "Frank", "Careless", "Polite"],
    answer: 1,
    explanation: "Candid means open and honest, so it is closest to frank."
  },
  {
    category: "Vocabulary",
    question: "Choose the word closest in meaning to METICULOUS.",
    choices: ["Very careful", "Lazy", "Angry", "Quick"],
    answer: 0,
    explanation: "Meticulous describes someone who pays great attention to detail."
  },
  {
    category: "Analogy",
    question: "Pen is to write as knife is to ____.",
    choices: ["Cut", "Sharp", "Kitchen", "Fork"],
    answer: 0,
    explanation: "A pen is used to write; a knife is used to cut. The relationship is tool to its purpose."
  },
  {
    category: "Grammar",
    question: "Choose the correct sentence.",
    choices: [
      "Neither of the answers are correct.",
      "Neither of the answers is correct.",
      "Neither of the answers were correct.",
      "Neither of the answers be correct."
    ],
    answer: 1,
    explanation: "\"Neither\" is singular, so it takes the singular verb \"is\"."
  },
  {
    category: "Numerical Reasoning",
    question: "What is 25% of 240?",
    choices: ["50", "60", "65", "80"],
    answer: 1,
    explanation: "25% is one fourth. 240 ÷ 4 = 60."
  },
  {
    category: "Numerical Reasoning",
    question: "What number comes next? 2, 6, 18, 54, ____",
    choices: ["108", "148", "162", "216"],
    answer: 2,
    explanation: "Each number is multiplied by 3. 54 × 3 = 162."
  },
  {
    category: "Numerical Reasoning",
    question: "A worker earns ₱500 per day. How much does he earn in 22 working days?",
    choices: ["₱10,000", "₱10,500", "₱11,000", "₱11,500"],
    answer: 2,
    explanation: "500 × 22 = 11,000."
  },
  {
    category: "Clerical",
    question: "Which surname comes first in alphabetical order?",
    choices: ["Reyes", "Rivera", "Ramos", "Rosales"],
    answer: 2,
    explanation: "Compare the second letter: A comes before E, I, and O. So Ramos comes first."
  },
  {
    category: "General Information",
    question: "Republic Act No. 6713 is also known as the ____.",
    choices: [
      "Anti-Graft and Corrupt Practices Act",
      "Code of Conduct and Ethical Standards for Public Officials and Employees",
      "Data Privacy Act",
      "Administrative Code of 1987"
    ],
    answer: 1,
    explanation: "RA 6713 is the Code of Conduct and Ethical Standards for Public Officials and Employees."
  },
  {
    category: "General Information",
    question: "In what year was the current Philippine Constitution ratified?",
    choices: ["1973", "1986", "1987", "1992"],
    answer: 2,
    explanation: "The present Constitution was ratified in 1987."
  },
  {
    category: "General Information",
    question: "How many members does the Philippine Senate have?",
    choices: ["12", "18", "24", "30"],
    answer: 2,
    explanation: "The Senate has 24 members, each serving a six-year term."
  },
  {
    category: "General Information",
    question: "How many justices make up the Philippine Supreme Court?",
    choices: ["9", "11", "15", "21"],
    answer: 2,
    explanation: "The Supreme Court has one Chief Justice and fourteen Associate Justices, for a total of 15."
  }
];
