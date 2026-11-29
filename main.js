import { getWinner, CHOICES } from "./game.js";

const playerChoice = CHOICES[Math.floor(Math.random() * CHOICES.length)];
const computerChoice = CHOICES[Math.floor(Math.random() * CHOICES.length)];

console.log(playerChoice, "vs", computerChoice);
console.log(getWinner(playerChoice, computerChoice));
