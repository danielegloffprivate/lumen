// Every minigame is a plugin. To add one: create a file next to these
// (copy quiz.js as a template), then add it to this list. That's it —
// it shows up on every learning block that has the data it needs.
import { registerGame } from '../core/registry.js';
import flashcards from './flashcards.js';
import quiz from './quiz.js';
import truefalse from './truefalse.js';
import match from './match.js';
import cloze from './cloze.js';
import order from './order.js';
import drill from './drill.js';
import worked from './worked.js';
import explain from './explain.js';
import maths from './maths/index.js';
import hands from './hands/index.js';

// Math games first: they appear first on blocks that have exercises.
[...maths, ...hands, drill, worked, flashcards, quiz, truefalse, match, cloze, order, explain].forEach(registerGame);
