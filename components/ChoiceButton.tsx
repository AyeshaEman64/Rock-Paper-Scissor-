type Choice = 'rock' | 'paper' | 'scissors';

type Props = {
  choice: Choice;
  onClick: (choice: Choice) => void;
};

const styles = {
  rock: 'border-red-500',
  paper: 'border-blue-500',
  scissors: 'border-yellow-400',
};

export default function ChoiceButton({ choice, onClick }: Props) {
  return (
    <button
      onClick={() => onClick(choice)}
      className={`w-32 h-32 rounded-full bg-white flex items-center justify-center shadow-xl border-[12px] cursor-pointer ${styles[choice]}`}
    >
      <span className="text-lg font-bold capitalize text-black">{choice}</span>
    </button>
  );
}
