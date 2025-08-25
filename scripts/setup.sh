#!/bin/bash

# Setup script for initial environment configuration

# Update package repositories and install dependencies
sudo apt-get update
sudo apt-get install -y nodejs npm postgresql-client

# Install global npm packages
npm install -g typescript pm2

# Install local npm packages
npm install

# Copy environment variables example
cp .env.example .env

# Generate JWT secret
openssl rand -base64 32 > .jwt_secret

# Build the frontend
npm run build

# Setup complete
echo "Setup completed successfully."