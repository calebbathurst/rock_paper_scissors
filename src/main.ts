import { getWinner, CHOICES } from "./game.js";
import type { Choice } from "./game.js";

const playerChoice: Choice =
  CHOICES[Math.floor(Math.random() * CHOICES.length)] ?? "rock";
const computerChoice: Choice =
  CHOICES[Math.floor(Math.random() * CHOICES.length)] ?? "rock";

console.log(playerChoice, "vs", computerChoice);
console.log(getWinner(playerChoice, computerChoice));
