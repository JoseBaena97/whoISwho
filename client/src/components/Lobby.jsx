import { useState } from 'react';

export default function Lobby({ onCreateRoom, onJoinRoom, error, pendingRoomId }) {
  const [name, setName] = useState('');
  const [code, setCode] = useState('');

  const canSubmit = name.trim().length > 0;

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="w-full max-w-md rounded-2xl bg-cream-dark/60 p-8 shadow-panel ring-1 ring-black/5">
        <h1 className="mb-1 text-center font-display text-2xl font-bold tracking-tight text-ink">
          🕵️ Quién es Quién
        </h1>
        <p className="mb-6 text-center font-hand text-2xl text-ink/70">Aventura Polaroid</p>

        <label className="mb-1 block font-display text-sm font-medium text-ink/80">Tu nombre</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Escribe tu nombre..."
          maxLength={16}
          className="mb-4 w-full rounded-full border border-ink/10 bg-white px-4 py-2 font-display text-sm shadow-inner focus:outline-none focus:ring-2 focus:ring-amber-400"
        />

        <button
          type="button"
          disabled={!canSubmit}
          onClick={() => onCreateRoom(name.trim())}
          className="mb-4 w-full rounded-full bg-amber-300 px-4 py-2 font-display text-sm font-semibold text-ink shadow-polaroid transition hover:bg-amber-200 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Crear sala nueva
        </button>

        <div className="mb-4 flex items-center gap-3">
          <div className="h-px flex-1 bg-ink/15" />
          <span className="font-hand text-lg text-ink/50">o únete a una</span>
          <div className="h-px flex-1 bg-ink/15" />
        </div>

        <div className="flex gap-2">
          <input
            value={code}
            onChange={(e) => setCode(e.target.value.toUpperCase())}
            placeholder="CÓDIGO"
            maxLength={5}
            className="w-full rounded-full border border-ink/10 bg-white px-4 py-2 font-display text-sm uppercase tracking-widest shadow-inner focus:outline-none focus:ring-2 focus:ring-sky-400"
          />
          <button
            type="button"
            disabled={!canSubmit || code.trim().length === 0}
            onClick={() => onJoinRoom(name.trim(), code.trim())}
            className="shrink-0 rounded-full bg-sky-300 px-4 py-2 font-display text-sm font-semibold text-ink shadow-polaroid transition hover:bg-sky-200 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Unirse
          </button>
        </div>

        {pendingRoomId && (
          <div className="mt-6 rounded-xl bg-white/70 p-4 text-center ring-1 ring-black/5">
            <p className="font-display text-xs uppercase tracking-wide text-ink/60">Comparte este código</p>
            <p className="font-display text-3xl font-bold tracking-[0.3em] text-ink">{pendingRoomId}</p>
            <p className="mt-2 font-hand text-lg text-ink/60">Esperando a que se una tu oponente...</p>
          </div>
        )}

        {error && (
          <p className="mt-4 rounded-lg bg-red-100 px-3 py-2 text-center font-display text-sm text-red-700">
            {error}
          </p>
        )}
      </div>
    </div>
  );
}
