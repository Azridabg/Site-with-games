import React, { useState } from 'react';
import './guessTheNumber.css';

export default function GuessNumber() {
  const [secretNumber, setSecretNumber] = useState(generateRandomNumber());
  const [guess, setGuess] = useState('');
  const [feedback, setFeedback] = useState('');
  const [gameOver, setGameOver] = useState(false);

  function generateRandomNumber() {
    return Math.floor(Math.random() * 100) + 1;
  }

  const handleGuess = () => {
    const num = parseInt(guess, 10);
    if (isNaN(num)) {
      setFeedback("Моля, въведи валидно число!");
    } else if (num < secretNumber) {
      setFeedback("Твоето число е по-малко.");
    } else if (num > secretNumber) {
      setFeedback("Твоето число е по-голямо.");
    } else {
      setFeedback("Поздравления! Позна числото!");
      setGameOver(true);
    }
  };

  const restartGame = () => {
    setSecretNumber(generateRandomNumber());
    setGuess('');
    setFeedback('');
    setGameOver(false);
  };

  return (
    <div id='guessNumberContainer'>
      <div id='game-div'>
        <div id='game-title'>
          <h3>Познай числото (от 1 до 100)</h3>
        </div>

        <div id="game-content">
          <input
            type="number"
            value={guess}
            onChange={(e) => setGuess(e.target.value)}
            placeholder="Въведи число"
            disabled={gameOver}
          />
          <button onClick={handleGuess} disabled={gameOver}>Провери</button>
          <p id="feedback">{feedback}</p>

          {gameOver && (
            <button onClick={restartGame} id="restart-button">
              Рестарт
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

