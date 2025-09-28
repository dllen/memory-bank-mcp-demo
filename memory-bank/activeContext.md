# Active Context: Browser-based Flappy Bird Game (MVP)

## Current Work Focus
Game is fully implemented and playable! All core features are working including physics, collision detection, scoring, and restart functionality. Currently running on local server at http://127.0.0.1:5173/

## Recent Changes
- ✅ Complete game implementation with all core components
- ✅ Fixed overlay visibility issues with CSS z-index and hidden attribute
- ✅ Resolved restart button clickability and game loop resumption
- ✅ Added proper CSS styling for responsive 16:9 canvas
- ✅ Implemented accessibility features with ARIA labels
- ✅ Added visual polish with gradients and rounded corners
- ✅ **NEW**: Added difficulty levels (Easy, Medium, Hard) with different pipe speeds and spawn intervals
- ✅ **NEW**: Added leaderboard system with localStorage persistence, player name input, and difficulty-based filtering

## Next Steps
- Performance testing across different browsers
- Fine-tune physics values for optimal gameplay feel
- Mobile responsiveness testing
- Sound effects (optional enhancement)
- Consider adding achievements or badges system

## Active Decisions and Considerations
- **Canvas Size**: Set to 800x450 (16:9 aspect ratio) with responsive CSS scaling
- **Physics Values**: Gravity 0.5, jump strength -7.5, max fall speed 10 - feels balanced
- **Difficulty Levels**: Easy (1.8px/s, 2.5s), Medium (2.8px/s, 2.0s), Hard (3.8px/s, 1.5s) pipe speeds and spawn intervals
- **Pipe Spacing**: 130px gap size, 60px pipe width - challenging but fair across all difficulties
- **Collision Detection**: Precise rectangular bounds checking with proper hitboxes
- **Performance**: Fixed 50ms timestep with requestAnimationFrame for smooth 60fps rendering
- **Overlay Management**: CSS z-index and hidden attribute ensure proper visibility control
- **Leaderboard System**: localStorage persistence, top 10 scores, difficulty filtering, player name input for scores ≥5
- **Score Qualification**: Shows name input for high scores or any score ≥5 to encourage participation

## Important Patterns and Preferences
- **ES6+ Class Architecture**: Clean, maintainable code structure with single responsibilities
- **Event-driven Design**: Responsive input handling with proper event management
- **Modular Components**: Separated concerns for easier testing and maintenance
- **Accessibility First**: ARIA labels and keyboard navigation from the start
- **Performance Focus**: 30+ FPS target with efficient game loop implementation

## Learnings and Project Insights
- Memory bank structure provides excellent foundation for complex project management
- Clear separation of physics, rendering, and input handling is crucial for maintainability
- Fixed timestep game loop ensures consistent gameplay across different devices
- Canvas-based rendering offers precise control over 2D graphics and collision detection
- Browser compatibility requirements necessitate careful API usage and testing
- CSS z-index and hidden attributes are essential for proper overlay management
- RequestAnimationFrame + fixed timestep provides smooth 60fps with consistent physics
- ES6 modules work well for organizing game components with clear dependencies
