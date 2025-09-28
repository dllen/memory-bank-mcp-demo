# Project Brief: Browser-based Flappy Bird Game (MVP)

## Overview
A minimal, fully playable Flappy Bird game designed to run in modern browsers. This MVP focuses on delivering core gameplay mechanics without optional enhancements like sound effects or multiplayer functionality.

## Core Requirements
- **Game Initialization**: Bird spawns at fixed starting position (left 20% of screen, vertically centered) with gravity and jump physics enabled
- **Core Game Loop**: Updates every 50ms with continuous pipe spawning every 2 seconds
- **Controls & Handling**: Spacebar or mouse click triggers jump with dynamic bird rotation based on velocity
- **Collision Detection**: Collision with pipes, ground, or ceiling triggers game over with score display
- **Scoring System**: Real-time score increment when bird passes through pipe gaps
- **Restart Functionality**: Reset game state without page reload
- **Browser Compatibility**: Support latest two major versions of Chrome, Firefox, Edge, and Safari

## Goals
- Deliver a complete, playable Flappy Bird experience
- Maintain smooth 30+ FPS performance on modern browsers
- Ensure responsive canvas scaling with 16:9 aspect ratio
- Provide accessible gameplay with screen reader support
- Implement clean ES6+ code architecture with separated concerns

## Project Scope
**In Scope:**
- Essential gameplay mechanics (bird physics, pipe spawning, collision detection)
- Core user interactions (jump controls, restart functionality)
- Basic UI elements (score display, game over overlay)
- Browser compatibility and responsive design
- Accessibility features (ARIA labels, keyboard navigation)

**Out of Scope:**
- Sound effects and audio
- Multiplayer functionality
- Advanced graphics or animations
- High score persistence
- Multiple difficulty levels
- Mobile-specific optimizations
