import { useState } from 'react';

export const QUICK_QUESTIONS = [
  { key: 'hasGlasses', label: '¿Tiene gafas?', color: 'bg-sky-200 hover:bg-sky-100' },
  { key: 'hasShortHair', label: '¿Pelo corto?', color: 'bg-emerald-200 hover:bg-emerald-100' },
  { key: 'isMale', label: '¿Es hombre?', color: 'bg-amber-200 hover:bg-amber-100' },
  { key: 'hasHat', label: '¿Usa sombrero?', color: 'bg-rose-200 hover:bg-rose-100' },
  { key: 'hasBeard', label: '¿Lleva barba?', color: 'bg-violet-200 hover:bg-violet-100' },
];

export default function QuestionPanel({
  isMyTurn,
  onAskAttribute,
  onAskCustom,
  onSubmitGuess,
  soundOn,
  onToggleSound,
}) {
  const [text, setText] = useState('');

  const submitAsQuestion = (e) => {
    e.preventDefault();
    if (!isMyTurn || !text.trim()) return;
    onAskCustom(text.trim());
    setText('');
  };

  const submitAsGuess = () => {
    if (!isMyTurn || !text.trim()) return;
    onSubmitGuess(text.trim());
    setText('');
  };

  return (
    <div className="flex flex-col gap-3 rounded-3xl bg-cream-dark/70 p-4 shadow-panel ring-1 ring-black/5 sm:flex-row sm:items-end">
      <div className="flex-1">
        <p className="mb-2 font-display text-xs font-semibold uppercase tracking-wide text-ink/60">
          Preguntas
        </p>
        <div className="mb-3 flex flex-wrap gap-2">
          {QUICK_QUESTIONS.map((q) => (
            <button
              key={q.key}
              type="button"
              disabled={!isMyTurn}
              onClick={() => onAskAttribute(q.key, q.label)}
              className={`rounded-full px-4 py-1.5 font-display text-sm font-medium text-ink shadow-sm ring-1 ring-black/5 transition disabled:cursor-not-allowed disabled:opacity-40 ${q.color}`}
            >
              {q.label}
            </button>
          ))}
        </div>

        <form onSubmit={submitAsQuestion} className="flex gap-2">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            disabled={!isMyTurn}
            placeholder={isMyTurn ? 'Tu Turno: Escribe tu pregunta aquí...' : 'Espera tu turno...'}
            className="w-full rounded-full border border-ink/10 bg-white px-4 py-2 font-display text-sm shadow-inner focus:outline-none focus:ring-2 focus:ring-amber-400 disabled:opacity-60"
          />
          <button
            type="button"
            disabled={!isMyTurn || !text.trim()}
            onClick={submitAsGuess}
            className="shrink-0 rounded-full bg-orange-300 px-5 py-2 font-display text-sm font-semibold text-ink shadow-polaroid transition hover:bg-orange-200 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Adivinar
          </button>
        </form>
      </div>

      <div className="flex shrink-0 items-center gap-3 self-stretch sm:self-auto">
        <button
          type="button"
          onClick={onToggleSound}
          aria-label={soundOn ? 'Silenciar sonido' : 'Activar sonido'}
          className="flex h-9 w-16 items-center rounded-full bg-white/80 px-1 shadow-inner ring-1 ring-black/10 transition"
        >
          <span
            className={`flex h-7 w-7 items-center justify-center rounded-full bg-ink text-cream shadow transition-transform ${
              soundOn ? 'translate-x-7' : 'translate-x-0'
            }`}
          >
            {soundOn ? '🔊' : '🔇'}
          </span>
        </button>
        <button
          type="button"
          disabled={!isMyTurn || !text.trim()}
          onClick={submitAsGuess}
          className="h-fit rounded-full bg-lime-300 px-6 py-2.5 font-display text-sm font-bold text-ink shadow-polaroid transition hover:bg-lime-200 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Confirmar
        </button>
      </div>
    </div>
  );
}
