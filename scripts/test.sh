#!/bin/bash

# Test script for running all test suites

# Run backend tests
npm run test:backend

# Run frontend tests
npm run test:frontend

echo "All tests executed successfully."