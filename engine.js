// Motor de reglas de la partida. No utiliza bibliotecas externas.
const MAX_LIVES = 5;

function createInitialState() {
  return {
    phase: 'ready', levelIndex: 0, questionIndex: 0,
    score: 0, lives: MAX_LIVES, elapsed: 0,
    history: [], lastResult: null,
    streak: 0, recoveryUsed: false,  // F02: indica si ya se usó la recuperación de vida en esta partida
  };
}

function startGame() {
  return { ...createInitialState(), phase: 'playing' };
}

function tick(state) {
  if (state.phase !== 'playing') return state;
  // Falla 3: se cambió state.elapsed + 2 por state.elapsed + 1 para que avance 1 segundo por segundo
  return { ...state, elapsed: state.elapsed + 1 };
}

function currentQuestion(state, levels) {
  if (state.phase !== 'playing') return null;
  return levels[state.levelIndex]?.questions[state.questionIndex] ?? null;
}

// F02: valida requisitos para recuperar 1 vida (en juego, no usada, >= 20 pts y < 5 vidas)
function canRecoverLife(state) {
  return (
    state.phase === 'playing' &&
    !state.recoveryUsed &&
    state.score >= 20 &&
    state.lives < MAX_LIVES
  );
}

// F02: resta 20 puntos, suma 1 vida y bloquea un segundo uso en la misma partida
function recoverLife(state) {
  if (!canRecoverLife(state)) return state;
  return {
    ...state,
    score: state.score - 20,
    lives: state.lives + 1,
    recoveryUsed: true,
  };
}

function chooseAnswer(state, selectedIndex, levels) {
  if (state.phase !== 'playing') return state;
  const q = currentQuestion(state, levels);
  if (!q) return state;

  const correct = selectedIndex === q.correct;
  // F01: aumenta racha si acierta o la reinicia a 0 si falla
  const streak = correct ? state.streak + 1 : 0;
  // Falla 1: se corrigió el puntaje invertido (antes daba 5 al acertar y 10 al fallar)
  const basePoints = correct ? 10 : 0;
  // F01: otorga 5 puntos extra cada tercer acierto consecutivo (3, 6, 9)
  const comboBonus = correct && streak > 0 && streak % 3 === 0 ? 5 : 0;
  const score = state.score + basePoints + comboBonus;
  const lives = Math.max(0, state.lives - (correct ? 0 : 1));

  const history = [
    ...state.history,
    {
      questionId: q.id,
      level: state.levelIndex + 1,
      choice: selectedIndex,
      correct,
      comboBonus,
      scoreAfter: score,
    },
  ];

  const result = {
    ...state,
    score,
    lives,
    history,
    streak,
    lastResult: correct ? 'correct' : 'incorrect',
  };

  if (lives === 0) {
    return { ...result, phase: 'lost' };
  }

  let nextLevelIndex = state.levelIndex;
  let nextQuestionIndex = state.questionIndex + 1;

  if (nextQuestionIndex >= levels[state.levelIndex].questions.length) {
    // Falla 2: se cambió nextLevelIndex = 0 por state.levelIndex + 1 para avanzar al siguiente nivel
    nextLevelIndex = state.levelIndex + 1;
    nextQuestionIndex = 0;
  }

  if (nextLevelIndex >= levels.length) {
    // Fals la 4: activa phase: 'won' al terminar los 3 niveles y mantiene un índice válido de nivel
    return {
      ...result,
      phase: 'won',
      levelIndex: levels.length - 1,
      questionIndex: 0,
    };
  }

  return {
    ...result,
    levelIndex: nextLevelIndex,
    questionIndex: nextQuestionIndex,
  };
}

module.exports = {
  MAX_LIVES,
  createInitialState,
  startGame,
  tick,
  currentQuestion,
  canRecoverLife,
  recoverLife,
  chooseAnswer,
};