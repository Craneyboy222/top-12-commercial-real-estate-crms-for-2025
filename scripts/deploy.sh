#!/bin/bash

# Deployment script for the enterprise application

# Pull the latest changes from the repository
git pull origin main

# Install dependencies
npm install

# Run build
npm run build

# Run database migrations
./scripts/migrate.sh

# Restart the application
pm2 restart all

echo "Deployment completed successfully."