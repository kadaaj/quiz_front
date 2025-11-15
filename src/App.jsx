import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Trophy, Users, Clock, Play, RotateCcw, ChevronLeft, ChevronRight, Star, Zap } from 'lucide-react';

// 🎮 BANCO DE PERGUNTAS EXPANDIDO (50+ perguntas em categorias)
const questionBank = {
  geral: [
    { q: "Qual é a capital do Brasil?", a: "Brasília", difficulty: "easy" },
    { q: "Quantos dias tem um ano bissexto?", a: "366 dias", difficulty: "easy" },
    { q: "Qual é o maior oceano do mundo?", a: "Oceano Pacífico", difficulty: "easy" },
    { q: "Quem pintou a Mona Lisa?", a: "Leonardo da Vinci", difficulty: "medium" },
    { q: "Qual é o rio mais extenso do mundo?", a: "Rio Amazonas", difficulty: "medium" },
    { q: "Em que ano o homem pisou na Lua pela primeira vez?", a: "1969", difficulty: "medium" },
    { q: "Qual é o país com mais população no mundo?", a: "Índia (ultrapassou a China em 2023)", difficulty: "medium" },
    { q: "Quantos ossos tem o corpo humano adulto?", a: "206 ossos", difficulty: "hard" },
    { q: "Qual é a montanha mais alta do mundo?", a: "Monte Everest", difficulty: "easy" },
    { q: "Qual é a velocidade da luz?", a: "Aproximadamente 300.000 km/s", difficulty: "hard" },
  ],
  esportes: [
    { q: "Quantos jogadores tem um time de futebol em campo?", a: "11 jogadores", difficulty: "easy" },
    { q: "Em que país surgiu o futebol moderno?", a: "Inglaterra", difficulty: "medium" },
    { q: "Quantos Grand Slams de tênis existem?", a: "4 (Australian Open, Roland Garros, Wimbledon, US Open)", difficulty: "medium" },
    { q: "Quem é considerado o maior jogador de basquete de todos os tempos?", a: "Michael Jordan", difficulty: "easy" },
    { q: "Qual seleção ganhou mais Copas do Mundo?", a: "Brasil (5 copas)", difficulty: "easy" },
    { q: "Quantos metros tem uma piscina olímpica?", a: "50 metros", difficulty: "medium" },
    { q: "Em que ano foi a primeira Copa do Mundo?", a: "1930", difficulty: "hard" },
    { q: "Quantos rounds tem uma luta de boxe profissional?", a: "12 rounds (atualmente)", difficulty: "medium" },
    { q: "Qual esporte usa o termo 'love' para zero pontos?", a: "Tênis", difficulty: "easy" },
    { q: "Quantos jogadores tem um time de vôlei em quadra?", a: "6 jogadores", difficulty: "easy" },
  ],
  historia: [
    { q: "Em que ano foi descoberto o Brasil?", a: "1500", difficulty: "easy" },
    { q: "Quem foi o primeiro presidente do Brasil?", a: "Marechal Deodoro da Fonseca", difficulty: "medium" },
    { q: "Em que ano caiu o Muro de Berlim?", a: "1989", difficulty: "medium" },
    { q: "Quem foi a primeira mulher a ganhar um Prêmio Nobel?", a: "Marie Curie", difficulty: "hard" },
    { q: "Qual foi a civilização que construiu as pirâmides?", a: "Egípcios", difficulty: "easy" },
    { q: "Em que ano começou a Segunda Guerra Mundial?", a: "1939", difficulty: "medium" },
    { q: "Quem escreveu 'Os Lusíadas'?", a: "Luís de Camões", difficulty: "medium" },
    { q: "Qual foi o primeiro imperador de Roma?", a: "Augusto (Otávio)", difficulty: "hard" },
    { q: "Em que ano ocorreu a Proclamação da República no Brasil?", a: "1889", difficulty: "medium" },
    { q: "Quem foi Cleópatra?", a: "Última rainha do Egito Antigo", difficulty: "easy" },
  ],
  ciencias: [
    { q: "Qual é o planeta mais próximo do Sol?", a: "Mercúrio", difficulty: "easy" },
    { q: "Qual é a fórmula química da água?", a: "H2O", difficulty: "easy" },
    { q: "Quantos elementos químicos tem na tabela periódica?", a: "118 elementos", difficulty: "medium" },
    { q: "Qual é o maior órgão do corpo humano?", a: "A pele", difficulty: "medium" },
    { q: "O que é fotossíntese?", a: "Processo das plantas de produzir energia usando luz solar", difficulty: "medium" },
    { q: "Qual é a temperatura de ebulição da água?", a: "100°C", difficulty: "easy" },
    { q: "Quantos cromossomos tem o ser humano?", a: "46 cromossomos (23 pares)", difficulty: "hard" },
    { q: "Qual cientista desenvolveu a teoria da relatividade?", a: "Albert Einstein", difficulty: "easy" },
    { q: "Qual é o metal mais abundante na crosta terrestre?", a: "Alumínio", difficulty: "hard" },
    { q: "O que é DNA?", a: "Ácido desoxirribonucleico - material genético", difficulty: "medium" },
  ],
  entretenimento: [
    { q: "Qual é o filme mais visto de todos os tempos?", a: "Avatar (2009)", difficulty: "medium" },
    { q: "Quem é o autor de Harry Potter?", a: "J.K. Rowling", difficulty: "easy" },
    { q: "Qual banda lançou a música 'Bohemian Rhapsody'?", a: "Queen", difficulty: "easy" },
    { q: "Quantos filmes tem a saga Star Wars principal?", a: "9 filmes", difficulty: "medium" },
    { q: "Qual é a série mais assistida da Netflix?", a: "Stranger Things (uma das mais)", difficulty: "medium" },
    { q: "Quem interpretou Jack Sparrow em Piratas do Caribe?", a: "Johnny Depp", difficulty: "easy" },
    { q: "Qual artista brasileiro tem mais seguidores no Instagram?", a: "Neymar Jr", difficulty: "medium" },
    { q: "Em que ano foi lançado o primeiro iPhone?", a: "2007", difficulty: "hard" },
    { q: "Qual é o nome verdadeiro de Lady Gaga?", a: "Stefani Germanotta", difficulty: "hard" },
    { q: "Quantos Oscars o filme Titanic ganhou?", a: "11 Oscars", difficulty: "medium" },
  ],
};

