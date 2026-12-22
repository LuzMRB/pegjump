// TRANSLATIONS — Bilingual strings for Peg Jump (ES / EN)

const TRANSLATIONS = {
  es: {
    subtitle: "¿Podrás resolver este puzle?",
    sectionTitle: "Empieza a resolver",
    sectionGoal: "Objetivo: que quede solo 1 ficha en el tablero.",
    statsPegs: "Fichas restantes:",
    statsMoves: "Movimientos:",
    statsTime: "Tiempo:",
    ariaUndo: "Deshacer último movimiento",
    ariaReset: "Reiniciar partida",
    ariaHint: "Pista",
    footerProject: "Proyecto de Ingeniería Web I",
    metaDescription: "Peg Jump - Juego clásico de fichas - Proyecto Full Stack para Ingeniería Web I",
    alertsVictory: "¡VICTORIA! Has dejado solo 1 ficha en {moves} movimientos y {time}.",
    alertsGameOver: "No quedan saltos posibles y te han quedado {pegs} fichas. El objetivo es dejar solo 1. ¡Inténtalo de nuevo!",
    onboardingTooltipStart: "Mueve esta ficha al hueco vacío para empezar",
    onboardingTooltipGoal: "Deja solo una ficha en el tablero"
  },
  en: {
    subtitle: "Can you solve this puzzle?",
    sectionTitle: "Start solving",
    sectionGoal: "Goal: leave only 1 peg on the board.",
    statsPegs: "Pegs remaining:",
    statsMoves: "Moves:",
    statsTime: "Time:",
    ariaUndo: "Undo last move",
    ariaReset: "Restart game",
    ariaHint: "Hint",
    footerProject: "Web Engineering I Project",
    metaDescription: "Peg Jump - Classic peg board game - Full Stack project for Web Engineering I",
    alertsVictory: "VICTORY! You left only 1 peg in {moves} moves and {time}.",
    alertsGameOver: "No jumps left and you still have {pegs} pegs. The goal is to leave only 1. Try again!",
    onboardingTooltipStart: "Move this peg to the empty hole to start",
    onboardingTooltipGoal: "Leave only one peg on the board"
  }
};

if (typeof window !== 'undefined') {
  window.TRANSLATIONS = TRANSLATIONS;
}
