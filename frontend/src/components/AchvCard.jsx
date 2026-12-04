function getTagStyle(tag) {
  switch (tag) {
    case "MISSABLE":
    case "TIME LIMITED":
      return "border-amber-700/60 bg-amber-950/70 text-amber-300";
    case "BUGGY":
      return "border-rose-700/60 bg-rose-950/70 text-rose-300";
    case "ONLINE REQUIRED":
    case "MULTIPLAYER ONLY":
      return "border-purple-700/60 bg-purple-950/70 text-purple-300";
    case "STORY":
    case "UNMISSABLE":
      return "border-emerald-700/60 bg-emerald-950/70 text-emerald-300";
    default:
      return "border-blue-800/60 bg-blue-950/70 text-blue-300";
  }
}



export default function AchvCard({ achievements, onToggle }) {
  return (
    <section className="mt-6">
      <h2 className="mb-4 text-xl font-bold text-white">Logros</h2>

      <fieldset>
        <legend className="sr-only">Lista de logros</legend>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {achievements.map((achv) => {
            const checkboxId = `achv-${achv.id || achv.title}`;

            return (
              <div
                key={achv.id || achv.title}
                className={`rounded-xl border p-4 transition ${
                  achv.unlocked
                    ? "border-emerald-700/60 bg-emerald-950/20"
                    : "border-gray-800 bg-gray-900"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <label
                    htmlFor={checkboxId}
                    className="inline-flex cursor-pointer items-center gap-3"
                  >
                    <input
                      type="checkbox"
                      id={checkboxId}
                      checked={achv.unlocked}
                      onChange={() => onToggle(achv.id)}
                      className="size-5 cursor-pointer rounded border-gray-600 bg-gray-900 text-blue-600 shadow-sm focus:ring-blue-500 focus:ring-offset-gray-900"
                    />
                    <span
                      className={`text-base font-semibold ${
                        achv.unlocked
                          ? "text-gray-400 line-through"
                          : "text-white"
                      }`}
                    >
                      {achv.title}
                    </span>
                  </label>
                </div>

                {/* Tags del logro (ej: MISSABLE, STORY, ONLINE) */}
                {achv.tag && achv.tag.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {achv.tag.map((t) => (
                      <span
                        key={t}
                        className={`rounded-md border px-2 py-0.5 text-xs font-medium ${getTagStyle(t)}`}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                )}

                {/* Descripción */}
                {achv.description && (
                  <p className="mt-2 text-sm text-gray-300">
                    {achv.description}
                  </p>
                )}

                {/* Guía del trofeo */}
                {achv.guide && (
                  <details className="mt-3 rounded-lg bg-gray-950/70 p-2.5 text-xs text-gray-400">
                    <summary className="cursor-pointer font-medium text-gray-300 hover:text-white">
                      Ver guía del logro
                    </summary>
                    <p className="mt-2 leading-relaxed whitespace-pre-line">
                      {achv.guide}
                    </p>
                  </details>
                )}
              </div>
            );
          })}
        </div>
      </fieldset>
    </section>
  );
}