export default function GameOverModal({ won, winnerName, onRestart }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
      <div className="w-full max-w-sm rounded-2xl bg-cream p-8 text-center shadow-panel ring-1 ring-black/10">
        <p className="mb-2 text-5xl">{won ? '🎉' : '😢'}</p>
        <h2 className="mb-1 font-display text-xl font-bold text-ink">
          {won ? '¡Has ganado!' : 'Has perdido'}
        </h2>
        <p className="mb-6 font-hand text-2xl text-ink/70">
          {won ? 'Adivinaste el personaje correcto' : `${winnerName} adivinó tu personaje`}
        </p>
        <button
          type="button"
          onClick={onRestart}
          className="w-full rounded-full bg-amber-300 px-4 py-2.5 font-display text-sm font-semibold text-ink shadow-polaroid transition hover:bg-amber-200"
        >
          Jugar de nuevo
        </button>
      </div>
    </div>
  );
}