// 🎵 SONS DO JOGO (usando Web Audio API)
const useSounds = () => {
  const [soundEnabled, setSoundEnabled] = useState(true);
  const audioContext = useRef(null);

  useEffect(() => {
    audioContext.current = new (window.AudioContext || window.webkitAudioContext)();
  }, []);

  const playSound = (type) => {
    if (!soundEnabled || !audioContext.current) return;

    const ctx = audioContext.current;
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    switch (type) {
      case 'correct':
        oscillator.frequency.setValueAtTime(523.25, ctx.currentTime);
        oscillator.frequency.setValueAtTime(659.25, ctx.currentTime + 0.1);
        oscillator.frequency.setValueAtTime(783.99, ctx.currentTime + 0.2);
        gainNode.gain.setValueAtTime(0.3, ctx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5);
        break;
      case 'wrong':
        oscillator.frequency.setValueAtTime(200, ctx.currentTime);
        oscillator.frequency.setValueAtTime(150, ctx.currentTime + 0.1);
        gainNode.gain.setValueAtTime(0.3, ctx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
        break;
      case 'timeout':
        oscillator.frequency.setValueAtTime(440, ctx.currentTime);
        oscillator.frequency.setValueAtTime(440, ctx.currentTime + 0.1);
        oscillator.frequency.setValueAtTime(440, ctx.currentTime + 0.2);
        gainNode.gain.setValueAtTime(0.4, ctx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.4);
        break;
      case 'flip':
        oscillator.frequency.setValueAtTime(800, ctx.currentTime);
        gainNode.gain.setValueAtTime(0.1, ctx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);
        break;
      default:
        return;
    }

    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + 0.5);
  };

  return { soundEnabled, setSoundEnabled, playSound };
};

