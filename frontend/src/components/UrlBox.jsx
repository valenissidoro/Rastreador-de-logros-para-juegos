export default function UrlBox({ value, onChange }) {
  return (
    <label htmlFor="gameUrl" className="relative block flex-1">
      <input
        type="url"
        id="gameUrl"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder=" "
        className="peer w-full rounded-lg border border-gray-700 bg-gray-900 px-3 py-2.5 text-sm text-white focus:border-blue-500 focus:outline-none"
      />

      <span className="pointer-events-none absolute start-3 top-0 -translate-y-1/2 bg-gray-950 px-1 text-xs font-medium text-gray-400 transition-all peer-placeholder-shown:top-1/2 peer-placeholder-shown:bg-transparent peer-placeholder-shown:text-sm peer-focus:top-0 peer-focus:bg-gray-950 peer-focus:text-xs peer-focus:text-blue-400">
        URL de la guía (PSNProfiles)
      </span>
    </label>
  );
}