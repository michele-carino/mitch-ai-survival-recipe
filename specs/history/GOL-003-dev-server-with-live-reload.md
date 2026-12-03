# GOL-003: Development Server with Live Reload

- **Task ID:** `GOL-003`
- **Slug:** `dev-server-with-live-reload`
- **Status:** `archived`

## Goal
Add a development server with live reload to the Game of Life project, integrated into the existing verification harness via a `just serve` command. This enables developers to view the project in a web browser with automatic page reload when files change.

## Context & Constraints
- **Affected Modules:** `game-of-life/` (server code), `compose.stack.yml`, `stack.just`
- **Architectural Constraints:** 
  - Must follow vanilla JavaScript constraint for frontend code (no external UI frameworks)
  - Server should only serve static files, not modify game logic
  - Integration with existing Docker Compose stack
  - Binding to `127.0.0.1` for security (not `0.0.0.0`)
  - WebSocket support required for live reload functionality
- **System Dependencies:** Node.js 18-alpine (same as existing stack), Docker Compose
- **Sandbox Considerations:** Docker socket access required; if unavailable, present fallback options

## Acceptance Criteria
- [x] `just serve` starts the development server without errors
- [x] Server serves entire `game-of-life/` directory at `http://127.0.0.1:3000` (or configured PORT)
- [x] Changes to `.html`, `.css`, `.js`, or `.json` files trigger automatic browser reload via WebSocket
- [x] Server binds only to `127.0.0.1` for security (not `0.0.0.0`)
- [x] Server stops cleanly with Ctrl+C without leaving zombie processes
- [x] Integration with Docker Compose as a `js-serve` service (similar to `js-lint` and `js-test`)
- [x] Industry-standard HTTP request logging (Morgan middleware with 'dev' format)
- [x] Industry-standard WebSocket implementation for live reload
- [x] Industry-standard file watching (chokidar) for detecting file changes
- [x] Port configurable via `PORT` environment variable with fallback to `3000`
- [x] 404 errors handled with Express default error page

## Out of Scope
- Hot Module Replacement (HMR) - only full page reload
- Additional API endpoints beyond file serving and WebSocket for live reload
- Authentication or authorization
- Production deployment configuration
- Custom 404 error pages