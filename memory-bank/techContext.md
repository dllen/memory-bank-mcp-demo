# Tech Context: Browser-based Flappy Bird Game (MVP)

## Technologies Used
- **HTML5 Canvas**: Primary rendering surface for 2D graphics
- **Vanilla JavaScript (ES6+)**: Core game logic and class-based architecture
- **CSS3**: Responsive styling and layout management
- **HTML5**: Semantic markup with accessibility features
- **Web APIs**: Canvas 2D Context, Event Listeners, RequestAnimationFrame

## Development Setup
- **Local Development**: Simple file structure with HTML, CSS, and JavaScript files
- **Browser Testing**: Direct file opening or local server for cross-origin testing
- **Version Control**: Git for project management and version tracking
- **Code Organization**: Modular file structure separating concerns (game logic, rendering, input)

## Technical Constraints
- **Browser Compatibility**: Must support latest two major versions of Chrome, Firefox, Edge, Safari
- **Performance**: Maintain 30+ FPS on standard desktop hardware
- **Memory Management**: Efficient pipe cleanup to prevent memory leaks
- **Canvas Scaling**: Responsive design maintaining 16:9 aspect ratio
- **Input Responsiveness**: Maximum 50ms input lag for smooth gameplay

## Dependencies
- **No External Libraries**: Pure vanilla JavaScript implementation
- **Browser APIs**: Canvas 2D Context, Event Listeners, RequestAnimationFrame
- **Modern JavaScript Features**: ES6+ classes, arrow functions, const/let declarations
- **CSS Grid/Flexbox**: For responsive layout and centering

## Tool Usage Patterns
- **Canvas 2D Context**: Primary drawing API for all game graphics
- **RequestAnimationFrame**: Smooth animation loop coordination
- **Event Listeners**: Keyboard (keydown) and mouse (click) input handling
- **SetInterval**: Fixed timestep game loop (50ms intervals)
- **Math.random()**: Pipe gap randomization for varied gameplay
- **ARIA Labels**: Accessibility attributes for screen reader support
