import { useState } from "react";
import { makeShuffledDeck } from "./utils";

function App() {
  const [deck, setDeck] = useState(makeShuffledDeck());
  const [cards, setCards] = useState([]);
  const [p1Score, setP1Score] = useState(0);
  const [p2Score, setP2Score] = useState(0);
  const [winner, setWinner] = useState("");

  const dealCards = () => {
    if (deck.length < 2) {
      // game over
      if (p1Score > p2Score) setWinner("Player 1 Wins Game!");
      else if (p2Score > p1Score) setWinner("Player 2 Wins Game!");
      else setWinner("It's a Draw!");
      return;
    }

    const newDeck = [...deck];
    const p1 = newDeck.pop();
    const p2 = newDeck.pop();

    // determine winner of round
    if (p1.rank > p2.rank) setP1Score(p1Score + 1);
    else if (p2.rank > p1.rank) setP2Score(p2Score + 1);

    setCards([p1, p2]);
    setDeck(newDeck);
  };

  const resetGame = () => {
    setDeck(makeShuffledDeck());
    setCards([]);
    setP1Score(0);
    setP2Score(0);
    setWinner("");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>High Card Game 🃏</h1>

      <h3>Player 1: {p1Score}</h3>
      <h3>Player 2: {p2Score}</h3>

      <div style={{ margin: "20px" }}>
        {cards.length === 2 && (
          <>
            <p>Player 1: {cards[0].name} of {cards[0].suit}</p>
            <p>Player 2: {cards[1].name} of {cards[1].suit}</p>
          </>
        )}
      </div>

      {!winner && (
        <button onClick={dealCards}>Deal Cards</button>
      )}

      {winner && (
        <>
          <h2>{winner}</h2>
          <button onClick={resetGame}>Restart Game</button>
        </>
      )}
    </div>
  );
}

export default App;