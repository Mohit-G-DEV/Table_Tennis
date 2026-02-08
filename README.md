# Table Tennis Game (Ping Pong)

A browser-based recreation of the classic arcade Ping Pong game, built entirely with vanilla JavaScript and HTML5 Canvas.

## Features
- **Responsive Game Loop:** Runs at a smooth 60 FPS using `requestAnimationFrame`.
- **Basic AI Opponent:** The computer paddle tracks the ball's Y-position with a delay factor for realistic difficulty.
- **Physics Engine:** Custom AABB (Axis-Aligned Bounding Box) collision detection for paddle-ball interactions.
- **Dynamic Gameplay:** The ball speed increases after every paddle hit to escalate difficulty.
- **Score Tracking:** Real-time score updates with a "serve" delay after each point.

## Tech Stack
- **Frontend:** HTML5, CSS3
- **Logic:** JavaScript (ES6+)
- **Rendering:** HTML5 Canvas API