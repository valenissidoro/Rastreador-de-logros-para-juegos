export default function DeleteButton({ onClick }) {
  return (
    <button
      type="button"
      title="Borrar juego"
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      className="flex h-6 w-6 items-center justify-center rounded-md text-xs font-bold text-gray-400 transition hover:bg-red-500/20 hover:text-red-400"
    >
      ✕
    </button>
  );
}