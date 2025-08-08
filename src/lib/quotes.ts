export interface Quote {
  id: number;
  text: string;
  author: string;
  source: 'book' | 'life' | 'song' | 'movie' | 'other';
}

// Collection of quotes
export const quotes: Quote[] = [
  {
    id: 1,
    text: "It is our choices, Harry, that show what we truly are, far more than our abilities.",
    author: "J.K. Rowling",
    source: "book"
  },
  {
    id: 2,
    text: "All that is gold does not glitter, not all those who wander are lost.",
    author: "J.R.R. Tolkien",
    source: "book"
  },
  {
    id: 3,
    text: "We are all in the gutter, but some of us are looking at the stars.",
    author: "Oscar Wilde",
    source: "book"
  },
  {
    id: 4,
    text: "To be yourself in a world that is constantly trying to make you something else is the greatest accomplishment.",
    author: "Ralph Waldo Emerson",
    source: "life"
  },
  {
    id: 5,
    text: "Don't count the days, make the days count.",
    author: "Muhammad Ali",
    source: "life"
  },
  {
    id: 6,
    text: "Life is what happens when you're busy making other plans.",
    author: "John Lennon",
    source: "song"
  },
  {
    id: 7,
    text: "Imagine all the people living life in peace.",
    author: "John Lennon",
    source: "song"
  },
  {
    id: 8,
    text: "Be yourself; everyone else is already taken.",
    author: "Oscar Wilde",
    source: "book"
  },
  {
    id: 9,
    text: "In three words I can sum up everything I've learned about life: it goes on.",
    author: "Robert Frost",
    source: "life"
  },
  {
    id: 10,
    text: "To live is the rarest thing in the world. Most people exist, that is all.",
    author: "Oscar Wilde",
    source: "book"
  },
  {
    id: 11,
    text: "If you tell the truth, you don't have to remember anything.",
    author: "Mark Twain",
    source: "book"
  },
  {
    id: 12,
    text: "Always forgive your enemies; nothing annoys them so much.",
    author: "Oscar Wilde",
    source: "life"
  },
  {
    id: 13,
    text: "Life is really simple, but we insist on making it complicated.",
    author: "Confucius",
    source: "life"
  },
  {
    id: 14,
    text: "Yesterday all my troubles seemed so far away.",
    author: "The Beatles",
    source: "song"
  },
  {
    id: 15,
    text: "Music expresses that which cannot be said and on which it is impossible to be silent.",
    author: "Victor Hugo",
    source: "book"
  }
];

// Function to shuffle an array using Fisher-Yates algorithm
export function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}