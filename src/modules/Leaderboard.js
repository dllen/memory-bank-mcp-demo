export class Leaderboard {
  constructor() {
    this.storageKey = 'flappyBirdLeaderboard';
    this.maxEntries = 10;
    this.scores = this.loadScores();
  }

  loadScores() {
    try {
      const stored = localStorage.getItem(this.storageKey);
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.warn('Failed to load leaderboard from localStorage:', error);
      return [];
    }
  }

  saveScores() {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(this.scores));
    } catch (error) {
      console.warn('Failed to save leaderboard to localStorage:', error);
    }
  }

  addScore(playerName, score, difficulty) {
    const entry = {
      playerName: playerName || 'Anonymous',
      score,
      difficulty,
      timestamp: new Date().toISOString(),
      date: new Date().toLocaleDateString()
    };

    this.scores.push(entry);
    this.scores.sort((a, b) => b.score - a.score); // Sort by score descending
    this.scores = this.scores.slice(0, this.maxEntries); // Keep only top scores
    this.saveScores();
    
    return this.scores.findIndex(s => s === entry) + 1; // Return rank (1-based)
  }

  getTopScores(limit = 10) {
    return this.scores.slice(0, limit);
  }

  getTopScore() {
    return this.scores.length > 0 ? this.scores[0].score : 0;
  }

  getScoresByDifficulty(difficulty) {
    return this.scores.filter(entry => entry.difficulty === difficulty);
  }

  clearScores() {
    this.scores = [];
    this.saveScores();
  }

  getRankForScore(score) {
    const betterScores = this.scores.filter(entry => entry.score > score).length;
    return betterScores + 1;
  }
}
