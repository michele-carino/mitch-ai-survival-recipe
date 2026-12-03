# JavaScript project linting and testing

# Static check and formatting
lint:
    @docker compose -f compose.yml -f compose.stack.yml run --rm js-lint

# Test suite execution
test:
    @docker compose -f compose.yml -f compose.stack.yml run --rm js-test
