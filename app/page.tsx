'use client';
import { useState } from 'react';
import ChoiceButton from '@/components/ChoiceButton';

type Choice = 'rock' | 'paper' | 'scissors';

export default function Home() {
  const handlePick = (choice: Choice) => {
    const computer = getComputerChoice();
    const gameResult = getResult(choice, computer);

    setUserPick(choice);
    setComputerPick(computer);
    setResult(gameResult);

    if (gameResult === 'YOU WIN') {
      setScore((prev) => prev + 1);
    } else if (gameResult === 'YOU LOSE') {
      setScore((prev) => prev - 1);
    }

    setShowResult(true);
  };

  const [userPick, setUserPick] = useState<Choice | null>(null);
  const [computerPick, setComputerPick] = useState<Choice | null>(null);
  const [result, setResult] = useState('');
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const choices: Choice[] = ['rock', 'paper', 'scissors'];

  const getComputerChoice = (): Choice => {
    return choices[Math.floor(Math.random() * choices.length)];
  };

  const getResult = (user: Choice, computer: Choice) => {
    if (user === computer) return 'DRAW';

    if (
      (user === 'rock' && computer === 'scissors') ||
      (user === 'paper' && computer === 'rock') ||
      (user === 'scissors' && computer === 'paper')
    ) {
      return 'YOU WIN';
    }

    return 'YOU LOSE';
  };

  const playAgain = () => {
    setUserPick(null);
    setComputerPick(null);
    setResult('');
    setShowResult(false);
  };

  return (
    <main className="min-h-screen bg-[#1f3756] flex flex-col items-center p-6">
      {/* Header */}
      <div className="w-full max-w-2xl border-2 border-gray-400 rounded-xl px-6 py-4 flex justify-between items-center">
        <div className="text-white text-3xl font-bold leading-tight">
          <p>ROCK</p>
          <p>PAPER</p>
          <p>SCISSORS</p>
        </div>

        <div className="bg-white rounded-xl px-6 py-3 text-center">
          <p className="text-sm text-blue-500 font-semibold">SCORE</p>
          <p className="text-4xl font-bold text-gray-700">{score}</p>
        </div>
      </div>

      {/* GAME SCREEN */}
      {!showResult ? (
        <div className="relative mt-20 w-[300px] h-[300px]">
          <div className="absolute top-0 left-0 cursor-pointer">
            <ChoiceButton choice="paper" onClick={handlePick} />
          </div>

          <div className="absolute top-0 right-0 cursor-pointer">
            <ChoiceButton choice="scissors" onClick={handlePick} />
          </div>

          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 cursor-pointer">
            <ChoiceButton choice="rock" onClick={handlePick} />
          </div>
        </div>
      ) : (
        /* RESULT SCREEN */
        <div className="mt-20 flex items-center gap-10 text-white">
          {/* User Pick */}
          <div className="text-center">
            <p className="mb-4">YOU PICKED</p>
            <ChoiceButton choice={userPick!} onClick={() => {}} />
          </div>

          {/* Result */}
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-4">{result}</h2>
            <button
              onClick={playAgain}
              className="bg-white text-black px-6 py-2 rounded-lg"
            >
              PLAY AGAIN
            </button>
          </div>

          {/* Computer Pick */}
          <div className="text-center">
            <p className="mb-4">HOUSE PICKED</p>
            <ChoiceButton choice={computerPick!} onClick={() => {}} />
          </div>
        </div>
      )}
    </main>
  );
}