// 🎊 COMPONENTE DE CONFETE
const Confetti = ({ show }) => {
  if (!show) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      {[...Array(50)].map((_, i) => (
        <div
          key={i}
          className="absolute animate-confetti"
          style={{
            left: `${Math.random() * 100}%`,
            top: '-10px',
            animationDelay: `${Math.random() * 0.5}s`,
            animationDuration: `${2 + Math.random() * 2}s`,
          }}
        >
          <div
            className="w-2 h-2 rounded-full"
            style={{
              backgroundColor: ['#FFD700', '#B19CD9', '#FF6B9D', '#4ECDC4', '#95E1D3'][
                Math.floor(Math.random() * 5)
              ],
            }}
          />
        </div>
      ))}
    </div>
  );
};

function App() {
  const [gameStarted, setGameStarted] = useState(false);
  const [currentCategory, setCurrentCategory] = useState('geral');
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);
  const [timerActive, setTimerActive] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const [teams, setTeams] = useState([
    { name: 'Time 1', score: 0, color: '#B19CD9' },
    { name: 'Time 2', score: 0, color: '#FFD700' },
  ]);
  const [currentTeam, setCurrentTeam] = useState(0);

  const { soundEnabled, setSoundEnabled, playSound } = useSounds();

  useEffect(() => {
    if (timerActive && timeLeft > 0 && !showAnswer) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && timerActive) {
      playSound('timeout');
      setTimerActive(false);
      handleWrongAnswer();
    }
  }, [timerActive, timeLeft, showAnswer]);

  const startGame = (category) => {
    const categoryQuestions = questionBank[category] || questionBank.geral;
    const shuffled = [...categoryQuestions].sort(() => Math.random() - 0.5);
    setQuestions(shuffled);
    setCurrentCategory(category);
    setCurrentQuestionIndex(0);
    setShowAnswer(false);
    setGameStarted(true);
    setTimeLeft(30);
    setTimerActive(true);
    setCurrentTeam(0);
    setTeams([
      { name: 'Time 1', score: 0, color: '#B19CD9' },
      { name: 'Time 2', score: 0, color: '#FFD700' },
    ]);
  };

  const toggleAnswer = () => {
    setShowAnswer(!showAnswer);
    playSound('flip');
    setTimerActive(false);
  };

  const handleCorrectAnswer = () => {
    playSound('correct');
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 3000);

    const newTeams = [...teams];
    const currentQuestion = questions[currentQuestionIndex];
    const points = currentQuestion.difficulty === 'easy' ? 1 : currentQuestion.difficulty === 'medium' ? 2 : 3;
    newTeams[currentTeam].score += points;
    setTeams(newTeams);

    nextQuestion();
  };

  const handleWrongAnswer = () => {
    playSound('wrong');
    setCurrentTeam((currentTeam + 1) % 2);
    nextQuestion();
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setShowAnswer(false);
      setTimeLeft(30);
      setTimerActive(true);
    } else {
      setGameStarted(false);
    }
  };

  const previousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
      setShowAnswer(false);
      setTimeLeft(30);
      setTimerActive(false);
    }
  };

  const resetGame = () => {
    setGameStarted(false);
    setCurrentQuestionIndex(0);
    setShowAnswer(false);
    setTimeLeft(30);
    setTimerActive(false);
  };

  if (!gameStarted) {
    const winner = teams[0].score > teams[1].score ? teams[0] : teams[1];
    const isDraw = teams[0].score === teams[1].score;

    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900 flex items-center justify-center p-4">
        <div className="max-w-4xl w-full">
          <div className="text-center mb-8 animate-fade-in">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Zap className="w-12 h-12 text-yellow-400 animate-pulse" />
              <h1 className="text-6xl font-bold text-yellow-400 tracking-tight">
                PASSA OU REPASSA
              </h1>
              <Zap className="w-12 h-12 text-yellow-400 animate-pulse" />
            </div>
            <p className="text-purple-200 text-xl">NSaartes Brinquedos</p>
          </div>

          {teams[0].score > 0 || teams[1].score > 0 ? (
            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 mb-8 border-2 border-yellow-400 animate-scale-in">
              <div className="text-center mb-6">
                <Trophy className="w-16 h-16 text-yellow-400 mx-auto mb-4 animate-bounce" />
                <h2 className="text-4xl font-bold text-white mb-2">
                  {isDraw ? '🤝 EMPATE!' : `🏆 ${winner.name} VENCEU!`}
                </h2>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {teams.map((team, index) => (
                  <div
                    key={index}
                    className="bg-white/5 rounded-xl p-6 text-center border-2"
                    style={{ borderColor: team.color }}
                  >
                    <h3 className="text-2xl font-bold text-white mb-2">{team.name}</h3>
                    <p className="text-5xl font-bold" style={{ color: team.color }}>
                      {team.score}
                    </p>
                    <p className="text-purple-200 text-sm mt-2">pontos</p>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border-2 border-purple-400">
            <h2 className="text-3xl font-bold text-white text-center mb-6 flex items-center justify-center gap-2">
              <Star className="w-8 h-8 text-yellow-400" />
              Escolha uma Categoria
              <Star className="w-8 h-8 text-yellow-400" />
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {Object.keys(questionBank).map((category) => (
                <button
                  key={category}
                  onClick={() => startGame(category)}
                  className="bg-gradient-to-br from-purple-600 to-purple-700 hover:from-purple-500 hover:to-purple-600 text-white font-bold py-6 px-8 rounded-2xl transition-all duration-300 transform hover:scale-105 hover:shadow-2xl border-2 border-purple-400 capitalize text-xl"
                >
                  {category === 'geral' && '🌍'}
                  {category === 'esportes' && '⚽'}
                  {category === 'historia' && '📜'}
                  {category === 'ciencias' && '🔬'}
                  {category === 'entretenimento' && '🎬'}
                  <br />
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="text-center mt-6">
            <button
              onClick={() => setSoundEnabled(!soundEnabled)}
              className="text-white hover:text-yellow-400 transition-colors flex items-center gap-2 mx-auto"
            >
              {soundEnabled ? <Volume2 className="w-6 h-6" /> : <VolumeX className="w-6 h-6" />}
              <span>{soundEnabled ? 'Som Ativado' : 'Som Desativado'}</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
  const currentTeamData = teams[currentTeam];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900 flex items-center justify-center p-4">
      <Confetti show={showConfetti} />

      <div className="max-w-4xl w-full">
        <div className="text-center mb-6 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold text-yellow-400 mb-2">PASSA OU REPASSA</h1>
          <p className="text-purple-200 capitalize">Categoria: {currentCategory}</p>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          {teams.map((team, index) => (
            <div
              key={index}
              className={`bg-white/10 backdrop-blur-md rounded-2xl p-4 border-4 transition-all duration-300 ${
                currentTeam === index ? 'scale-105 shadow-2xl' : 'opacity-70'
              }`}
              style={{ borderColor: currentTeam === index ? team.color : 'transparent' }}
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold text-white">{team.name}</h3>
                  {currentTeam === index && (
                    <p className="text-sm text-yellow-400 flex items-center gap-1">
                      <Play className="w-4 h-4" /> Sua vez!
                    </p>
                  )}
                </div>
                <div className="text-right">
                  <p className="text-4xl font-bold" style={{ color: team.color }}>
                    {team.score}
                  </p>
                  <p className="text-xs text-purple-200">pts</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-white font-medium flex items-center gap-2">
              <Clock className="w-5 h-5" />
              Tempo: {timeLeft}s
            </span>
            <span className="text-white font-medium">
              Pergunta {currentQuestionIndex + 1} de {questions.length}
            </span>
          </div>
          <div className="bg-white/20 rounded-full h-3 overflow-hidden">
            <div
              className="bg-gradient-to-r from-yellow-400 to-yellow-500 h-full transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="bg-white/20 rounded-full h-2 overflow-hidden mt-2">
            <div
              className={`h-full transition-all duration-1000 ${
                timeLeft > 10 ? 'bg-green-500' : timeLeft > 5 ? 'bg-yellow-500' : 'bg-red-500'
              } ${timeLeft <= 5 ? 'animate-pulse' : ''}`}
              style={{ width: `${(timeLeft / 30) * 100}%` }}
            />
          </div>
        </div>

        <div className="perspective-1000 mb-6">
          <div
            className={`relative transition-all duration-700 transform-style-3d ${
              showAnswer ? 'rotate-y-180' : ''
            }`}
            style={{ transformStyle: 'preserve-3d' }}
          >
            <div
              className="bg-white/10 backdrop-blur-md rounded-3xl p-8 md:p-12 border-4 border-purple-400 cursor-pointer hover:shadow-2xl transition-all duration-300 backface-hidden"
              onClick={toggleAnswer}
              style={{ backfaceVisibility: 'hidden' }}
            >
              <div className="text-center">
                <div className="mb-4">
                  <span className="inline-block px-4 py-2 bg-yellow-400 text-purple-900 font-bold rounded-full text-sm">
                    {currentQuestion.difficulty === 'easy' && '⭐ Fácil (1 ponto)'}
                    {currentQuestion.difficulty === 'medium' && '⭐⭐ Médio (2 pontos)'}
                    {currentQuestion.difficulty === 'hard' && '⭐⭐⭐ Difícil (3 pontos)'}
                  </span>
                </div>
                <h2 className="text-2xl md:text-4xl font-bold text-white mb-8">
                  {currentQuestion.q}
                </h2>
                <p className="text-purple-200 text-lg animate-pulse">
                  👆 Clique para revelar a resposta
                </p>
              </div>
            </div>

            <div
              className="absolute inset-0 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-3xl p-8 md:p-12 border-4 border-yellow-600 cursor-pointer hover:shadow-2xl transition-all duration-300 rotate-y-180 backface-hidden"
              onClick={toggleAnswer}
              style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
            >
              <div className="text-center h-full flex flex-col items-center justify-center">
                <p className="text-purple-900 font-bold text-xl mb-4">RESPOSTA:</p>
                <h2 className="text-3xl md:text-5xl font-bold text-purple-900 mb-8">
                  {currentQuestion.a}
                </h2>
                <p className="text-purple-700 text-lg">👆 Clique para voltar</p>
              </div>
            </div>
          </div>
        </div>

        {showAnswer && (
          <div className="grid grid-cols-2 gap-4 mb-6 animate-fade-in">
            <button
              onClick={handleCorrectAnswer}
              className="bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-6 rounded-2xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2 text-lg"
            >
              ✅ ACERTOU
            </button>
            <button
              onClick={handleWrongAnswer}
              className="bg-red-500 hover:bg-red-600 text-white font-bold py-4 px-6 rounded-2xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2 text-lg"
            >
              ❌ ERROU / PASSOU
            </button>
          </div>
        )}

        <div className="flex gap-4 justify-center">
          <button
            onClick={previousQuestion}
            disabled={currentQuestionIndex === 0}
            className="bg-white/20 hover:bg-white/30 disabled:opacity-30 disabled:cursor-not-allowed text-white font-bold py-3 px-6 rounded-xl transition-all duration-300 flex items-center gap-2"
          >
            <ChevronLeft className="w-5 h-5" />
            Anterior
          </button>
          <button
            onClick={resetGame}
            className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-6 rounded-xl transition-all duration-300 flex items-center gap-2"
          >
            <RotateCcw className="w-5 h-5" />
            Reiniciar
          </button>
          <button
            onClick={() => setSoundEnabled(!soundEnabled)}
            className="bg-white/20 hover:bg-white/30 text-white font-bold py-3 px-6 rounded-xl transition-all duration-300"
          >
            {soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <style jsx>{`
        @keyframes confetti {
          0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
          }
        }
        .animate-confetti {
          animation: confetti linear forwards;
        }
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.6s ease-out;
        }
        @keyframes scale-in {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-scale-in {
          animation: scale-in 0.5s ease-out;
        }
        .perspective-1000 {
          perspective: 1000px;
        }
        .transform-style-3d {
          transform-style: preserve-3d;
        }
        .backface-hidden {
          backface-visibility: hidden;
        }
        .rotate-y-180 {
          transform: rotateY(180deg);
        }
      `}</style>
    </div>
  );
}

export default App;
