#!/bin/bash

# Database seeding script

# Run seeds using a seeding tool like Sequelize
npx sequelize-cli db:seed:all

echo "Database seeding completed successfully."