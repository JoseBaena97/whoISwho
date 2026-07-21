# Quién es Quién: Aventura Polaroid

Juego multijugador de "Quién es Quién" (Guess Who?) en tiempo real, con estética
de fotos Polaroid retro. Frontend en React + Vite + Tailwind, backend en
Node.js + Express + Socket.io.

## Estructura del proyecto

```
whoISwho/
├── server/                 # Backend (Node + Express + Socket.io)
│   ├── server.js            # Punto de entrada, eventos de socket
│   ├── rooms.js              # RoomManager: salas, turnos, personajes secretos
│   ├── characters.js         # Catálogo de 24 personajes con atributos
│   └── package.json
└── client/                  # Frontend (React + Vite + Tailwind)
    ├── index.html
    ├── src/
    │   ├── main.jsx
    │   ├── App.jsx           # Orquesta el estado del juego y los eventos de socket
    │   ├── index.css
    │   ├── lib/socket.js      # Instancia de socket.io-client
    │   └── components/
    │       ├── Lobby.jsx
    │       ├── GameBoard.jsx
    │       ├── PolaroidCard.jsx
    │       ├── QuestionPanel.jsx
    │       └── GameOverModal.jsx
    ├── tailwind.config.js
    ├── postcss.config.js
    ├── vite.config.js
    └── package.json
```

## Cómo ejecutarlo

**Backend** (puerto 4000):

```bash
cd server
npm install
npm run dev
```

**Frontend** (puerto 5173):

```bash
cd client
npm install
npm run dev
```

Abre `http://localhost:5173` en dos pestañas/navegadores distintos para
probar la partida con dos jugadores. Si despliegas el backend en otra URL,
define `VITE_SERVER_URL` en un `.env` dentro de `client/` antes de compilar.

## Cómo se juega

1. Un jugador crea una sala (`Crear sala nueva`) y recibe un código de 5 letras.
2. El segundo jugador se une con ese código (`Unirse`).
3. Al unirse el segundo jugador, el servidor asigna un personaje secreto
   aleatorio a cada uno (el que el rival debe adivinar) y sortea quién empieza.
4. En su turno, un jugador puede:
   - Pulsar una de las **preguntas rápidas** (gafas, pelo corto, hombre,
     sombrero, barba) — el servidor responde automáticamente consultando los
     atributos del personaje secreto del rival, y el turno pasa al rival.
   - Escribir una **pregunta libre** en el campo de texto — el rival la ve y
     responde Sí/No manualmente; el turno pasa a quien contesta.
   - Escribir el **nombre de un personaje** y pulsar "Adivinar" o "Confirmar"
     para intentar adivinar el personaje secreto del rival.
5. Cada jugador descarta Polaroids en su propio tablero haciendo clic sobre
   ellas (se voltean y muestran un sello de "Descartado"); esto es solo una
   ayuda visual local, igual que tachar cartas en el juego físico.
6. Gana quien adivina primero el personaje secreto correcto.

## Notas

- Los avatares usan fotos de stock de `randomuser.me`; los atributos
  (gafas, barba, sombrero, etc.) están definidos a mano en
  `server/characters.js` y no siempre coinciden pixel a pixel con la foto —
  sustitúyelos por tu propio set de fotos/atributos curados si lo necesitas
  para producción.
- El estado de las salas vive en memoria en el proceso del servidor; se
  pierde si el servidor se reinicia. Para producción real conviene mover
  esto a un store externo (Redis, etc.) si vas a escalar a varias instancias.
