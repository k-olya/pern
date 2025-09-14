#!/bin/bash

# Check .env file
if [ -f .env ]; then
    # Get uid and gid of frontend/ and backend/
    export FRONTEND_UID=$(stat -c "%u" ./frontend)
    export FRONTEND_GID=$(stat -c "%g" ./frontend)
    export BACKEND_UID=$(stat -c "%u" ./backend)
    export BACKEND_GID=$(stat -c "%g" ./backend)
    if [ -z "$1" ]; then
      echo "running NODE_ENV=development npm install in both containers"
      export NPM_ARGS=install
      export NODE_ENV=development
      docker compose -f docker-compose.npm-backend.yml up
      docker compose -f docker-compose.npm-frontend.yml up
      exit 0
    fi
    if [ "$1" = "frontend" ]; then
      echo "running npm ${@:2} in $1 container"
      export NPM_ARGS=${@:2}
      docker compose -f docker-compose.npm-frontend.yml up
      exit 0
    fi
    if [ "$1" = "backend" ]; then
      echo "running npm ${@:2} in $1 container"
      export NPM_ARGS=${@:2}
      docker compose -f docker-compose.npm-backend.yml up
      exit 0
    fi
    echo "usage: $0 [frontend|backend] <arg>"
else
    echo ".env file not found in current directory. please copy and edit .env.example"
    exit 1
fi
