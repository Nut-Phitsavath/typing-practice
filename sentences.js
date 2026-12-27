'use strict';
// Plain keyboard characters only: every one of them has a key on the drawn keyboard.
const SENTENCES = [
  "The ferry leaves at 6:15, so pack the lamp before supper.",
  "Nobody had touched the piano since 1962.",
  "Did you leave the back door open again?",
  "She kept three keys: one brass, one iron, one bent.",
  "Rain came early; the market closed by noon.",
  "Turn left at the bakery, then ask for Mr. Okada.",
  "It wasn't the noise that woke him, but the quiet.",
  "Please send 12 envelopes and a new ribbon.",
  "The radio said Tuesday, but the paper said Thursday.",
  "\"Hold the line,\" she said, and put down the phone.",
  "We fixed the clock twice, and it still runs slow.",
  "Bring a coat; the hills are colder than they look.",
  "Room 9 has the better view, if you don't mind the stairs.",
  "His letters were short, honest, and always late.",
  "What would you save if the house caught fire?",
  "The cat slept on the map, somewhere near Lisbon.",
  "I counted 48 steps from the gate to the river.",
  "Every shop on Mill Street sells the same blue cup.",
  "Don't wait for me; I'll take the last train.",
  "The recipe says two eggs, but Grandma used three.",
  "He whistled when he worked, and hummed when he lied.",
  "Our well-worn table seats six, or eight at a squeeze.",
  "Keep the receipt! They never remember my name.",
  "On clear nights you can see the lights of the port.",
  "The museum opens at 10, except on Mondays.",
  "Someone had underlined one word on page 77: maybe.",
  "It took a long time to learn the short way home.",
  "Is that thunder, or is Carl moving the barrels?",
  "The first draft is for you; the second is for them.",
  "A good pencil, a flat table, and an hour alone.",
  "They painted the boat green, then argued about it.",
  "Write the date in the corner: 4 March, a Friday.",
  "The tailor measured once, and that was enough.",
  "Who taught you to fold a newspaper like that?",
  "Two coffees, please, and one of those almond things.",
  "The wind took his hat as far as the bridge.",
  "Our teacher hated the word \"very\" and crossed it out.",
  "Nine people came to the meeting; five stayed awake.",
  "You can borrow the bicycle, but mind the front brake.",
  "The last page was missing, so we made up an ending.",
];

// Out of copyright, each checked against the Project Gutenberg text of the book it is from
const QUOTES = [
  ["It is a truth universally acknowledged, that a single man in possession of a good fortune must be in want of a wife.", "Jane Austen"], // Pride and Prejudice
  ["It is not down in any map; true places never are.", "Herman Melville"], // Moby Dick
  ["Better sleep with a sober cannibal than a drunken Christian.", "Herman Melville"], // Moby Dick
  ["It was the best of times, it was the worst of times.", "Charles Dickens"], // A Tale of Two Cities
  ["Happy families are all alike; every unhappy family is unhappy in its own way.", "Leo Tolstoy"], // Anna Karenina, tr. Garnett
  ["Brevity is the soul of wit.", "William Shakespeare"], // Hamlet
  ["Give every man thine ear, but few thy voice.", "William Shakespeare"], // Hamlet
  ["There is nothing either good or bad but thinking makes it so.", "William Shakespeare"], // Hamlet
  ["The course of true love never did run smooth.", "William Shakespeare"], // A Midsummer Night's Dream
  ["The fool doth think he is wise, but the wise man knows himself to be a fool.", "William Shakespeare"], // As You Like It
  ["I can resist everything except temptation.", "Oscar Wilde"], // Lady Windermere's Fan
  ["We are all in the gutter, but some of us are looking at the stars.", "Oscar Wilde"], // Lady Windermere's Fan
  ["The truth is rarely pure and never simple.", "Oscar Wilde"], // The Importance of Being Earnest
  ["The mass of men lead lives of quiet desperation.", "Henry David Thoreau"], // Walden
  ["Our life is frittered away by detail.", "Henry David Thoreau"], // Walden
  ["It's no use going back to yesterday, because I was a different person then.", "Lewis Carroll"], // Alice's Adventures in Wonderland
  ["Sometimes I've believed as many as six impossible things before breakfast.", "Lewis Carroll"], // Through the Looking-Glass
  ["I am no bird; and no net ensnares me.", "Charlotte Bront\u00eb"], // Jane Eyre
  ["I'm not afraid of storms, for I'm learning how to sail my ship.", "Louisa May Alcott"], // Little Women
  ["A little learning is a dangerous thing.", "Alexander Pope"], // An Essay on Criticism
  ["To err is human, to forgive, divine.", "Alexander Pope"], // An Essay on Criticism
  ["Reading maketh a full man; conference a ready man; and writing an exact man.", "Francis Bacon"], // Essays
  ["You see, but you do not observe.", "Arthur Conan Doyle"], // The Adventures of Sherlock Holmes
  ["It is a capital mistake to theorise before one has data.", "Arthur Conan Doyle"], // The Adventures of Sherlock Holmes
  ["Where you tend a rose, my lad, a thistle cannot grow.", "Frances H. Burnett"], // The Secret Garden
  ["What do we live for, if it is not to make life less difficult to each other?", "George Eliot"], // Middlemarch
];

if (typeof module !== 'undefined') module.exports = { SENTENCES, QUOTES };
