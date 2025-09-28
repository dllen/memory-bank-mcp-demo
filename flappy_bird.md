Project: Browser-based Flappy Bird Game (MVP)

1. Purpose & Scope
Purpose: Deliver a minimal, fully playable Flappy Bird game in a modern browser.
Only includes essential features for core gameplay; excludes optional enhancements (e.g., sound effects, multiplayer).

2. MVP Features
•   Game Initialization
•   Bird spawns at fixed starting position (e.g., left 20% of screen, vertically centered).
•   Gravity and jump physics enabled immediately (default vertical velocity = 0).
•   Initial pipe pair with random vertical gap spawns at right edge of screen.
•   Core Game Loop
•   Game updates every 50 ms (default).
•   Each tick: apply gravity, move bird/pipes, detect collisions, render state.
•   Pipes continuously spawn at fixed intervals (e.g., every 2 seconds).
•   Controls & Handling
•   Spacebar or mouse click triggers "jump" (instant upward velocity).
•   Bird rotation dynamically adjusts based on velocity (nose-up during jump, nose-down during fall).
•   Collision Detection & Game Over
•   Colliding with pipes, ground, or ceiling triggers "Game Over."
•   On game over: freeze all movement, show overlay with final score, disable input until restart.
•   Scoring Display
•   Score increments in real time when bird passes through a pipe gap; displayed top-center of canvas.
•   Restart Functionality
•   Press Spacebar or click "Restart" button to reset game without reloading page.
•   Browser Compatibility
•   Support latest two major versions of Chrome, Firefox, Edge, and Safari.

3. Functional Requirements
•   FR-1: Initialize bird at fixed position with velocity = 0; spawn first pipe pair with vertical gap.
•   FR-2: Implement game loop with configurable update interval (default 50 ms).
•   FR-3: Capture jump input (Spacebar/click) to apply upward impulse; queue single action per tick.
•   FR-4: On each tick:
1.  Apply gravity to bird's velocity.
2.  Update positions of bird and pipes.
3.  Check collisions with pipes/ground/ceiling → trigger game-over if detected.
4.  If bird passes pipe gap: increment score.
5.  Remove off-screen pipes; spawn new pipe pairs at set intervals.
6.  Render updated bird, pipes, and score.
•   FR-5: Display "Game Over" overlay with score + restart button; freeze physics until restart.
•   FR-6: Reset all state (bird position/velocity, pipe list, score) on restart.

4. Non-Functional Requirements
•   Canvas scales responsively; maintain 16:9 aspect ratio.
•   Code structure: ES6+ classes for Bird, PipeManager, GameController; separate physics logic from rendering.
•   Screen reader support: ARIA labels for score and buttons; keyboard-only navigation.

5. Acceptance Criteria
•   Player can make bird jump via Spacebar or click; bird responds smoothly to physics.
•   Pipes spawn continuously with randomized gaps; off-screen pipes are removed.
•   Passing through a pipe gap increases score by 1; UI updates immediately.
•   Collision with any obstacle immediately ends game and displays final score.
•   Restart resets bird position/velocity and pipe list within 0.5 seconds.
•   Game runs at ≥30 FPS on modern browsers with no input lag.
