# System Patterns: Browser-based Flappy Bird Game (MVP)

## System Architecture
The game follows a modular ES6+ class-based architecture with clear separation of concerns:

- **GameController**: Main orchestrator managing game state, input handling, difficulty settings, leaderboard integration, and coordination between components
- **Bird**: Handles bird physics, position updates, and rotation based on velocity
- **PipeManager**: Manages pipe spawning, movement, collision detection, cleanup, and difficulty-based speed adjustments
- **Renderer**: Handles all canvas drawing operations and visual updates
- **Leaderboard**: Manages high score persistence in localStorage with player names, difficulty tracking, and ranking
- **InputHandler**: Integrated into main.js for keyboard and mouse input events
- **Difficulty System**: Dropdown selector with real-time difficulty changes that restart the game
- **Leaderboard UI**: Modal system with tabbed filtering by difficulty and score management

## Key Technical Decisions
- **Canvas-based Rendering**: Using HTML5 Canvas for smooth 2D graphics and precise collision detection
- **Class-based Architecture**: ES6+ classes for maintainable, object-oriented code structure
- **Fixed Timestep Game Loop**: 50ms update interval for consistent physics regardless of frame rate
- **Event-driven Input**: Spacebar and mouse click events trigger jump actions
- **State Management**: Clear game states (playing, game over, restart) with appropriate transitions
- **Overlay Management**: CSS z-index and hidden attribute for proper UI layering
- **Difficulty Scaling**: Configurable pipe speeds and spawn intervals for different challenge levels
- **Data Persistence**: localStorage for leaderboard data with JSON serialization and error handling
- **Score Qualification**: Smart score input display based on high scores or minimum threshold (≥5)

## Design Patterns in Use
- **Game Loop Pattern**: Central game loop coordinating updates, physics, and rendering
- **Component Pattern**: Modular classes with single responsibilities (Bird, PipeManager, etc.)
- **Observer Pattern**: Event listeners for input handling and game state changes
- **Factory Pattern**: Pipe generation with randomized gap positions
- **State Pattern**: Game state management (playing, paused, game over)

## Component Relationships
```
GameController
├── Bird (physics, position, rotation)
├── PipeManager (spawning, movement, collision, difficulty settings)
├── Renderer (canvas drawing, visual updates)
├── Leaderboard (score persistence, ranking, filtering)
└── InputHandler (integrated in main.js)

Difficulty Selector → GameController.setDifficulty() → PipeManager.setDifficulty()
Leaderboard Modal → Leaderboard.getTopScores() → Display Management
Score Input → GameController.saveScore() → Leaderboard.addScore()
GameController orchestrates all components and manages the main game loop
RequestAnimationFrame provides smooth 60fps rendering with fixed 50ms physics timestep
```

## Critical Implementation Paths
1. **Game Initialization**: Bird spawn → First pipe pair → Start game loop
2. **Main Game Loop**: Physics update → Collision check → Score update → Render
3. **Input Processing**: Event capture → Action queue → Physics application
4. **Collision Detection**: Bird bounds vs pipe bounds, ground, ceiling
5. **Game Over Flow**: Collision detected → Freeze physics → Show overlay → Check score qualification → Wait for restart/save
6. **Restart Process**: Reset all state → Clear pipes → Reposition bird → Resume game loop
7. **Overlay Management**: CSS z-index ensures proper layering, hidden attribute controls visibility
8. **Difficulty Change**: Selector change → Update PipeManager settings → Restart game with new difficulty
9. **Score Saving**: Player name input → Leaderboard.addScore() → localStorage persistence → Rank display
10. **Leaderboard Display**: Modal open → Tab selection → Filter scores by difficulty → Render ranked list
