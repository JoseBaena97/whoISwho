import PolaroidCard from './PolaroidCard.jsx';
import QuestionPanel from './QuestionPanel.jsx';

export default function GameBoard({
  characters,
  secretCharacter,
  opponentName,
  isMyTurn,
  discarded,
  onToggleDiscard,
  log,
  pendingQuestion,
  waitingForAnswer,
  onAnswerPending,
  onAskAttribute,
  onAskCustom,
  onSubmitGuess,
  soundOn,
  onToggleSound,
  guessBanner,
}) {
  return (
    <div className="mx-auto flex min-h-screen max-w-6xl flex-col gap-5 px-4 py-6">
      <header className="flex items-center justify-between gap-4">
        <h1 className="font-display text-lg font-bold tracking-tight text-ink sm:text-xl">
          🕵️ Quién es Quién: Aventura Polaroid
        </h1>

        <div
          className={`rounded-full px-4 py-1.5 font-display text-sm font-semibold shadow-sm ring-1 ring-black/5 ${
            isMyTurn ? 'bg-lime-300 text-ink' : 'bg-white/70 text-ink/60'
          }`}
        >
          {isMyTurn ? 'Tu turno' : `Turno de ${opponentName}`}
        </div>
      </header>

      <div className="flex flex-col gap-5 lg:flex-row lg:items-start">
        <div className="relative flex-1 rounded-3xl bg-cream-dark/50 p-4 shadow-panel ring-1 ring-black/5 sm:p-6">
          <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6">
            {characters.map((character) => (
              <PolaroidCard
                key={character.id}
                character={character}
                discarded={discarded.has(character.id)}
                onClick={onToggleDiscard}
              />
            ))}
          </div>
        </div>

        {secretCharacter && (
          <div className="mx-auto w-40 shrink-0 rotate-2 rounded-[3px] bg-white p-2 pb-3 shadow-polaroid ring-1 ring-black/5 lg:mx-0">
            <div className="aspect-square w-full overflow-hidden rounded-[2px] bg-stone-200">
              <img
                src={secretCharacter.avatar}
                alt={secretCharacter.name}
                className="h-full w-full object-cover"
              />
            </div>
            <span className="mt-1.5 block text-center font-hand text-xl leading-none text-ink">
              Tu personaje
            </span>
          </div>
        )}
      </div>

      {log.length > 0 && (
        <div className="scrollbar-thin flex max-h-28 flex-wrap gap-2 overflow-y-auto rounded-2xl bg-white/60 p-3 ring-1 ring-black/5">
          {log.map((entry, i) => (
            <span
              key={i}
              className="rounded-full bg-white px-3 py-1 font-display text-xs text-ink/80 shadow-sm ring-1 ring-black/5"
            >
              {entry.text} <strong>{entry.answer ? 'Sí' : 'No'}</strong>
            </span>
          ))}
        </div>
      )}

      {guessBanner && (
        <div
          className={`rounded-2xl px-4 py-2 text-center font-display text-sm font-semibold ${
            guessBanner.correct ? 'bg-emerald-200 text-emerald-800' : 'bg-red-200 text-red-800'
          }`}
        >
          {guessBanner.text}
        </div>
      )}

      {waitingForAnswer && (
        <div className="rounded-2xl bg-white/70 px-4 py-2 text-center font-hand text-lg text-ink/70">
          Esperando la respuesta de {opponentName}...
        </div>
      )}

      {pendingQuestion && (
        <div className="rounded-2xl bg-white p-4 shadow-panel ring-1 ring-black/5">
          <p className="mb-2 font-display text-sm text-ink/80">
            <strong>{opponentName}</strong> pregunta: “{pendingQuestion.text}”
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => onAnswerPending(true)}
              className="rounded-full bg-emerald-300 px-5 py-1.5 font-display text-sm font-semibold text-ink shadow-sm transition hover:bg-emerald-200"
            >
              Sí
            </button>
            <button
              type="button"
              onClick={() => onAnswerPending(false)}
              className="rounded-full bg-red-300 px-5 py-1.5 font-display text-sm font-semibold text-ink shadow-sm transition hover:bg-red-200"
            >
              No
            </button>
          </div>
        </div>
      )}

      <QuestionPanel
        isMyTurn={isMyTurn}
        onAskAttribute={onAskAttribute}
        onAskCustom={onAskCustom}
        onSubmitGuess={onSubmitGuess}
        soundOn={soundOn}
        onToggleSound={onToggleSound}
      />
    </div>
  );
}
