import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import characters from './characters.js';
import { RoomManager } from './rooms.js';

const app = express();
app.use(cors());
app.get('/', (_req, res) => res.send('Servidor de Quién es Quién: Aventura Polaroid en marcha.'));

const httpServer = createServer(app);
const io = new Server(httpServer, { cors: { origin: '*' } });

const roomManager = new RoomManager(characters);

io.on('connection', (socket) => {
  socket.on('createRoom', ({ playerName }, callback) => {
    const room = roomManager.createRoom(socket.id, playerName);
    socket.join(room.id);
    callback({ roomId: room.id, playerId: socket.id });
  });

  socket.on('joinRoom', ({ playerName, roomId }, callback) => {
    const result = roomManager.joinRoom((roomId || '').toUpperCase(), socket.id, playerName);
    if (result.error) {
      callback({ error: result.error });
      return;
    }

    const { room } = result;
    socket.join(room.id);

    room.players.forEach((player) => {
      io.to(player.id).emit('gameStart', {
        roomId: room.id,
        characters: room.characters,
        players: room.players.map((p) => ({ id: p.id, name: p.name })),
        turn: room.turn,
        secretCharacterId: player.secretCharacterId,
      });
    });

    callback({ success: true, roomId: room.id, playerId: socket.id });
  });

  socket.on('askQuestion', ({ roomId, type, attributeKey, text }) => {
    const room = roomManager.getRoom(roomId);
    if (!room || room.turn !== socket.id) return;

    const asker = roomManager.getPlayer(room, socket.id);
    const opponent = roomManager.getOpponent(room, socket.id);
    if (!asker || !opponent) return;

    if (type === 'attribute') {
      const secretCharacter = room.characters.find((c) => c.id === opponent.secretCharacterId);
      const answer = Boolean(secretCharacter?.[attributeKey]);
      room.turn = opponent.id;
      io.to(room.id).emit('questionAnswered', { text, answer, askerId: asker.id });
      io.to(room.id).emit('turnChanged', { turn: room.turn });
    } else {
      room.pendingQuestion = { text, askerId: asker.id };
      io.to(room.id).emit('questionPending', { text, askerId: asker.id });
    }
  });

  socket.on('answerQuestion', ({ roomId, answer }) => {
    const room = roomManager.getRoom(roomId);
    if (!room || !room.pendingQuestion) return;

    const opponent = roomManager.getOpponent(room, room.pendingQuestion.askerId);
    if (!opponent || opponent.id !== socket.id) return;

    const { text, askerId } = room.pendingQuestion;
    room.pendingQuestion = null;
    room.turn = socket.id;

    io.to(room.id).emit('questionAnswered', { text, answer, askerId });
    io.to(room.id).emit('turnChanged', { turn: room.turn });
  });

  socket.on('makeGuess', ({ roomId, characterId }) => {
    const room = roomManager.getRoom(roomId);
    if (!room || room.turn !== socket.id) return;

    const opponent = roomManager.getOpponent(room, socket.id);
    if (!opponent) return;

    const correct = characterId === opponent.secretCharacterId;
    io.to(room.id).emit('guessResult', { characterId, correct, guesserId: socket.id });

    if (correct) {
      room.status = 'finished';
      io.to(room.id).emit('gameOver', { winnerId: socket.id });
    } else {
      room.turn = opponent.id;
      io.to(room.id).emit('turnChanged', { turn: room.turn });
    }
  });

  socket.on('disconnect', () => {
    const result = roomManager.removePlayerBySocket(socket.id);
    if (result?.remainingPlayer) {
      io.to(result.remainingPlayer.id).emit('opponentLeft');
    }
  });
});

const PORT = process.env.PORT || 4000;
httpServer.listen(PORT, () => {
  console.log(`Servidor escuchando en el puerto ${PORT}`);
});
