#!/bin/bash

# Build script for compiling the frontend and backend

# Build the frontend
(cd frontend && npm run build)

# Build the backend (using TypeScript)
tsc -p backend/tsconfig.json

echo "Build completed successfully."