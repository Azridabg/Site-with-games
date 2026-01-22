import React, { useState, useEffect } from 'react';
import './tiktactoe.css';

const HUMAN = 'O';
const AI = 'X';

const checkWinner = (board) => {
  const winLines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6],
  ];
  for (let [a, b, c] of winLines) {
    if (board[a] && board[a] === board[b] && board[a] === board[c])
      return board[a];
  }
  return board.includes(null) ? null : 'tie';
};

const minimax = (board, isMaximizing) => {
  const result = checkWinner(board);
  if (result === AI) return 10;
  if (result === HUMAN) return -10;
  if (result === 'tie') return 0;

  const scores = [];
  for (let i = 0; i < board.length; i++) {
    if (board[i] === null) {
      board[i] = isMaximizing ? AI : HUMAN;
      const score = minimax(board, !isMaximizing);
      scores.push(score);
      board[i] = null;
    }
  }
  return isMaximizing ? Math.max(...scores) : Math.min(...scores);
};

const bestMove = (board) => {
  let move = -1;
  let bestScore = -Infinity;
  for (let i = 0; i < board.length; i++) {
    if (board[i] === null) {
      board[i] = AI;
      let score = minimax(board, false);
      board[i] = null;
      if (score > bestScore) {
        bestScore = score;
        move = i;
      }
    }
  }
  return move;
};

function Tiktactoe() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [winner, setWinner] = useState(null);

  const handleClick = (index) => {
    if (board[index] || winner) return;

    const newBoard = [...board];
    newBoard[index] = HUMAN;
    setBoard(newBoard);
  };

  useEffect(() => {
    const result = checkWinner(board);
    if (result) {
      setWinner(result);
      return;
    }

    if (board.filter(x => x === null).length % 2 === 8) {
      
      const move = bestMove(board);
      const newBoard = [...board];
      newBoard[move] = AI;
      setBoard(newBoard);
    } else if (board.filter(x => x === null).length % 2 === 0 && !winner) {
      
      const move = bestMove(board);
      const newBoard = [...board];
      newBoard[move] = AI;
      setTimeout(() => setBoard(newBoard), 300);
    }
  }, [board]);

  const reset = () => {
    setBoard(Array(9).fill(null));
    setWinner(null);
  };

  return (
    <div className="container">
      <h1>Морски шах – Играй срещу AI</h1>
      <div className="board">
        {board.map((cell, i) => (
          <div key={i} className="cell" onClick={() => handleClick(i)}>
            {cell}
          </div>
        ))}
      </div>
      {winner && (
        <div className="status">
          {winner === 'tie' ? 'Равенство!' : `${winner} печели!`}
        </div>
      )}
      <button onClick={reset}>Рестарт</button>
    </div>
  );
}

export default Tiktactoe;
