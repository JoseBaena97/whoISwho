export default function PolaroidCard({ character, discarded, disabled, onClick }) {
  return (
    <button
      type="button"
      disabled={disabled}
      aria-pressed={discarded}
      onClick={() => onClick(character.id)}
      className="perspective group aspect-[3/4] w-full focus:outline-none disabled:cursor-not-allowed"
    >
      <div
        className={`preserve-3d relative h-full w-full transition-transform duration-500 ease-out ${
          discarded ? 'rotate-y-180' : ''
        }`}
      >
        <div className="backface-hidden absolute inset-0 flex flex-col items-center rounded-[3px] bg-white p-2 pb-3 shadow-polaroid ring-1 ring-black/5 transition-transform duration-200 group-hover:-translate-y-1 group-hover:shadow-lg">
          <div className="w-full flex-1 overflow-hidden rounded-[2px] bg-stone-200">
            <img
              src={character.avatar}
              alt={character.name}
              draggable={false}
              className="h-full w-full object-cover"
            />
          </div>
          <span className="mt-1.5 font-hand text-xl leading-none text-ink">{character.name}</span>
        </div>

        <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col items-center justify-center gap-1 rounded-[3px] bg-stone-300 shadow-polaroid ring-1 ring-black/10">
          <span className="-rotate-12 rounded border-4 border-red-700/80 px-2 py-0.5 font-display text-sm font-bold uppercase tracking-wide text-red-700/80">
            Descartado
          </span>
        </div>
      </div>
    </button>
  );
}
