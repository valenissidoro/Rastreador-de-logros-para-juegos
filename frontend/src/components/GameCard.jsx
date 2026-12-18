import DeleteButton from "./DeleteButton";

function getProgressColor(percentage) {
  if (percentage === 100) return "bg-emerald-500"; // Platino
  if (percentage >= 70) return "bg-blue-500";     // Recta final
  if (percentage >= 35) return "bg-amber-400";    // Mitad de camino
  return "bg-rose-500";                           // Recién arrancando
}

export default function GameCard({ game, onSelect, onDelete }) {
  const total = game.achievements.length;
  const unlocked = game.achievements.filter((a) => a.unlocked).length;
  const percentage = total > 0 ? Math.round((unlocked / total) * 100) : 0;

  return (
    <li
      onClick={onSelect}
      className="relative flex cursor-pointer flex-col justify-between rounded-xl border border-gray-800 bg-gray-900 p-4 transition hover:border-blue-500 hover:bg-gray-800/80"
    >
      <h3 className="mb-4 pr-6 text-lg font-bold text-white">{game.title}</h3>

      <div>
        <div className="absolute top-2 right-2">
          <DeleteButton onClick={onDelete} />
        </div>
        
        <div className="mb-1.5 flex items-center justify-between text-xs font-medium text-gray-300">
          <span>
            Progreso ({unlocked}/{total})
          </span>
          <span>{percentage}%</span>
        </div>

        <div className="h-2.5 w-full overflow-hidden rounded-full bg-gray-800">
          <div
            className={`h-full rounded-full transition-all duration-300 ${getProgressColor(percentage)}`}
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>
    </li>
  );
}