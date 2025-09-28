import { GameController } from './modules/GameController.js';

const canvas = document.getElementById('game-canvas');
const ctx = canvas.getContext('2d');
const scoreEl = document.getElementById('score');
const overlay = document.getElementById('overlay');
const restartBtn = document.getElementById('restart-btn');
const difficultySelect = document.getElementById('difficulty');
const playerNameInput = document.getElementById('player-name');
const saveScoreBtn = document.getElementById('save-score-btn');
const showLeaderboardBtn = document.getElementById('show-leaderboard-btn');
const leaderboardModal = document.getElementById('leaderboard-modal');
const closeLeaderboardBtn = document.getElementById('close-leaderboard-btn');
const clearLeaderboardBtn = document.getElementById('clear-leaderboard-btn');
const leaderboardList = document.getElementById('leaderboard-list');

const controller = new GameController(canvas, ctx, scoreEl, overlay);
let currentTab = 'all';

function onRestart() {
  // Ensure overlay is hidden immediately on user click
  controller.hideOverlay?.();
  controller.restart();
}

function onDifficultyChange() {
  const difficulty = difficultySelect.value;
  controller.setDifficulty(difficulty);
  // Restart game with new difficulty
  controller.restart();
}

function onSaveScore() {
  const playerName = playerNameInput.value.trim() || 'Anonymous';
  const rank = controller.saveScore(playerName);
  
  // Show success message
  const overlayDesc = document.getElementById('overlay-desc');
  overlayDesc.textContent = `Score saved! Rank: #${rank}`;
  
  // Hide score input
  document.getElementById('score-input').hidden = true;
  
  // Clear input for next time
  playerNameInput.value = '';
}

function showLeaderboard() {
  leaderboardModal.hidden = false;
  updateLeaderboardDisplay();
}

function hideLeaderboard() {
  leaderboardModal.hidden = true;
}

function updateLeaderboardDisplay() {
  const leaderboard = controller.getLeaderboard();
  let scores;
  
  if (currentTab === 'all') {
    scores = leaderboard.getTopScores(10);
  } else {
    scores = leaderboard.getScoresByDifficulty(currentTab);
  }
  
  leaderboardList.innerHTML = '';
  
  if (scores.length === 0) {
    leaderboardList.innerHTML = '<div style="text-align: center; color: #6b7280; padding: 20px;">No scores yet!</div>';
    return;
  }
  
  scores.forEach((entry, index) => {
    const entryEl = document.createElement('div');
    entryEl.className = 'leaderboard-entry';
    entryEl.innerHTML = `
      <div class="leaderboard-rank">#${index + 1}</div>
      <div class="leaderboard-name">${entry.playerName}</div>
      <div class="leaderboard-score">
        ${entry.score}
        <span class="leaderboard-difficulty">${entry.difficulty}</span>
      </div>
      <div class="leaderboard-date">${entry.date}</div>
    `;
    leaderboardList.appendChild(entryEl);
  });
}

function onTabChange(event) {
  // Update active tab
  document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
  event.target.classList.add('active');
  
  // Update current tab and refresh display
  currentTab = event.target.dataset.tab;
  updateLeaderboardDisplay();
}

function onClearLeaderboard() {
  if (confirm('Are you sure you want to clear all scores? This cannot be undone.')) {
    controller.getLeaderboard().clearScores();
    updateLeaderboardDisplay();
  }
}

// Event listeners
restartBtn.addEventListener('click', onRestart);
difficultySelect.addEventListener('change', onDifficultyChange);
saveScoreBtn.addEventListener('click', onSaveScore);
showLeaderboardBtn.addEventListener('click', showLeaderboard);
closeLeaderboardBtn.addEventListener('click', hideLeaderboard);
clearLeaderboardBtn.addEventListener('click', onClearLeaderboard);

// Tab switching
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', onTabChange);
});

// Enter key to save score
playerNameInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    onSaveScore();
  }
});

// Close leaderboard on outside click
leaderboardModal.addEventListener('click', (e) => {
  if (e.target === leaderboardModal) {
    hideLeaderboard();
  }
});

window.addEventListener('keydown', (e) => {
  if (e.code === 'Space') {
    e.preventDefault();
    controller.onJump();
  }
});

canvas.addEventListener('mousedown', () => controller.onJump());

controller.start();


