#!/bin/bash

# Database migration script

# Run migrations using a migration tool like Sequelize
npx sequelize-cli db:migrate

echo "Database migrations applied successfully."