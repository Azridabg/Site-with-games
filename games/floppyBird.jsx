import React, { useEffect, useRef, useState } from 'react';

export default function FloppyBird() {
  const canvasRef = useRef(null);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    const birdImg = new Image();
    const bgImg = new Image();
    const pipeTopImg = new Image();
    const pipeBottomImg = new Image();

    birdImg.src = '/floppybird_images/floppyBird_bird.png';
    bgImg.src = '/floppybird_images/floppyBird_background.png';
    pipeTopImg.src = '/floppybird_images/floppyBird_pipe_up.png';
    pipeBottomImg.src = '/floppybird_images/floppyBird_pipe_down.png';

    const birdX = 100;
    const birdWidth = 40;
    const birdHeight = 40;
    let birdY = 200;
    let velocity = 0;
    const gravity = 0.1;
    const jumpStrength = -4.5;

    const pipeWidth = 250;
    const gap = 50;

    const pipes = [
      { x: 500, height: getRandomPipeHeight(), passed: false }
    ];

    function getRandomPipeHeight() {
      return Math.floor(Math.random() * (200 - 50 + 1)) + 50;
    }

    function draw() {
      if (gameOver) return;

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(bgImg, 0, 0, canvas.width, canvas.height);

      pipes.forEach((pipe, index) => {
        const bottomHeight = pipe.height;
        const bottomY = canvas.height - bottomHeight;
        const topHeight = canvas.height - bottomHeight + gap;

        ctx.drawImage(pipeTopImg, pipe.x, 0, pipeWidth, topHeight);
        ctx.drawImage(pipeBottomImg, pipe.x, bottomY, pipeWidth, bottomHeight);

        pipe.x -= 2;

        const pipeXStart = pipe.x;
        const pipeXEnd = pipe.x + pipeWidth;

        const inPipeX = birdX + birdWidth > pipeXStart && birdX < pipeXEnd;
        const hitTopPipe = birdY < topHeight;
        const hitBottomPipe = birdY + birdHeight > bottomY;

        if (inPipeX && (hitTopPipe || hitBottomPipe)) {
          setGameOver(true);
          return;
        }

        // Добави точки, ако тръбата е премината
        if (!pipe.passed && pipe.x + pipeWidth < birdX) {
          setScore(prev => prev + 1);
          pipe.passed = true;
        }

        if (pipe.x + pipeWidth < 0) {
          pipes.splice(index, 1);
        }
      });

      const lastPipe = pipes[pipes.length - 1];
      if (lastPipe.x < canvas.width - 200) {
        pipes.push({ x: canvas.width, height: getRandomPipeHeight(), passed: false });
      }

      ctx.drawImage(birdImg, birdX, birdY, birdWidth, birdHeight);

      velocity += gravity;
      birdY += velocity;

      if (birdY + birdHeight > canvas.height) {
        setGameOver(true);
        return;
      }

      requestAnimationFrame(draw);
    }

    let loadedCount = 0;
    const onLoad = () => {
      loadedCount++;
      if (loadedCount === 4) draw();
    };

    birdImg.onload = onLoad;
    bgImg.onload = onLoad;
    pipeTopImg.onload = onLoad;
    pipeBottomImg.onload = onLoad;

    const handleKeyDown = (e) => {
      if (e.code === 'Space' && !gameOver) {
        velocity = jumpStrength;
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [gameOver]);

  return (
    <div style={{ textAlign: 'center' }}>
      <h1>Flappy Bird</h1>
      <canvas
        ref={canvasRef}
        width={500}
        height={500}
        style={{ border: '1px solid black' }}
      />
      <h2>{gameOver ? 'Game Over' : `Score: ${score}`}</h2>
    </div>
  );
}




