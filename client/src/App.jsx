import { useEffect, useRef, useState } from 'react';
import { socket } from './lib/socket.js';
import Lobby from './components/Lobby.jsx';
import GameBoard from './components/GameBoard.jsx';
import GameOverModal from './components/GameOverModal.jsx';

export default function App() {
  const [screen, setScreen] = useState('lobby');
  const [error, setError] = useState('');
  const [pendingRoomId, setPendingRoomId] = useState('');

  const [roomId, setRoomId] = useState('');
  const [playerId, setPlayerId] = useState(null);
  const [players, setPlayers] = useState([]);
  const [characters, setCharacters] = useState([]);
  const [secretCharacterId, setSecretCharacterId] = useState(null);
  const [turn, setTurn] = useState(null);

  const [discarded, setDiscarded] = useState(new Set());
  const [log, setLog] = useState([]);
  const [pendingQuestion, setPendingQuestion] = useState(null);
  const [guessBanner, setGuessBanner] = useState(null);
  const [winnerId, setWinnerId] = useState(null);
  const [soundOn, setSoundOn] = useState(true);

  const bannerTimeout = useRef(null);

  useEffect(() => {
    socket.connect();

    const onConnect = () => setPlayerId(socket.id);

    const onGameStart = (data) => {
      setRoomId(data.roomId);
      setCharacters(data.characters);
      setPlayers(data.players);
      setTurn(data.turn);
      setSecretCharacterId(data.secretCharacterId);
      setDiscarded(new Set());
      setLog([]);
      setPendingQuestion(null);
      setGuessBanner(null);
      setWinnerId(null);
      setError('');
      setScreen('playing');
    };

    const onQuestionPending = (data) => setPendingQuestion(data);

    const onQuestionAnswered = (data) => {
      setPendingQuestion(null);
      setLog((prev) => [...prev, data]);
    };

    const onTurnChanged = ({ turn: nextTurn }) => setTurn(nextTurn);

    const onGuessResult = (data) => {
      const iGuessed = data.guesserId === socket.id;
      const text = data.correct
        ? iGuessed
          ? '¡Adivinaste el personaje correcto!'
          : 'Tu oponente adivinó el personaje correcto.'
        : iGuessed
          ? 'Fallaste esa suposición.'
          : 'Tu oponente falló su suposición.';
      setGuessBanner({ correct: data.correct, text });
      clearTimeout(bannerTimeout.current);
      bannerTimeout.current = setTimeout(() => setGuessBanner(null), 3500);
    };

    const onGameOver = ({ winnerId: winner }) => {
      setWinnerId(winner);
      setScreen('gameover');
    };

    const onOpponentLeft = () => {
      setError('Tu oponente abandonó la partida.');
      setScreen('lobby');
      setPendingRoomId('');
    };

    socket.on('connect', onConnect);
    socket.on('gameStart', onGameStart);
    socket.on('questionPending', onQuestionPending);
    socket.on('questionAnswered', onQuestionAnswered);
    socket.on('turnChanged', onTurnChanged);
    socket.on('guessResult', onGuessResult);
    socket.on('gameOver', onGameOver);
    socket.on('opponentLeft', onOpponentLeft);

    return () => {
      socket.off('connect', onConnect);
      socket.off('gameStart', onGameStart);
      socket.off('questionPending', onQuestionPending);
      socket.off('questionAnswered', onQuestionAnswered);
      socket.off('turnChanged', onTurnChanged);
      socket.off('guessResult', onGuessResult);
      socket.off('gameOver', onGameOver);
      socket.off('opponentLeft', onOpponentLeft);
      socket.disconnect();
    };
  }, []);

  const handleCreateRoom = (name) => {
    socket.emit('createRoom', { playerName: name }, (res) => {
      setPendingRoomId(res.roomId);
      setRoomId(res.roomId);
    });
  };

  const handleJoinRoom = (name, code) => {
    socket.emit('joinRoom', { playerName: name, roomId: code }, (res) => {
      if (res.error) setError(res.error);
    });
  };

  const handleToggleDiscard = (characterId) => {
    setDiscarded((prev) => {
      const next = new Set(prev);
      if (next.has(characterId)) next.delete(characterId);
      else next.add(characterId);
      return next;
    });
  };

  const handleAskAttribute = (attributeKey, text) => {
    socket.emit('askQuestion', { roomId, type: 'attribute', attributeKey, text });
  };

  const handleAskCustom = (text) => {
    socket.emit('askQuestion', { roomId, type: 'custom', text });
  };

  const handleAnswerPending = (answer) => {
    socket.emit('answerQuestion', { roomId, answer });
  };

  const handleSubmitGuess = (text) => {
    const match = characters.find((c) => c.name.toLowerCase() === text.toLowerCase());
    if (!match) {
      setGuessBanner({ correct: false, text: `No hay ningún personaje llamado "${text}".` });
      clearTimeout(bannerTimeout.current);
      bannerTimeout.current = setTimeout(() => setGuessBanner(null), 3500);
      return;
    }
    socket.emit('makeGuess', { roomId, characterId: match.id });
  };

  const handleRestart = () => {
    setScreen('lobby');
    setPendingRoomId('');
    setRoomId('');
    setWinnerId(null);
  };

  if (screen === 'lobby') {
    return (
      <Lobby
        onCreateRoom={handleCreateRoom}
        onJoinRoom={handleJoinRoom}
        error={error}
        pendingRoomId={pendingRoomId}
      />
    );
  }

  const opponent = players.find((p) => p.id !== playerId);
  const secretCharacter = characters.find((c) => c.id === secretCharacterId);
  const won = winnerId === playerId;
  const winnerName = winnerId === opponent?.id ? opponent?.name : 'Tú';

  return (
    <>
      <GameBoard
        characters={characters}
        secretCharacter={secretCharacter}
        opponentName={opponent?.name ?? 'tu oponente'}
        isMyTurn={turn === playerId}
        discarded={discarded}
        onToggleDiscard={handleToggleDiscard}
        log={log}
        pendingQuestion={pendingQuestion && pendingQuestion.askerId !== playerId ? pendingQuestion : null}
        waitingForAnswer={Boolean(pendingQuestion) && pendingQuestion.askerId === playerId}
        onAnswerPending={handleAnswerPending}
        onAskAttribute={handleAskAttribute}
        onAskCustom={handleAskCustom}
        onSubmitGuess={handleSubmitGuess}
        soundOn={soundOn}
        onToggleSound={() => setSoundOn((v) => !v)}
        guessBanner={guessBanner}
      />
      {screen === 'gameover' && (
        <GameOverModal won={won} winnerName={winnerName} onRestart={handleRestart} />
      )}
    </>
  );
}
