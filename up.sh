#!/bin/bash

# Check .env file
if [ -f .env ]; then
    # Get uid and gid of frontend/ and backend/
    export FRONTEND_UID=$(stat -c "%u" ./frontend)
    export FRONTEND_GID=$(stat -c "%g" ./frontend)
    export BACKEND_UID=$(stat -c "%u" ./backend)
    export BACKEND_GID=$(stat -c "%g" ./backend)
    docker compose -f docker-compose.up.yml up -d
else
    echo ".env file not found in current directory. please copy and edit .env.example"
    exit 1
fi
