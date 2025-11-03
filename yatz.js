
// State
const dice = [1,1,1,1,1];
const held = [false,false,false,false,false];
let rollsLeft = 3;
let round = 1;
const maxRounds = 13;


const scores = {
  ones: null, twos: null, threes: null, fours: null, fives: null, sixes: null,
  threeKind: null, fourKind: null, fullHouse: null, smallStraight: null,
  largeStraight: null, chance: null, yatzy: null
};


const diceContainer = document.getElementById('dice');
const rollsLeftEl = document.getElementById('rollsLeft');
const roundNumEl = document.getElementById('roundNum');
const statusEl = document.getElementById('status');
const upperBonusEl = document.getElementById('upperBonus');
const totalScoreEl = document.getElementById('totalScore');

// Initialize UI
function init() {
  // create 5 dice buttons
  diceContainer.innerHTML = '';
  for (let i = 0; i < 5; i++) {
    const btn = document.createElement('button');
    btn.className = 'die';
    btn.setAttribute('aria-pressed', 'false');
    btn.addEventListener('click', () => toggleHold(i));
    diceContainer.appendChild(btn);
  }

  document.getElementById('rollBtn').addEventListener('click', rollDice);
  document.getElementById('endTurnBtn').addEventListener('click', endTurnWithoutScoring);
  document.getElementById('resetBtn').addEventListener('click', resetGame);
  bindScoreButtons();
  updateUI(true);
}

function bindScoreButtons() {
  document.querySelectorAll('#scoreTable tbody tr[data-cat]').forEach(row => {
    row.querySelector('.scoreBtn').addEventListener('click', () => scoreCategory(row.dataset.cat));
  });
}

function rollDice() {
  if (rollsLeft <= 0) return;
  for (let i = 0; i < 5; i++) {
    if (!held[i]) dice[i] = Math.floor(Math.random() * 6) + 1;
  }
  rollsLeft--;
  updateUI();
  if (rollsLeft === 0) statusEl.textContent = 'Final roll used. Choose a category to score.';
}

function toggleHold(i) {
  if (rollsLeft === 3) { //roll once before hold
    statusEl.textContent = 'Roll once before holding dice.';
    return;
  }
  held[i] = !held[i];
  updateUI();
}

function endTurnWithoutScoring() {
  statusEl.textContent = 'You ended the turn. Please score a category (0 is allowed).';
}

function resetTurn() {
  for (let i = 0; i < 5; i++) held[i] = false;
  rollsLeft = 3;
}

function resetGame() {
  for (let i = 0; i < 5; i++) { dice[i] = 1; held[i] = false; }
  Object.keys(scores).forEach(k => scores[k] = null);
  round = 1;
  resetTurn();
  updateUI(true);
  statusEl.textContent = 'Game reset. Click Roll Dice to start.';
}

// scoring
const sum = arr => arr.reduce((a,b)=>a+b,0);
function counts() {
  const c = [0,0,0,0,0,0];
  for (const d of dice) c[d-1]++;
  return c;
}
function scoreUpper(face) {
  return dice.filter(d => d === face).length * face;
}
function isSmallStraight() {
  const set = new Set(dice);
  return (set.has(1)&&set.has(2)&&set.has(3)&&set.has(4)) ||
         (set.has(2)&&set.has(3)&&set.has(4)&&set.has(5)) ||
         (set.has(3)&&set.has(4)&&set.has(5)&&set.has(6));
}
function isLargeStraight() {
  const set = new Set(dice);
  return (set.size === 5) && ( // all unique
    ([1,2,3,4,5].every(v=>set.has(v)) || [2,3,4,5,6].every(v=>set.has(v)))
  );
}
function calculate(category) {
  const c = counts();
  switch(category){
    case 'ones': return scoreUpper(1);
    case 'twos': return scoreUpper(2);
    case 'threes': return scoreUpper(3);
    case 'fours': return scoreUpper(4);
    case 'fives': return scoreUpper(5);
    case 'sixes': return scoreUpper(6);
    case 'threeKind': return c.some(v=>v>=3) ? sum(dice) : 0;
    case 'fourKind': return c.some(v=>v>=4) ? sum(dice) : 0;
    case 'fullHouse': return (c.includes(3) && c.includes(2)) ? 25 : 0;
    case 'smallStraight': return isSmallStraight() ? 30 : 0;
    case 'largeStraight': return isLargeStraight() ? 40 : 0;
    case 'chance': return sum(dice);
    case 'yatzy': return c.includes(5) ? 50 : 0;
    default: return 0;
  }
}

function scoreCategory(cat) {
  if (scores[cat] !== null) return; // already used
  // must have rolled at least once this round
  if (rollsLeft === 3) {
    statusEl.textContent = 'Roll first, then choose a category to score.';
    return;
  }

  const pts = calculate(cat);
  scores[cat] = pts;
  statusEl.textContent = `Scored ${pts} in ${readable(cat)}.`;
  // prepare next round
  nextRound();
}

function nextRound() {
  round++;
  if (round > maxRounds) {
    endGame();
  } else {
    resetTurn();
    updateUI(true);
    statusEl.textContent += ' Start the next round when ready.';
  }
}

function endGame() {
  const total = computeTotals().grand;
  updateUI();
  alert(`Game Over! Final score: ${total}`);
  statusEl.textContent = `Game over — final score: ${total}. Click Reset Game to play again.`;
}

// Totals
function computeTotals() {
  const upperCats = ['ones','twos','threes','fours','fives','sixes'];
  const lowerCats = ['threeKind','fourKind','fullHouse','smallStraight','largeStraight','chance','yatzy'];
  const upper = upperCats.reduce((t,c)=>t + (scores[c] ?? 0), 0);
  const bonus = upper >= 63 ? 35 : 0;
  const lower = lowerCats.reduce((t,c)=>t + (scores[c] ?? 0), 0);
  const grand = upper + bonus + lower;
  return {upper, bonus, lower, grand};
}

// UI update
function updateUI(initial=false) {
  // dice
  [...diceContainer.children].forEach((btn, i) => {
    const pips = ['⚀','⚁','⚂','⚃','⚄','⚅'][dice[i]-1];
    btn.textContent = pips;
    btn.classList.toggle('held', held[i]);
    btn.setAttribute('aria-pressed', held[i] ? 'true' : 'false');
    btn.title = held[i] ? 'Held (click to release)' : 'Click to hold';
  });
  rollsLeftEl.textContent = String(rollsLeft);
  roundNumEl.textContent = String(Math.min(round, maxRounds));

  document.querySelectorAll('#scoreTable tbody tr[data-cat]').forEach(row => {
    const cat = row.dataset.cat;
    const cell = row.querySelector('.score');
    const btn = row.querySelector('.scoreBtn');
    if (scores[cat] === null) {
      
      const preview = (rollsLeft === 3 && !initial) ? '' : calculate(cat);
      cell.textContent = preview === '' ? '' : String(preview);
      btn.disabled = false;
    } else {
      cell.textContent = String(scores[cat]);
      btn.disabled = true;
    }
  });

  const totals = computeTotals();
  upperBonusEl.textContent = String(totals.bonus);
  totalScoreEl.textContent = String(totals.grand);
}

function readable(cat){
  return {
    ones:'Ones', twos:'Twos', threes:'Threes', fours:'Fours', fives:'Fives', sixes:'Sixes',
    threeKind:'Three of a Kind', fourKind:'Four of a Kind', fullHouse:'Full House',
    smallStraight:'Small Straight', largeStraight:'Large Straight', chance:'Chance', yatzy:'Yatzy'
  }[cat] || cat;
}

init();
