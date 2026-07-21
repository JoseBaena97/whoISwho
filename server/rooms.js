const ROOM_CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

function generateRoomCode() {
  let code = '';
  for (let i = 0; i < 5; i += 1) {
    code += ROOM_CODE_ALPHABET[Math.floor(Math.random() * ROOM_CODE_ALPHABET.length)];
  }
  return code;
}

export class RoomManager {
  constructor(characters) {
    this.characters = characters;
    this.rooms = new Map();
  }

  createRoom(socketId, playerName) {
    let roomId = generateRoomCode();
    while (this.rooms.has(roomId)) {
      roomId = generateRoomCode();
    }

    const room = {
      id: roomId,
      characters: this.characters,
      players: [{ id: socketId, name: playerName || 'Jugador 1', secretCharacterId: null }],
      turn: null,
      status: 'waiting',
      pendingQuestion: null,
    };

    this.rooms.set(roomId, room);
    return room;
  }

  joinRoom(roomId, socketId, playerName) {
    const room = this.rooms.get(roomId);
    if (!room) return { error: 'Sala no encontrada. Revisa el código.' };
    if (room.players.length >= 2) return { error: 'Esa sala ya está llena.' };

    room.players.push({ id: socketId, name: playerName || 'Jugador 2', secretCharacterId: null });

    const [playerA, playerB] = room.players;
    playerA.secretCharacterId = this.randomCharacterId();
    playerB.secretCharacterId = this.randomCharacterId();
    room.turn = room.players[Math.round(Math.random())].id;
    room.status = 'playing';

    return { room };
  }

  randomCharacterId() {
    const pick = this.characters[Math.floor(Math.random() * this.characters.length)];
    return pick.id;
  }

  getRoom(roomId) {
    return this.rooms.get(roomId);
  }

  getPlayer(room, socketId) {
    return room.players.find((p) => p.id === socketId);
  }

  getOpponent(room, socketId) {
    return room.players.find((p) => p.id !== socketId);
  }

  removePlayerBySocket(socketId) {
    for (const room of this.rooms.values()) {
      const player = room.players.find((p) => p.id === socketId);
      if (player) {
        const remainingPlayer = room.players.find((p) => p.id !== socketId);
        this.rooms.delete(room.id);
        return { room, remainingPlayer };
      }
    }
    return null;
  }
}
