# Current Stack Implementation: JavaScript with Docker Compose

## Technology Stack
- **Language:** JavaScript (vanilla)
- **Linter:** ESLint + Prettier
- **Test framework:** Jest with jsdom environment
- **Containerization:** Docker Compose

## Important Rules
- **Use `docker compose`** (modern syntax), **not `docker-compose`**
- Services require `UID`/`GID` environment variables from `.env`
- Copy `.env.dist` to `.env` and adjust for your system
- Stack-specific services go in `compose.stack.yml` (extends `compose.yml`)

## File Structure & Responsibilities

### `stack.just` – Stack-Specific Implementation
```makefile
# JavaScript project linting and testing
lint:
    @docker compose -f compose.yml -f compose.stack.yml run --rm js-lint

test:
    @docker compose -f compose.yml -f compose.stack.yml run --rm js-test
```
- Implements the `lint` and `test` commands using Docker Compose services
- Merges base configuration (`compose.yml`) with stack-specific configuration (`compose.stack.yml`)
- Can be replaced for different tech stacks while keeping `justfile` unchanged

### Docker Compose Configuration (Layered)

#### `compose.yml` – Base Services (Stack-Agnostic)
- `spec-lint`: Runs markdownlint on specification files
- Contains only generic services that apply to any stack
- Services use `UID`/`GID` from `.env` for proper file permissions

#### `compose.stack.yml` – Stack-Specific Services (Git-Ignored)
- `js-lint`: Runs ESLint + Prettier on JavaScript files
- `js-test`: Runs Jest test suite with jsdom environment
- Contains stack-specific services that extend/override base configuration
- Created from template `compose.stack.yml.dist`
- Can be customized per project without modifying the base configuration

#### `compose.stack.yml.dist` – Template
- Template file with documentation and examples
- Copy to `compose.stack.yml` and customize for your stack

### `.env.dist` → `.env`
```bash
# System user/group IDs for Docker containers
UID=1000
GID=1000
```
Copy to `.env` and adjust for your system. Required for Docker volume permissions.

### Permission Management with Docker Volumes
When Docker containers write files to mounted volumes (e.g., linters that auto-fix code), they must run with the same user/group IDs as the host system to avoid permission issues. The harness achieves this by:

1. **Environment variables:** `UID` and `GID` in `.env` capture the host user's IDs
2. **Container user mapping:** Services in `compose.stack.yml` use `user: "${UID:-1000}:${GID:-1000}"`
3. **Default fallback:** If `.env` is missing, defaults to UID=1000/GID=1000 (typical for first user on Linux)

This ensures that any files created or modified by Docker containers (e.g., `node_modules/`, formatted files) are owned by the host user, preventing `Permission denied` errors when running subsequent commands outside containers.

## Setup & Usage

### 1. Initial Setup
```bash
cp .env.dist .env  # Adjust UID/GID if needed
just setup         # Verifies dependencies
```

### 2. Daily Workflow
- `just lint` → Runs ESLint via Docker (`js-lint` service)
- `just test` → Runs Jest via Docker (`js-test` service)
- `just check` → Runs both `lint` and `test` (mandatory gate)

### 3. Git Hooks (Automatic)
- `pre-commit`: Runs `just lint`
- `pre-push`: Runs `just test`

## Stack-Specific Constraints

### Docker Permission Issues
If Docker socket access is restricted (common in agent sandboxes):
1. **Detect immediately:** `docker compose` commands fail with permission errors
2. **Check `.env`:** Ensure `UID` and `GID` are set correctly
3. **Fallback options:** Present user with: "Docker unavailable. Proceed with: a) Simplified validation (file checks), b) Manual execution needed, c) Adjust configuration?"

### Node.js Version Compatibility
- Uses Node.js 18-alpine in Docker containers
- Some npm packages may warn about engine compatibility
- Test suite requires `jest-environment-jsdom` (already in package.json)

## Project Structure Example
```
game-of-life/           # JavaScript project directory
├── index.html          # Web page
├── style.css           # Styles
├── script.js           # JavaScript logic
├── package.json        # npm dependencies
├── .eslintrc.js        # ESLint configuration
├── .prettierrc         # Prettier configuration
├── jest.config.js      # Jest configuration
└── __tests__/          # Test files
```

## Adding New JavaScript Projects
1. Create project directory with HTML/CSS/JS files
2. Add ESLint, Prettier, Jest configurations
3. Update `compose.stack.yml` with new services (or modify existing ones)
4. Ensure `stack.just` commands reference the correct services
5. If starting a new stack, copy `compose.stack.yml.dist` to `compose.stack.yml` and customize