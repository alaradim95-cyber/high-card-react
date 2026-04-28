// utils.jsx

const getRandomIndex = (max) => Math.floor(Math.random() * max);

const shuffleCards = (cards) => {
  for (let i = 0; i < cards.length; i++) {
    const randomIndex = getRandomIndex(cards.length);
    [cards[i], cards[randomIndex]] = [cards[randomIndex], cards[i]];
  }
  return cards;
};

const makeDeck = () => {
  const suits = ["Hearts", "Diamonds", "Clubs", "Spades"];
  const deck = [];

  for (let suit of suits) {
    for (let i = 1; i <= 13; i++) {
      let name = `${i}`;
      let rank = i;

      if (i === 1) {
        name = "Ace";
        rank = 14;
      } else if (i === 11) name = "Jack";
      else if (i === 12) name = "Queen";
      else if (i === 13) name = "King";

      deck.push({ name, suit, rank });
    }
  }

  return deck;
};

export const makeShuffledDeck = () => shuffleCards(makeDeck());